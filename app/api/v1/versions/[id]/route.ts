// GET /api/v1/versions/{id}: a pressing as OnPlan reads it (story 50 · API contract v1, section 3).
// Covered by tests/unit/versionsRoute.test.ts. The key is checked before any database read; the body
// is the story 47 rule's output, never built here.
import { apiError, checkApiKey, isSpindleId, type ApiError } from "@/lib/rules/partnerApi";
import { partnerVersion } from "@/lib/rules/partnerVersion";
import { getPartnerVersionSource } from "@/lib/db/partner";

export const dynamic = "force-dynamic";

const send = (e: ApiError) =>
  Response.json(e.body, { status: e.status, headers: e.status === 405 ? { Allow: "GET" } : undefined });

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const key = checkApiKey(request.headers.get("x-api-key"), process.env.ONPLAN_API_KEY);
  if (key !== "ok") return send(key);

  const { id } = await params;
  if (!isSpindleId(id)) return send(apiError("not_found"));

  try {
    const source = await getPartnerVersionSource(id);
    const version = partnerVersion(source?.version ?? null, source?.listings ?? []);
    if (version === "not_found") return send(apiError("not_found"));
    return Response.json(version);
  } catch {
    // No detail leaves the server: the message is the contract's generic one.
    console.error(`GET /api/v1/versions/${id}: database error`);
    return send(apiError("server_error"));
  }
}

const notAllowed = () => send(apiError("method_not_allowed"));
export { notAllowed as POST, notAllowed as PUT, notAllowed as PATCH, notAllowed as DELETE };
