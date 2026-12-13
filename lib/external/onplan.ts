// Calls to OnPlan's API (story 55, docs/assignment-3/api-contract-v1.md). Server only: the key is read here
// and never sent to the browser or written to the logs. What each answer means: lib/rules/onplanAnswer.ts.
import type { OnplanAnswer } from "@/lib/rules/onplanAnswer";

const BASE_URL = "https://onplan.alwaysdata.net/api/v1";
const TIMEOUT_MS = 2000;

export async function callOnplan(method: "GET" | "POST" | "DELETE", path: string, body?: unknown): Promise<OnplanAnswer> {
  const key = process.env.ONPLAN_OUTBOUND_API_KEY;
  if (!key) return { status: 401, body: null }; // not configured: the same as a refused key
  try {
    const res = await fetch(`${process.env.ONPLAN_URL ?? BASE_URL}${path}`, {
      method,
      headers: { "X-Api-Key": key, Accept: "application/json", ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const text = await res.text();
    let json: unknown = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      // not JSON: the status alone decides
    }
    return { status: res.status, body: json };
  } catch {
    return { status: null, body: null };
  }
}
