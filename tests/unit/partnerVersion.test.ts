// Decision table from story 47 · "A pressing others can read" (use cases 1–3 and acceptance criteria),
// DECISIONS.md 2026-12-11 (OnPlan contract; copies = active listings, finding #84) and finding #85 (order).
import { describe, expect, it } from "vitest";
import { partnerListing } from "@/lib/rules/partnerListing";
import { partnerVersion, type PartnerCopySource, type PartnerVersion, type PartnerVersionSource } from "@/lib/rules/partnerVersion";

// Demo id from the OnPlan contract (DECISIONS 2026-12-11): OK Computer 2012 Reissue. Illustrative data.
const V = "20000000-0000-0000-0000-000000000063";
const OTHER = "20000000-0000-0000-0000-000000000061";

const version: PartnerVersionSource = {
  id: V,
  name: "2012 Reissue",
  label: "XL Recordings",
  releaseYear: 2012,
  country: "UK",
  format: "2×LP",
  album: { artist: "Radiohead", title: "OK Computer", coverUrl: "https://coverartarchive.org/release/example/front" },
};

const allMatch = { cover_label: "match", country_year: "match", matrix: "match" } as const;
const matrixUnsure = { ...allMatch, matrix: "uncertain" } as const;
const noMatch = { cover_label: "match", country_year: "no_match", matrix: "no_match" } as const;
const pressing = { name: "2012 Reissue", label: "XL Recordings", releaseYear: 2012, country: "UK" };
const otherPressing = { name: "1997 Original", label: "Parlophone", releaseYear: 1997, country: "UK" };

const copy = (id: string, price: number, o: Partial<PartnerCopySource> = {}): PartnerCopySource => ({
  id,
  price,
  status: "on_sale",
  claimedVersionId: V,
  actualVersionId: V,
  hasMatrixPhoto: true,
  checks: allMatch,
  sellerId: `seller-${id}`,
  shopName: null,
  coverPhotoUrl: null,
  album: version.album,
  claimedVersion: pressing,
  actualVersion: pressing,
  condition: { code: "VG+", name: "Very Good Plus" },
  ...o,
});

const found = (result: PartnerVersion | "not_found"): PartnerVersion => {
  if (result === "not_found") throw new Error("expected a version");
  return result;
};
const ids = (listings: PartnerCopySource[]) => found(partnerVersion(version, listings)).copies.map((c) => c.id);

describe("partnerVersion · the whole format (use cases 1–2)", () => {
  it("a version with copies on sale has every field, one entry per copy", () => {
    const one = copy("a", 40, { shopName: "Discos do Porto" });
    expect(partnerVersion(version, [one])).toEqual({
      id: V,
      url: `https://spindle-three.vercel.app/versions/${V}`,
      artist: "Radiohead",
      album: "OK Computer",
      cover_url: "https://coverartarchive.org/release/example/front",
      pressing: { name: "2012 Reissue", label: "XL Recordings", year: 2012, country: "UK", format: "2×LP" },
      copies: [partnerListing(one)],
    });
  });

  it("a version with no copies on sale has every field and copies: []", () => {
    const result = found(partnerVersion(version, []));
    expect(result.copies).toEqual([]);
    expect(Object.keys(result)).toEqual(["id", "url", "artist", "album", "cover_url", "pressing", "copies"]);
  });

  it("every field has its type", () => {
    const result = found(partnerVersion(version, [copy("a", 40)]));
    expect(typeof result.id).toBe("string");
    expect(typeof result.url).toBe("string");
    expect(typeof result.artist).toBe("string");
    expect(typeof result.album).toBe("string");
    expect(typeof result.cover_url).toBe("string");
    expect(typeof result.pressing.year).toBe("number");
    for (const k of ["name", "label", "country", "format"] as const) expect(typeof result.pressing[k]).toBe("string");
    expect(Array.isArray(result.copies)).toBe(true);
  });
});

