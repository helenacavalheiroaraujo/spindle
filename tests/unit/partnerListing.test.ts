// Decision table from story 42 · "A listing others can read" (use cases 1–5 and acceptance criteria),
// and DECISIONS.md 2026-12-11 (Q6, Q12–Q15).
import { describe, expect, it } from "vitest";
import { partnerListing, type PartnerListing, type PartnerListingSource } from "@/lib/rules/partnerListing";

const base: PartnerListingSource = {
  id: "7c1e0b52-0000-4000-8000-000000000001",
  status: "on_sale",
  price: 45,
  sellerId: "seller-42",
  shopName: "Discos do Porto",
  coverPhotoUrl: "https://photos.example/cover-of-this-copy.jpg",
  album: { artist: "Miles Davis", title: "Kind of Blue", coverUrl: "https://photos.example/album-cover.jpg" },
  claimedVersion: { name: "1959 Original", label: "Columbia", releaseYear: 1959, country: "US" },
  actualVersion: { name: "1959 Original", label: "Columbia", releaseYear: 1959, country: "US" },
  condition: { code: "VG+", name: "Very Good Plus" },
};

const found = (source: PartnerListingSource): PartnerListing => {
  const result = partnerListing(source);
  if (result === "not_found") throw new Error("expected a listing");
  return result;
};

describe("partnerListing · the whole format (use case 1)", () => {
  it("a listing on sale has every field, with its type", () => {
    expect(partnerListing(base)).toEqual({
      id: base.id,
      url: `https://spindle-three.vercel.app/listings/${base.id}`,
      artist: "Miles Davis",
      album: "Kind of Blue",
      cover_url: "https://photos.example/cover-of-this-copy.jpg",
      pressing: { name: "1959 Original", label: "Columbia", year: 1959, country: "US" },
      condition: { code: "VG+", name: "Very Good Plus" },
      price: { amount: 45, currency: "EUR" },
      availability: "available",
      seller: { id: "seller-42", name: "Discos do Porto" },
    });
  });
});

describe("partnerListing · availability (use cases 1–3, Q14)", () => {
  it.each([
    ["on_sale", "available"],
    ["sold", "sold"],
    ["removed", "not_found"],
  ] as const)("%s → %s", (status, expected) => {
    const result = partnerListing({ ...base, status });
    expect(result === "not_found" ? result : result.availability).toBe(expected);
  });

  it("a sold listing keeps every other field", () => {
    expect(found({ ...base, status: "sold" })).toEqual({ ...found(base), availability: "sold" });
  });
});

describe("partnerListing · seller name (use case 4, Q13)", () => {
  it.each([
    ["Discos do Porto", "Discos do Porto"], // a shop: its shop name
    ["  Discos do Porto  ", "Discos do Porto"], // spaces trimmed, as on every Spindle page
    [null, "Private seller"], // a private seller: never a personal name
    ["   ", "Private seller"],
  ])("shop name %j → %s", (shopName, expected) => {
    expect(found({ ...base, shopName }).seller).toEqual({ id: "seller-42", name: expected });
  });
});

describe("partnerListing · cover (use case 5, Q15)", () => {
  it.each([
    ["https://photos.example/cover-of-this-copy.jpg", "https://photos.example/cover-of-this-copy.jpg"], // this copy
    [null, "https://photos.example/album-cover.jpg"], // older listing without a photo: the album cover
    ["/photos/cover.svg", "https://spindle-three.vercel.app/photos/cover.svg"], // a path on Spindle: Spindle's full address (DECISIONS 2026-12-12)
  ])("seller's photo %j → %s", (coverPhotoUrl, expected) => {
    expect(found({ ...base, coverPhotoUrl }).cover_url).toBe(expected);
  });
});

describe("partnerListing · address", () => {
  it.each(["on_sale", "sold"] as const)("%s → always the permanent listing address", (status) => {
    expect(found({ ...base, status }).url).toBe(`https://spindle-three.vercel.app/listings/${base.id}`);
  });

  it("another site address, with or without a trailing slash", () => {
    expect((partnerListing(base, "http://localhost:3000/") as PartnerListing).url).toBe(`http://localhost:3000/listings/${base.id}`);
  });
});

describe("partnerListing · what never reaches OnPlan (Q6, Q11, Q12)", () => {
  const moved: PartnerListingSource = {
    ...base,
    claimedVersion: { name: "1959 Original", label: "Columbia", releaseYear: 1959, country: "US" },
    actualVersion: { name: "1997 Reissue", label: "Columbia Legacy", releaseYear: 1997, country: "EU" },
  };

  it("pressing comes from the actual version, even when the claimed one is different", () => {
    expect(found(moved).pressing).toEqual({ name: "1997 Reissue", label: "Columbia Legacy", year: 1997, country: "EU" });
  });

  it("no traffic light, no check results, no claimed version", () => {
    const text = JSON.stringify(found(moved));
    for (const word of ["verification", "light", "green", "yellow", "red", "check", "claimed", "1959 Original"]) {
      expect(text).not.toContain(word);
    }
    expect(Object.keys(found(moved)).sort()).toEqual(
      ["album", "artist", "availability", "condition", "cover_url", "id", "pressing", "price", "seller", "url"],
    );
  });
});
