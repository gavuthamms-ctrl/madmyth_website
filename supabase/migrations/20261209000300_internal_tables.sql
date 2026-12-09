-- Phase 1 Approved Schema — Migration 03: Physically Isolated `internal` Schema Tables

CREATE TABLE internal.suppliers (
  id UUID PRIMARY KEY DEFAULT extensions.gen_random_uuid(),
  name TEXT NOT NULL,
  contact_name TEXT,
  phone TEXT,
  email TEXT,
  city TEXT,
  specialties TEXT[] NOT NULL DEFAULT '{}',
  reliability_rating SMALLINT CHECK (reliability_rating IS NULL OR reliability_rating BETWEEN 1 AND 5),
  notes TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE internal.developers (
  id UUID PRIMARY KEY DEFAULT extensions.gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  specialties TEXT[] NOT NULL DEFAULT '{}',
  hourly_or_project_rate_paise BIGINT CHECK (hourly_or_project_rate_paise IS NULL OR hourly_or_project_rate_paise >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
  availability_status TEXT NOT NULL DEFAULT 'available',
  notes TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE internal.supplier_quotes (
  id UUID PRIMARY KEY DEFAULT extensions.gen_random_uuid(),
  request_id UUID REFERENCES public.custom_project_requests(id) ON DELETE CASCADE,
  supplier_id UUID NOT NULL REFERENCES internal.suppliers(id) ON DELETE RESTRICT,
  quoted_cost_paise BIGINT NOT NULL CHECK (quoted_cost_paise >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
  lead_time_days INTEGER CHECK (lead_time_days IS NULL OR lead_time_days >= 0),
  notes TEXT,
  recorded_by UUID NOT NULL REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE internal.quotation_internal_costs (
  quotation_id UUID PRIMARY KEY REFERENCES public.quotations(id) ON DELETE CASCADE,
  components_cost_paise BIGINT NOT NULL DEFAULT 0 CHECK (components_cost_paise >= 0),
  developer_cost_paise BIGINT NOT NULL DEFAULT 0 CHECK (developer_cost_paise >= 0),
  pcb_assembly_cost_paise BIGINT NOT NULL DEFAULT 0 CHECK (pcb_assembly_cost_paise >= 0),
  logistics_cost_paise BIGINT NOT NULL DEFAULT 0 CHECK (logistics_cost_paise >= 0),
  service_margin_paise BIGINT NOT NULL DEFAULT 0 CHECK (service_margin_paise >= 0),
  currency CHAR(3) NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
  assigned_developer_id UUID REFERENCES internal.developers(id) ON DELETE SET NULL,
  internal_notes TEXT,
  updated_by UUID NOT NULL REFERENCES auth.users(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE internal.order_internal_notes (
  id UUID PRIMARY KEY DEFAULT extensions.gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE RESTRICT,
  note TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE internal.upi_payout_settings (
  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  payee_vpa TEXT NOT NULL,
  payee_name TEXT NOT NULL DEFAULT 'MADMYTH',
  qr_note_prefix TEXT NOT NULL DEFAULT 'MADMYTH',
  updated_by UUID NOT NULL REFERENCES auth.users(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE internal.audit_logs (
  id UUID PRIMARY KEY DEFAULT extensions.gen_random_uuid(),
  occurred_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  actor_id UUID REFERENCES auth.users(id),
  actor_role TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_schema TEXT NOT NULL,
  entity_table TEXT NOT NULL,
  entity_id TEXT,
  before_summary JSONB,
  after_summary JSONB,
  ip_hash TEXT,
  user_agent TEXT,
  request_id TEXT
);

CREATE OR REPLACE FUNCTION internal.block_audit_log_mutation()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  RAISE EXCEPTION 'internal.audit_logs is append-only and cannot be modified or deleted';
END;
$$;

CREATE TRIGGER trg_audit_logs_immutable
  BEFORE UPDATE OR DELETE ON internal.audit_logs
  FOR EACH ROW
  EXECUTE FUNCTION internal.block_audit_log_mutation();
