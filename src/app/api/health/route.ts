import { NextResponse } from "next/server";

type SupabaseHealthState = "connected" | "unreachable" | "unconfigured";

async function checkSupabaseConnectivity(): Promise<SupabaseHealthState> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes("your-dev-project.supabase.co")) {
    return "unconfigured";
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 2000);

  try {
    const healthEndpoint = new URL("/auth/v1/health", supabaseUrl).toString();
    const res = await fetch(healthEndpoint, {
      method: "GET",
      headers: { apikey: supabaseAnonKey },
      cache: "no-store",
      signal: controller.signal,
    });
    return res.ok ? "connected" : "unreachable";
  } catch {
    return "unreachable";
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  const supabase = await checkSupabaseConnectivity();

  return NextResponse.json(
    {
      status: "ok",
      time: new Date().toISOString(),
      dependencies: {
        supabase,
      },
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, private",
      },
    },
  );
}
