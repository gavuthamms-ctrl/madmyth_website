import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { buildCspPolicy, generateCspNonce } from "@/lib/security/csp";
import type { Database } from "@/types/database";

const ADMIN_PATH_PREFIX = "/admin";
const ACCOUNT_PATH_PREFIX = "/account";

function isProtectedAdminPath(pathname: string): boolean {
  if (pathname === "/admin/login") return false;
  return pathname === ADMIN_PATH_PREFIX || pathname.startsWith(`${ADMIN_PATH_PREFIX}/`);
}

function isProtectedAccountPath(pathname: string): boolean {
  return pathname === ACCOUNT_PATH_PREFIX || pathname.startsWith(`${ACCOUNT_PATH_PREFIX}/`);
}

function isMarketing3dPath(pathname: string): boolean {
  return pathname === "/";
}

function applyCspHeaders(
  response: NextResponse,
  nonce: string,
  pathname: string,
  supabaseUrl?: string,
): void {
  let supabaseOrigin: string | undefined;
  if (supabaseUrl) {
    try {
      supabaseOrigin = new URL(supabaseUrl).origin;
    } catch {
      supabaseOrigin = undefined;
    }
  }

  const csp = buildCspPolicy({
    nonce,
    supabaseOrigin,
    allow3dWasm: isMarketing3dPath(pathname),
    reportOnly: true,
  });

  response.headers.set("Content-Security-Policy-Report-Only", csp);
  response.headers.set("x-nonce", nonce);
}

export async function updateSession(request: NextRequest): Promise<NextResponse> {
  const nonce = generateCspNonce();
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);

  let supabaseResponse = NextResponse.next({
    request: { headers: requestHeaders },
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  let isAuthenticated = false;

  if (supabaseUrl && supabaseAnonKey) {
    try {
      const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => {
              request.cookies.set(name, value);
            });
            supabaseResponse = NextResponse.next({
              request: { headers: requestHeaders },
            });
            cookiesToSet.forEach(({ name, value, options }) => {
              supabaseResponse.cookies.set(name, value, options);
            });
          },
        },
      });

      const {
        data: { user },
      } = await supabase.auth.getUser();

      isAuthenticated = Boolean(user);
    } catch {
      isAuthenticated = false;
    }
  }

  const { pathname } = request.nextUrl;

  if (isProtectedAdminPath(pathname) && !isAuthenticated) {
    const blocked = new NextResponse("Forbidden", {
      status: 403,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store, private",
      },
    });
    applyCspHeaders(blocked, nonce, pathname, supabaseUrl);
    return blocked;
  }

  if (isProtectedAccountPath(pathname) && !isAuthenticated) {
    const blocked = new NextResponse("Unauthorized", {
      status: 401,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store, private",
      },
    });
    applyCspHeaders(blocked, nonce, pathname, supabaseUrl);
    return blocked;
  }

  applyCspHeaders(supabaseResponse, nonce, pathname, supabaseUrl);
  return supabaseResponse;
}
