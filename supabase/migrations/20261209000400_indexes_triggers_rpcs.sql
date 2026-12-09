-- Phase 1 Approved Schema — Migration 04: Indexes, Integrity Triggers, and Transactional RPCs

CREATE INDEX idx_projects_published_category ON public.projects (category_id, created_at DESC) WHERE is_published = TRUE AND archived_at IS NULL;
CREATE INDEX idx_projects_title_trgm ON public.projects USING gin (title extensions.gin_trgm_ops);
CREATE INDEX idx_components_published_category ON public.components (category_id, created_at DESC) WHERE is_published = TRUE AND archived_at IS NULL;
CREATE INDEX idx_components_name_trgm ON public.components USING gin (name extensions.gin_trgm_ops);
CREATE INDEX idx_orders_customer_created ON public.orders (customer_id, created_at DESC);
CREATE INDEX idx_orders_waitlist_expiry ON public.orders (waitlist_expires_at) WHERE status = 'waitlist';
CREATE INDEX idx_payments_order_stage ON public.payments (order_id, stage);
CREATE INDEX idx_payments_reconciliation_queue ON public.payments (status, created_at ASC) WHERE status = 'verification_pending';
CREATE INDEX idx_quotations_customer_status ON public.quotations (customer_id, status, created_at DESC);
CREATE INDEX idx_custom_requests_customer ON public.custom_project_requests (customer_id, created_at DESC);
CREATE INDEX idx_notifications_user_unread ON public.notifications (user_id, created_at DESC) WHERE is_read = FALSE;
CREATE INDEX idx_audit_logs_occurred ON internal.audit_logs (occurred_at DESC);

CREATE UNIQUE INDEX uq_payments_active_utr
  ON public.payments (lower(trim(utr_reference)))
  WHERE utr_reference IS NOT NULL AND status NOT IN ('rejected', 'expired');

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_admin_roles_updated_at BEFORE UPDATE ON public.admin_roles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_user_addresses_updated_at BEFORE UPDATE ON public.user_addresses FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_projects_updated_at BEFORE UPDATE ON public.projects FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_components_updated_at BEFORE UPDATE ON public.components FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_custom_requests_updated_at BEFORE UPDATE ON public.custom_project_requests FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_quotations_updated_at BEFORE UPDATE ON public.quotations FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_orders_updated_at BEFORE UPDATE ON public.orders FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_payments_updated_at BEFORE UPDATE ON public.payments FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_deliveries_updated_at BEFORE UPDATE ON public.deliveries FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER trg_support_tickets_updated_at BEFORE UPDATE ON public.support_tickets FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE OR REPLACE FUNCTION public.prevent_self_role_escalation()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF auth.uid() IS NOT NULL AND NEW.user_id = auth.uid() THEN
    RAISE EXCEPTION 'Users cannot grant or modify their own administrative role';
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_prevent_self_role_escalation
  BEFORE INSERT OR UPDATE ON public.admin_roles
  FOR EACH ROW
  EXECUTE FUNCTION public.prevent_self_role_escalation();

CREATE OR REPLACE FUNCTION public.record_order_status_change()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM NEW.status THEN
    INSERT INTO public.order_status_history (order_id, from_status, to_status, changed_by)
    VALUES (
      NEW.id,
      CASE WHEN TG_OP = 'UPDATE' THEN OLD.status ELSE NULL END,
      NEW.status,
      auth.uid()
    );
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_order_status_history
  AFTER INSERT OR UPDATE OF status ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.record_order_status_change();

CREATE OR REPLACE FUNCTION public.confirm_manual_payment_tx(
  p_payment_id UUID,
  p_actor_id UUID,
  p_verified_utr TEXT,
  p_note TEXT DEFAULT NULL
)
RETURNS TABLE (payment_id UUID, order_id UUID, new_order_status public.order_status, already_confirmed BOOLEAN)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, internal
AS $$
DECLARE
  v_payment public.payments%ROWTYPE;
  v_order public.orders%ROWTYPE;
  v_next_order_status public.order_status;
BEGIN
  SELECT * INTO v_payment FROM public.payments WHERE id = p_payment_id FOR UPDATE;
  IF NOT FOUND THEN RAISE EXCEPTION 'PAYMENT_NOT_FOUND'; END IF;

  SELECT * INTO v_order FROM public.orders WHERE id = v_payment.order_id FOR UPDATE;

  IF v_payment.status = 'confirmed' THEN
    RETURN QUERY SELECT v_payment.id, v_order.id, v_order.status, TRUE;
    RETURN;
  END IF;

  IF v_payment.status NOT IN ('awaiting_payment', 'verification_pending') THEN
    RAISE EXCEPTION 'INVALID_PAYMENT_STATE: %', v_payment.status;
  END IF;

  UPDATE public.payments
  SET
    status = 'confirmed',
    utr_reference = COALESCE(NULLIF(trim(p_verified_utr), ''), utr_reference),
    confirmed_by = p_actor_id,
    confirmed_at = now()
  WHERE id = v_payment.id;

  v_next_order_status := CASE
    WHEN v_payment.stage = 'advance' THEN 'advance_paid'::public.order_status
    WHEN v_payment.stage = 'balance' THEN 'ready_for_dispatch'::public.order_status
    ELSE 'payment_confirmed'::public.order_status
  END;

  UPDATE public.orders
  SET status = v_next_order_status, waitlist_expires_at = NULL
  WHERE id = v_order.id;

  INSERT INTO public.payment_events (payment_id, provider, event_type, payload, actor_id)
  VALUES (
    v_payment.id,
    v_payment.provider,
    'manual_payment_confirmed',
    jsonb_build_object('utr', p_verified_utr, 'note', p_note, 'stage', v_payment.stage),
    p_actor_id
  );

  INSERT INTO internal.audit_logs (actor_id, actor_role, action, entity_schema, entity_table, entity_id, after_summary)
  VALUES (
    p_actor_id,
    'staff',
    'payment.manual_confirm',
    'public',
    'payments',
    v_payment.id::text,
    jsonb_build_object('order_id', v_order.id, 'amount_paise', v_payment.amount_paise, 'new_order_status', v_next_order_status)
  );

  RETURN QUERY SELECT v_payment.id, v_order.id, v_next_order_status, FALSE;
END;
$$;

REVOKE ALL ON FUNCTION public.confirm_manual_payment_tx(UUID, UUID, TEXT, TEXT) FROM PUBLIC, anon, authenticated;
