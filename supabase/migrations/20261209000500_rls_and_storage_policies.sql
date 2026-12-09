-- Phase 1 Approved Schema — Migration 05: RLS Helpers, Row Level Security Policies & Storage Buckets

CREATE OR REPLACE FUNCTION public.current_app_role()
RETURNS public.app_role
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT ar.role FROM public.admin_roles ar WHERE ar.user_id = auth.uid() AND ar.is_active = TRUE),
    CASE WHEN auth.uid() IS NOT NULL THEN 'customer'::public.app_role ELSE 'guest'::public.app_role END
  );
$$;

CREATE OR REPLACE FUNCTION public.is_staff_aal2(allowed_roles public.app_role[])
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    auth.uid() IS NOT NULL
    AND (SELECT auth.jwt() ->> 'aal') = 'aal2'
    AND public.current_app_role() = ANY(allowed_roles);
$$;

CREATE OR REPLACE FUNCTION public.has_paid_project_entitlement(p_project_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.orders o
    JOIN public.order_items oi ON oi.order_id = o.id
    WHERE o.customer_id = auth.uid()
      AND oi.project_id = p_project_id
      AND o.status IN (
        'payment_confirmed', 'processing', 'components_procurement',
        'development_in_progress', 'testing_qc', 'ready_for_dispatch', 'shipped', 'delivered'
      )
  );
$$;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.components ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_components ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inventory_movements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.carts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_project_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quotation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_status_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payment_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deliveries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.support_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cms_content_blocks ENABLE ROW LEVEL SECURITY;

ALTER TABLE internal.suppliers ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal.developers ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal.supplier_quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal.quotation_internal_costs ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal.order_internal_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal.upi_payout_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE internal.audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY profiles_select_own ON public.profiles FOR SELECT USING (id = auth.uid());
CREATE POLICY profiles_update_own ON public.profiles FOR UPDATE USING (id = auth.uid()) WITH CHECK (id = auth.uid());
CREATE POLICY profiles_staff_select ON public.profiles FOR SELECT USING (
  public.is_staff_aal2(ARRAY['support_staff','operations_manager','super_admin']::public.app_role[])
);

CREATE POLICY admin_roles_select_self ON public.admin_roles FOR SELECT USING (user_id = auth.uid());
CREATE POLICY admin_roles_super_admin_all ON public.admin_roles FOR ALL USING (
  public.is_staff_aal2(ARRAY['super_admin']::public.app_role[])
) WITH CHECK (
  public.is_staff_aal2(ARRAY['super_admin']::public.app_role[])
);

CREATE POLICY addresses_owner_all ON public.user_addresses FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE POLICY categories_public_read ON public.categories FOR SELECT USING (is_active = TRUE);
CREATE POLICY categories_staff_manage ON public.categories FOR ALL USING (
  public.is_staff_aal2(ARRAY['product_manager','super_admin']::public.app_role[])
);

CREATE POLICY projects_public_read ON public.projects FOR SELECT USING (is_published = TRUE AND archived_at IS NULL);
CREATE POLICY projects_staff_manage ON public.projects FOR ALL USING (
  public.is_staff_aal2(ARRAY['product_manager','super_admin']::public.app_role[])
);

CREATE POLICY components_public_read ON public.components FOR SELECT USING (is_published = TRUE AND archived_at IS NULL);
CREATE POLICY components_staff_manage ON public.components FOR ALL USING (
  public.is_staff_aal2(ARRAY['product_manager','super_admin']::public.app_role[])
);

CREATE POLICY project_components_public_read ON public.project_components FOR SELECT USING (TRUE);
CREATE POLICY project_components_staff_manage ON public.project_components FOR ALL USING (
  public.is_staff_aal2(ARRAY['product_manager','super_admin']::public.app_role[])
);

CREATE POLICY carts_owner_all ON public.carts FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY cart_items_owner_all ON public.cart_items FOR ALL USING (
  EXISTS (SELECT 1 FROM public.carts c WHERE c.id = cart_id AND c.user_id = auth.uid())
) WITH CHECK (
  EXISTS (SELECT 1 FROM public.carts c WHERE c.id = cart_id AND c.user_id = auth.uid())
);
CREATE POLICY wishlists_owner_all ON public.wishlists FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE POLICY requests_customer_read ON public.custom_project_requests FOR SELECT USING (customer_id = auth.uid());
CREATE POLICY requests_customer_insert ON public.custom_project_requests FOR INSERT WITH CHECK (customer_id = auth.uid());
CREATE POLICY requests_staff_manage ON public.custom_project_requests FOR ALL USING (
  public.is_staff_aal2(ARRAY['operations_manager','super_admin']::public.app_role[])
);

