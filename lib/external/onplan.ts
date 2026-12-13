// Calls to OnPlan's API (story 55, docs/assignment-3/api-contract-v1.md). Server only: the key is read here
// and never sent to the browser or written to the logs. What each answer means: lib/rules/onplanAnswer.ts.
import type { OnplanAnswer } from "@/lib/rules/onplanAnswer";

const BASE_URL = "https://onplan.alwaysdata.net/api/v1";
const TIMEOUT_MS = 2000;

// Story 56 · what buyers read is kept for 60 seconds (API contract) and dropped when Spindle creates or cancels
// an event. Not kept against the fake OnPlan of the tests (ONPLAN_URL).
export const EVENTS_TAG = "onplan-events";

export function readOnplanEvents(versionId?: string): Promise<OnplanAnswer> {
  const record = versionId ? `record=spindle:${encodeURIComponent(versionId)}&` : "";
  const cache: RequestInit = process.env.ONPLAN_URL ? { cache: "no-store" } : { next: { revalidate: 60, tags: [EVENTS_TAG] } };
  return callOnplan("GET", `/events?${record}limit=50`, undefined, cache);
}

export async function callOnplan(
  method: "GET" | "POST" | "DELETE",
  path: string,
  body?: unknown,
  cache: RequestInit = { cache: "no-store" },
): Promise<OnplanAnswer> {
  const key = process.env.ONPLAN_OUTBOUND_API_KEY;
  if (!key) return { status: 401, body: null }; // not configured: the same as a refused key
  try {
    const res = await fetch(`${process.env.ONPLAN_URL ?? BASE_URL}${path}`, {
      method,
      headers: { "X-Api-Key": key, Accept: "application/json", ...(body ? { "Content-Type": "application/json" } : {}) },
      body: body ? JSON.stringify(body) : undefined,
      ...cache,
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
