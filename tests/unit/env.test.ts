import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { parseClientEnv } from "@/lib/env/env.client";
import { parseServerEnv } from "@/lib/env/env.server";

const VALID_CLIENT_ENV = {
  NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
  NEXT_PUBLIC_SUPABASE_URL: "https://example-project.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "example-anon-key-placeholder-1234",
};

const VALID_SERVER_ENV = {
  ...VALID_CLIENT_ENV,
  SUPABASE_SERVICE_ROLE_KEY: "example-service-role-placeholder-1234",
};

describe("environment validation (Zod fail-fast)", () => {
  it("parses valid client environment variables and ignores server secrets", () => {
    const parsed = parseClientEnv({
      ...VALID_CLIENT_ENV,
      SUPABASE_SERVICE_ROLE_KEY: "must-not-appear-on-client",
    });

    expect(parsed).toEqual(VALID_CLIENT_ENV);
    expect("SUPABASE_SERVICE_ROLE_KEY" in parsed).toBe(false);
  });

  it("throws a clear error when required client environment variables are missing or invalid", () => {
    expect(() =>
      parseClientEnv({
        NEXT_PUBLIC_SITE_URL: "not-a-url",
        NEXT_PUBLIC_SUPABASE_URL: "",
        NEXT_PUBLIC_SUPABASE_ANON_KEY: "short",
      }),
    ).toThrow(/Invalid MADMYTH client environment configuration/);
  });

  it("parses valid server environment variables and normalizes empty optional values", () => {
    const parsed = parseServerEnv({
      ...VALID_SERVER_ENV,
      UPI_PAYEE_VPA: "   ",
      UPI_PAYEE_NAME: "MADMYTH Studio",
    });

    expect(parsed.SUPABASE_SERVICE_ROLE_KEY).toBe(VALID_SERVER_ENV.SUPABASE_SERVICE_ROLE_KEY);
    expect(parsed.UPI_PAYEE_VPA).toBeUndefined();
    expect(parsed.UPI_PAYEE_NAME).toBe("MADMYTH Studio");
  });

  it("throws a clear error when SUPABASE_SERVICE_ROLE_KEY is omitted on the server", () => {
    expect(() => parseServerEnv({ ...VALID_CLIENT_ENV })).toThrow(
      /SUPABASE_SERVICE_ROLE_KEY is required on the server/,
    );
  });
});
