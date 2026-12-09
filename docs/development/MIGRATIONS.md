# Database Migrations & Local Supabase Workflow

This document explains how MADMYTH manages PostgreSQL migrations, seed data, and generated TypeScript types under `supabase/`.

## Ordered Migrations (Phase 1 Schema)

All Phase 1 SQL definitions are materialized as timestamped migrations under `supabase/migrations/`:

1. `20261209000100_extensions_and_enums.sql` — `pgcrypto` extension, `app_internal` private schema (never exposed via PostgREST), and core enum types (`user_role`, `project_status`, `order_status`, `payment_status`, `inquiry_status`, `shipment_status`, `return_status`).
2. `20261209000200_public_tables.sql` — `public` tables: `profiles`, `addresses`, `categories`, `projects`, `components`, `media_assets`, `carts`, `cart_items`, `orders`, `order_items`, `payment_records`, `custom_inquiries`, `shipments`, `returns`.
3. `20261209000300_internal_tables.sql` — `app_internal` security-sensitive tables: `audit_logs`, `order_status_history`, `role_change_logs`, `rate_limit_buckets`.
4. `20261209000400_indexes_triggers_rpcs.sql` — B-tree/partial indexes, `updated_at` triggers, immutable append-only guard triggers on `app_internal` logs, `auth.users` → `public.profiles` trigger, and transactional RPC helpers (`is_admin_role`, `current_user_role`).
5. `20261209000500_rls_and_storage_policies.sql` — Row-Level Security (`ENABLE` + `FORCE`) on every table, least-privilege policies, `REVOKE ALL ON SCHEMA app_internal FROM anon, authenticated`, and Storage bucket definitions/policies (`public-media` public read, `private-proofs` owner + admin only).

## Local Development Workflow (Requires Docker + Supabase CLI)

```bash
# 1. Start local Postgres, Auth, Storage, and Studio
npx supabase start

# 2. Apply all migrations in order and run supabase/seed.sql
npx supabase db reset

# 3. Regenerate strongly typed schema definitions from the live local DB
npm run db:types
```

`supabase/seed.sql` is idempotent (`ON CONFLICT DO NOTHING`) and inserts only structural top-level categories. It contains no fake orders, fake products, or fake users.

## Creating a New Migration

```bash
npx supabase migration new <short_snake_case_name>
```

Rules:
- Never edit an already-applied migration once merged to `main`; always create a forward migration.
- Every new table in `public` must explicitly enable Row-Level Security and define policies in the same migration.
- Never expose `app_internal` in `supabase/config.toml` (`api.schemas` must remain `["public"]` only).
- Store all monetary columns as `BIGINT` integer paise (`>= 0`) with explicit `CHECK` constraints.
- After modifying migrations, run `npx supabase db reset && npm run db:types` and commit the updated `src/types/database.ts`.

## Sandbox Limitation Note (Phase 2)

Docker and the Supabase CLI are not available inside this build sandbox, so `npx supabase start`, `npx supabase db reset`, and `npm run db:types` have not yet been executed against a live Postgres instance. `src/types/database.ts` therefore remains a documented minimal placeholder (no fabricated types) until run locally or against the dedicated dev Supabase project.
