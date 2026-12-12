// The rules every Spindle API endpoint follows (story 50 · API contract v1, section 1): covered by
// tests/unit/partnerApi.test.ts. The key check runs before any database read; errors use one shape.
import { createHash, timingSafeEqual } from "node:crypto";

export type ApiErrorCode = "unauthenticated" | "forbidden" | "not_found" | "method_not_allowed" | "server_error";

export type ApiError = { status: number; body: { error: { code: ApiErrorCode; message: string } } };

// HTTP status and message of each code, as in the contract's error table.
const ERRORS: Record<ApiErrorCode, { status: number; message: string }> = {
  unauthenticated: { status: 401, message: "The X-Api-Key header is missing." },
  forbidden: { status: 403, message: "The API key is not valid." },
  not_found: { status: 404, message: "Version not found." },
  method_not_allowed: { status: 405, message: "This endpoint only accepts GET." },
  server_error: { status: 500, message: "Something went wrong on Spindle's side." },
};

export function apiError(code: ApiErrorCode): ApiError {
  const { status, message } = ERRORS[code];
  return { status, body: { error: { code, message } } };
}

// "ok", or the error to answer. With no key configured on the server, nobody gets in (server_error).
export function checkApiKey(sent: string | null, expected: string | undefined): "ok" | ApiError {
  if (!expected) return apiError("server_error");
  if (sent === null || sent === "") return apiError("unauthenticated");
  // Compare hashes in constant time, so the answer time says nothing about the key.
  const a = createHash("sha256").update(sent).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b) ? "ok" : apiError("forbidden");
}

// Spindle ids are UUIDs; anything else cannot be a version, so it answers "not found" without a database read.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function isSpindleId(id: string): boolean {
  return UUID.test(id);
}
