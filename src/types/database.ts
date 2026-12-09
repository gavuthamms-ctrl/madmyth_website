/**
 * Supabase Generated Database Types (PENDING GENERATION)
 *
 * Do NOT hand-write table definitions here.
 * Run against a local Docker Supabase instance or linked dev project:
 *   npm run db:types
 * (or: npx supabase gen types typescript --project-id <dev-ref> > src/types/database.ts)
 */

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