describe("partnerVersion · cover (DECISIONS 2026-12-12, full addresses)", () => {
  it("an album cover stored as a path gets Spindle's address, on the version and on a copy without a photo", () => {
    const album = { ...version.album, coverUrl: "/photos/cover.svg" };
    const result = found(partnerVersion({ ...version, album }, [copy("a", 40, { album })]));
    const full = "https://spindle-three.vercel.app/photos/cover.svg";
    expect(result.cover_url).toBe(full);
    expect(result.copies[0].cover_url).toBe(full);
  });
});

describe("partnerVersion · unknown version (use case 3)", () => {
  it("no version → not_found", () => {
    expect(partnerVersion(null, [copy("a", 40)])).toBe("not_found");
  });
});

describe("partnerVersion · url is the permanent address", () => {
  it.each([
    ["https://spindle-three.vercel.app", `https://spindle-three.vercel.app/versions/${V}`],
    ["https://spindle-three.vercel.app/", `https://spindle-three.vercel.app/versions/${V}`],
  ])("site %s → %s", (site, expected) => {
    expect(found(partnerVersion(version, [], site)).url).toBe(expected);
  });

  it("the url does not change with the copies on sale", () => {
    expect(found(partnerVersion(version, [])).url).toBe(found(partnerVersion(version, [copy("a", 40)])).url);
  });
});

describe("partnerVersion · which copies (active listings, finding #84)", () => {
  it.each([
    ["green, on sale", copy("x", 40), true],
    ["yellow, on sale", copy("x", 40, { checks: matrixUnsure }), true],
    ["no matrix photo (yellow), on sale", copy("x", 40, { hasMatrixPhoto: false }), true],
    ["red moved here from another version (yellow here)", copy("x", 40, { claimedVersionId: OTHER, claimedVersion: otherPressing, checks: noMatch }), true],
    ["sold", copy("x", 40, { status: "sold" }), false],
    ["removed", copy("x", 40, { status: "removed" }), false],
    ["red, not yet moved", copy("x", 40, { checks: noMatch }), false],
    ["claimed here, red and moved to another version (claimed-only)", copy("x", 40, { actualVersionId: OTHER, actualVersion: otherPressing, checks: noMatch }), false],
    ["a listing of another version", copy("x", 40, { claimedVersionId: OTHER, actualVersionId: OTHER }), false],
  ] as const)("%s → in copies: %s", (_case, listing, expected) => {
    expect(ids([listing]).includes("x")).toBe(expected);
  });
});

describe("partnerVersion · order (finding #85, story 5)", () => {
  it("cheapest first, green and yellow mixed", () => {
    const listings = [
      copy("green45", 45),
      copy("yellow30", 30, { checks: matrixUnsure }),
      copy("moved38", 38, { claimedVersionId: OTHER, claimedVersion: otherPressing, checks: noMatch }),
      copy("red20", 20, { checks: noMatch }),
      copy("sold10", 10, { status: "sold" }),
    ];
    expect(ids(listings)).toEqual(["yellow30", "moved38", "green45"]);
  });
});

describe("partnerVersion · each copy is the story 42 format", () => {
  it("each copy equals partnerListing of that listing", () => {
    const listings = [copy("a", 40, { shopName: "Discos do Porto", coverPhotoUrl: "https://photos.example/a.jpg" }), copy("b", 35)];
    expect(found(partnerVersion(version, listings)).copies).toEqual([partnerListing(listings[1]), partnerListing(listings[0])]);
  });
});

describe("partnerVersion · never the traffic light, check results or claimed version (Q6, Q12)", () => {
  it("none of them appears anywhere in the format", () => {
    const moved = copy("m", 38, { claimedVersionId: OTHER, claimedVersion: otherPressing, checks: noMatch });
    const text = JSON.stringify(partnerVersion(version, [moved, copy("y", 30, { checks: matrixUnsure })]));
    for (const word of ["light", "green", "yellow", "red", "Match", "Check", "No match", "check", "uncertain", "no_match", "claimed", "1997 Original", "Parlophone"]) {
      expect(text).not.toContain(word);
    }
  });
});