CREATE POLICY quotations_customer_read ON public.quotations FOR SELECT USING (customer_id = auth.uid() AND status <> 'draft');
CREATE POLICY quotations_staff_manage ON public.quotations FOR ALL USING (
  public.is_staff_aal2(ARRAY['operations_manager','super_admin']::public.app_role[])
);
CREATE POLICY quotation_items_customer_read ON public.quotation_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.quotations q WHERE q.id = quotation_id AND q.customer_id = auth.uid() AND q.status <> 'draft')
);
CREATE POLICY quotation_items_staff_manage ON public.quotation_items FOR ALL USING (
  public.is_staff_aal2(ARRAY['operations_manager','super_admin']::public.app_role[])
);

CREATE POLICY orders_customer_read ON public.orders FOR SELECT USING (customer_id = auth.uid());
CREATE POLICY orders_staff_read ON public.orders FOR SELECT USING (
  public.is_staff_aal2(ARRAY['support_staff','operations_manager','super_admin']::public.app_role[])
);
CREATE POLICY orders_ops_manage ON public.orders FOR UPDATE USING (
  public.is_staff_aal2(ARRAY['operations_manager','super_admin']::public.app_role[])
);

CREATE POLICY order_items_customer_read ON public.order_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.customer_id = auth.uid())
);
CREATE POLICY order_items_staff_read ON public.order_items FOR SELECT USING (
  public.is_staff_aal2(ARRAY['support_staff','operations_manager','super_admin']::public.app_role[])
);

CREATE POLICY order_history_customer_read ON public.order_status_history FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.customer_id = auth.uid())
);
CREATE POLICY order_history_staff_read ON public.order_status_history FOR SELECT USING (
  public.is_staff_aal2(ARRAY['support_staff','operations_manager','super_admin']::public.app_role[])
);

CREATE POLICY payments_customer_read ON public.payments FOR SELECT USING (customer_id = auth.uid());
CREATE POLICY payments_ops_manage ON public.payments FOR ALL USING (
  public.is_staff_aal2(ARRAY['operations_manager','super_admin']::public.app_role[])
);
CREATE POLICY payment_events_ops_read ON public.payment_events FOR SELECT USING (
  public.is_staff_aal2(ARRAY['operations_manager','super_admin']::public.app_role[])
);

CREATE POLICY deliveries_customer_read ON public.deliveries FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.orders o WHERE o.id = order_id AND o.customer_id = auth.uid())
);
CREATE POLICY deliveries_ops_manage ON public.deliveries FOR ALL USING (
  public.is_staff_aal2(ARRAY['operations_manager','super_admin']::public.app_role[])
);

CREATE POLICY inventory_movements_staff_manage ON public.inventory_movements FOR ALL USING (
  public.is_staff_aal2(ARRAY['product_manager','operations_manager','super_admin']::public.app_role[])
);

CREATE POLICY reviews_public_read ON public.reviews FOR SELECT USING (is_published = TRUE);
CREATE POLICY reviews_customer_insert ON public.reviews FOR INSERT WITH CHECK (customer_id = auth.uid());
CREATE POLICY tickets_customer_all ON public.support_tickets FOR ALL USING (customer_id = auth.uid()) WITH CHECK (customer_id = auth.uid());
CREATE POLICY tickets_staff_all ON public.support_tickets FOR ALL USING (
  public.is_staff_aal2(ARRAY['support_staff','operations_manager','super_admin']::public.app_role[])
);
CREATE POLICY ticket_msgs_customer_all ON public.support_messages FOR ALL USING (
  EXISTS (SELECT 1 FROM public.support_tickets t WHERE t.id = ticket_id AND t.customer_id = auth.uid())
) WITH CHECK (sender_id = auth.uid() AND is_staff = FALSE);
CREATE POLICY ticket_msgs_staff_all ON public.support_messages FOR ALL USING (
  public.is_staff_aal2(ARRAY['support_staff','operations_manager','super_admin']::public.app_role[])
);
CREATE POLICY notifications_owner_all ON public.notifications FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY cms_public_read ON public.cms_content_blocks FOR SELECT USING (TRUE);
CREATE POLICY cms_staff_manage ON public.cms_content_blocks FOR ALL USING (
  public.is_staff_aal2(ARRAY['product_manager','super_admin']::public.app_role[])
);

INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES
  ('public-catalog', 'public-catalog', TRUE, 5242880),
  ('private-project-docs', 'private-project-docs', FALSE, 5242880),
  ('private-customer-uploads', 'private-customer-uploads', FALSE, 5242880),
  ('private-upi-proofs', 'private-upi-proofs', FALSE, 2097152),
  ('private-admin-files', 'private-admin-files', FALSE, 5242880)
ON CONFLICT (id) DO NOTHING;
