/**
 * Nonce-based Content Security Policy Builder (Phase 2: Report-Only Mode)
 *
 * Enforcement rollout plan:
 * 1. Phase 2–10: Deliver via `Content-Security-Policy-Report-Only`.
 * 2. Phase 11 (Wave A Gate): Switch to enforcing `Content-Security-Policy` with `reportOnly: false`.
 * 3. Phase 12 (Wave B 3D): Enable `allow3dWasm: true` STRICTLY on `(marketing)` routes.
 */

export function generateCspNonce(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary);
}

export interface CspBuildOptions {
  nonce: string;
  supabaseOrigin?: string;
  allow3dWasm?: boolean;
  reportOnly?: boolean;
}

export function buildCspPolicy({
  nonce,
  supabaseOrigin,
  allow3dWasm = false,
  reportOnly = true,
}: CspBuildOptions): string {
  const isDev = process.env.NODE_ENV !== "production";
  const supabaseHttp = supabaseOrigin ?? "https://*.supabase.co";
  const supabaseWs = supabaseHttp.replace(/^http/, "ws");

  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    ...(isDev ? ["'unsafe-eval'"] : []),
    ...(allow3dWasm ? ["'wasm-unsafe-eval'"] : []),
  ];

  const connectSrc = [
    "'self'",
    supabaseHttp,
    supabaseWs,
    "https://vitals.vercel-insights.com",
    ...(allow3dWasm ? ["blob:", "data:"] : []),
  ];

  const imgSrc = ["'self'", "data:", supabaseHttp, ...(allow3dWasm ? ["blob:"] : [])];
  const workerSrc = allow3dWasm ? ["'self'", "blob:"] : ["'self'"];

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src ${imgSrc.join(" ")}`,
    "font-src 'self' https://fonts.gstatic.com data:",
    `connect-src ${connectSrc.join(" ")}`,
    `worker-src ${workerSrc.join(" ")}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(reportOnly ? [] : ["upgrade-insecure-requests"]),
  ];

  return directives.join("; ");
}
