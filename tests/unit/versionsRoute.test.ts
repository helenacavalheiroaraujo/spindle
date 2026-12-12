// Story 50 · "OnPlan reads a pressing": one test per use case against the route, with the database read
// replaced by fixed data (illustrative). The body must be exactly the story 47 rule's output.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { partnerVersion, type PartnerCopySource, type PartnerVersionSource } from "@/lib/rules/partnerVersion";

const getSource = vi.fn();
vi.mock("@/lib/db/partner", () => ({ getPartnerVersionSource: (id: string) => getSource(id) }));

const { GET, POST, PUT, PATCH, DELETE } = await import("@/app/api/v1/versions/[id]/route");

const KEY = "test-key-illustrative";
const V = "20000000-0000-0000-0000-000000000063";

const version: PartnerVersionSource = {
  id: V,
  name: "2012 Reissue",
  label: "XL Recordings",
  releaseYear: 2012,
  country: "UK",
  format: "2×LP",
  album: { artist: "Radiohead", title: "OK Computer", coverUrl: "https://coverartarchive.org/release/example/front" },
};
const pressing = { name: "2012 Reissue", label: "XL Recordings", releaseYear: 2012, country: "UK" };
const allMatch = { cover_label: "match", country_year: "match", matrix: "match" } as const;
const copy = (id: string, price: number): PartnerCopySource => ({
  id,
  price,
  status: "on_sale",
  claimedVersionId: V,
  actualVersionId: V,
  hasMatrixPhoto: true,
  checks: allMatch,
  sellerId: `seller-${id}`,
  shopName: "Discos do Porto",
  coverPhotoUrl: null,
  album: version.album,
  claimedVersion: pressing,
  actualVersion: pressing,
  condition: { code: "VG+", name: "Very Good Plus" },
});

const call = (method: (r: Request, c: { params: Promise<{ id: string }> }) => Promise<Response>, id: string, key?: string) =>
  method(new Request(`http://localhost/api/v1/versions/${id}`, { headers: key === undefined ? {} : { "X-Api-Key": key } }), {
    params: Promise.resolve({ id }),
  });

const expectError = async (res: Response, status: number, code: string) => {
  expect(res.status).toBe(status);
  expect(res.headers.get("content-type")).toMatch(/application\/json/);
  expect((await res.json()).error.code).toBe(code);
};

beforeEach(() => {
  vi.stubEnv("ONPLAN_API_KEY", KEY);
  getSource.mockReset();
});
afterEach(() => vi.unstubAllEnvs());

describe("GET /api/v1/versions/{id}", () => {
  it("1 · right key, known version → 200, exactly the story 47 format", async () => {
    const listings = [copy("b", 50), copy("a", 40)];
    getSource.mockResolvedValue({ version, listings });
    const res = await call(GET, V, KEY);
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toMatch(/application\/json/);
    const body = await res.json();
    expect(body).toEqual(partnerVersion(version, listings));
    expect(body.copies.map((c: { id: string }) => c.id)).toEqual(["a", "b"]);
    expect(JSON.stringify(body)).not.toMatch(/light|check|claimed|buyer|test-key/i);
  });

  it("2 · right key, no copies on sale → 200, copies: []", async () => {
    getSource.mockResolvedValue({ version, listings: [] });
    const res = await call(GET, V, KEY);
    expect(res.status).toBe(200);
    expect((await res.json()).copies).toEqual([]);
  });

  it("3 · no key → 401 unauthenticated, no database read", async () => {
    await expectError(await call(GET, V), 401, "unauthenticated");
    expect(getSource).not.toHaveBeenCalled();
  });

  it("4 · wrong key → 403 forbidden, no database read", async () => {
    await expectError(await call(GET, V, "wrong"), 403, "forbidden");
    expect(getSource).not.toHaveBeenCalled();
  });

  it("5a · unknown version → 404 not_found", async () => {
    getSource.mockResolvedValue(null);
    await expectError(await call(GET, V, KEY), 404, "not_found");
  });

  it("5b · an id that is not a UUID → 404 not_found, no database read", async () => {
    await expectError(await call(GET, "42", KEY), 404, "not_found");
    expect(getSource).not.toHaveBeenCalled();
  });

  it.each([
    ["POST", POST],
    ["PUT", PUT],
    ["PATCH", PATCH],
    ["DELETE", DELETE],
  ])("6 · %s → 405 method_not_allowed, Allow: GET", async (_, method) => {
    const res = await method();
    await expectError(res, 405, "method_not_allowed");
    expect(res.headers.get("allow")).toBe("GET");
  });

  it("7 · database error → 500 server_error, no internal detail", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    getSource.mockRejectedValue(new Error('relation "versions" does not exist'));
    const res = await call(GET, V, KEY);
    expect(res.status).toBe(500);
    const text = await res.text();
    expect(JSON.parse(text).error.code).toBe("server_error");
    expect(text).not.toMatch(/relation|versions|exist/);
  });

  it("no key configured on the server → 500, nobody gets in", async () => {
    vi.stubEnv("ONPLAN_API_KEY", "");
    await expectError(await call(GET, V, KEY), 500, "server_error");
    expect(getSource).not.toHaveBeenCalled();
  });
});
