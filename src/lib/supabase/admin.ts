/**
 * PRIVILEGED SUPABASE SERVICE-ROLE CLIENT — SERVER ONLY
 *
 * SECURITY WARNING:
 * - Bypasses PostgreSQL Row Level Security (RLS).
 * - Protected by `import "server-only"` AND ESLint `no-restricted-imports`.
 * - NEVER import from Client Components, `src/components/**`, or `src/hooks/**`.
 */

import "server-only";

import { createClient } from "@supabase/supabase-js";

import { getServerEnv } from "@/lib/env/env.server";
import type { Database } from "@/types/database";

export function createSupabaseAdminClient() {
  const { NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = getServerEnv();

  return createClient<Database>(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
