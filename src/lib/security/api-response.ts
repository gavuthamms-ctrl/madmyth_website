import { NextResponse } from "next/server";

export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "MFA_REQUIRED"
  | "REAUTH_REQUIRED"
  | "NOT_FOUND"
  | "CONFLICT"
  | "INVALID_STATE_TRANSITION"
  | "INSUFFICIENT_STOCK"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

export interface ApiSuccess<T> {
  ok: true;
  data: T;
  requestId: string;
}

export interface ApiFailure {
  ok: false;
  error: {
    code: ApiErrorCode;
    message: string;
    details?: Record<string, string[]>;
  };
  requestId: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export function createRequestId(): string {
  return crypto.randomUUID();
}

export function apiOk<T>(data: T, requestId = createRequestId()): ApiSuccess<T> {
  return { ok: true, data, requestId };
}

export function apiError(
  code: ApiErrorCode,
  message: string,
  details?: Record<string, string[]>,
  requestId = createRequestId(),
): ApiFailure {
  return {
    ok: false,
    error: details ? { code, message, details } : { code, message },
    requestId,
  };
}

export function safeErrorJsonResponse(
  error: unknown,
  options: { status?: number; code?: ApiErrorCode; publicMessage?: string } = {},
): NextResponse<ApiFailure> {
  const requestId = createRequestId();
  const status = options.status ?? 500;
  const code = options.code ?? "INTERNAL_ERROR";
  const publicMessage =
    options.publicMessage ?? "An unexpected error occurred. Please try again later.";

  if (process.env.NODE_ENV !== "production") {
    console.error(`[MADMYTH ${requestId}]`, error);
  } else {
    console.error(
      JSON.stringify({
        level: "error",
        requestId,
        code,
        name: error instanceof Error ? error.name : "UnknownError",
      }),
    );
  }

  return NextResponse.json(apiError(code, publicMessage, undefined, requestId), {
    status,
    headers: { "Cache-Control": "no-store, private" },
  });
}
