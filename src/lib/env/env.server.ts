import "server-only";

import { z } from "zod";
import { clientEnvSchema } from "./env.client";

const optionalNonEmpty = z
  .string()
  .optional()
  .transform((val) => (val && val.trim().length > 0 ? val.trim() : undefined));

export const serverEnvSchema = clientEnvSchema.extend({
  SUPABASE_SERVICE_ROLE_KEY: z
    .string({ error: "SUPABASE_SERVICE_ROLE_KEY is required on the server" })
    .min(16, "SUPABASE_SERVICE_ROLE_KEY must be at least 16 characters"),
  SUPABASE_DB_PASSWORD: optionalNonEmpty,
  EMAIL_PROVIDER_API_KEY: optionalNonEmpty,
  UPI_PAYEE_VPA: optionalNonEmpty,
  UPI_PAYEE_NAME: optionalNonEmpty,
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function parseServerEnv(raw: Record<string, string | undefined>): ServerEnv {
  const result = serverEnvSchema.safeParse(raw);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `  - ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");
    throw new Error(`Invalid MADMYTH server environment configuration:\n${details}`);
  }

  return result.data;
}

let cachedServerEnv: ServerEnv | null = null;

export function getServerEnv(): ServerEnv {
  if (cachedServerEnv) {
    return cachedServerEnv;
  }
  cachedServerEnv = parseServerEnv(process.env);
  return cachedServerEnv;
}
