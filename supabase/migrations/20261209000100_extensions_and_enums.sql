-- Phase 1 Approved Schema — Migration 01: Extensions, Schemas, and Canonical Enums

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;
CREATE EXTENSION IF NOT EXISTS pg_trgm WITH SCHEMA extensions;

CREATE SCHEMA IF NOT EXISTS internal;
REVOKE ALL ON SCHEMA internal FROM PUBLIC, anon, authenticated;

CREATE TYPE public.app_role AS ENUM (
  'guest',
  'customer',
  'support_staff',
  'product_manager',
  'operations_manager',
  'super_admin'
);

CREATE TYPE public.category_kind AS ENUM ('project', 'component');

CREATE TYPE public.availability_mode AS ENUM (
  'in_stock',
  'supplier_confirmed',
  'made_to_order',
  'unavailable'
);

CREATE TYPE public.catalog_item_type AS ENUM ('project', 'component');

CREATE TYPE public.custom_request_status AS ENUM (
  'request_submitted',
  'under_technical_review',
  'additional_info_required',
  'feasibility_confirmed',
  'quotation_preparing',
  'quotation_sent',
  'awaiting_customer_approval',
  'approved',
  'rejected',
  'cancelled'
);

CREATE TYPE public.quotation_status AS ENUM (
  'draft',
  'sent',
  'viewed',
  'accepted',
  'rejected',
  'revised',
  'expired'
);

CREATE TYPE public.order_type AS ENUM ('ready_made', 'component', 'custom', 'mixed');

CREATE TYPE public.order_status AS ENUM (
  'waitlist',
  'payment_confirmed',
  'advance_paid',
  'processing',
  'components_procurement',
  'development_in_progress',
  'testing_qc',
  'balance_due',
  'ready_for_dispatch',
  'shipped',
  'delivered',
  'cancelled',
  'refund_initiated',
  'refunded'
);

CREATE TYPE public.payment_stage AS ENUM ('full', 'advance', 'balance', 'refund');
CREATE TYPE public.payment_provider AS ENUM ('manual_upi', 'razorpay');

CREATE TYPE public.payment_status AS ENUM (
  'awaiting_payment',
  'verification_pending',
  'confirmed',
  'rejected',
  'refund_initiated',
  'refunded',
  'expired'
);

CREATE TYPE public.inventory_movement_type AS ENUM (
  'restock',
  'reserve',
  'release',
  'deduct',
  'adjustment'
);

CREATE TYPE public.ticket_status AS ENUM ('open', 'in_progress', 'awaiting_customer', 'resolved', 'closed');
