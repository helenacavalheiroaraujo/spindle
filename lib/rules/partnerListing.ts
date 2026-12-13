// A listing as a partner app (OnPlan) reads it (story 42 · API contract v1, 11 Dec 2026): covered by
// tests/unit/partnerListing.test.ts. No endpoint yet: GET /api/v1/listings/{id} comes in the API phase (Q7).
// Never in the format: the traffic light, the check results, the claimed version (Q6, Q12) and a seller's
// personal name (Q13, finding #64).
import type { ListingFacts } from "@/lib/rules/activeListings";
import { sellerOf } from "@/lib/rules/seller";

export const SPINDLE_SITE_URL = "https://spindle-three.vercel.app";

export type PartnerListingSource = {
  id: string;
  status: ListingFacts["status"];
  price: number;
  sellerId: string;
  shopName: string | null; // where the listing is sold from (lib/rules/seller.ts listingPlace)
  coverPhotoUrl: string | null; // the seller's photo; older seed listings have none
  album: { artist: string; title: string; coverUrl: string };
  claimedVersion: PartnerVersion; // read only to show it never reaches the format
  actualVersion: PartnerVersion;
  condition: { code: string; name: string };
};

type PartnerVersion = { name: string; label: string; releaseYear: number; country: string };

export type PartnerListing = {
  id: string;
  url: string;
  artist: string;
  album: string;
  cover_url: string;
  pressing: { name: string; label: string; year: number; country: string };
  condition: { code: string; name: string };
  price: { amount: number; currency: "EUR" };
  availability: "available" | "sold";
  seller: { id: string; name: string };
};

// An image stored as a path on Spindle ("/photos/…") gets Spindle's address, so OnPlan can load it
// (DECISIONS 2026-12-12: partner covers are always full addresses). Full addresses are sent unchanged.
export function fullAddress(address: string, siteUrl: string = SPINDLE_SITE_URL): string {
  return address.startsWith("/") ? `${siteUrl.replace(/\/+$/, "")}${address}` : address;
}

export function partnerListing(source: PartnerListingSource, siteUrl: string = SPINDLE_SITE_URL): PartnerListing | "not_found" {
  // Why a seller removed a listing stays private: it answers as if it did not exist (Q14).
  if (source.status === "removed") return "not_found";
  const seller = sellerOf(source.shopName);
  const version = source.actualVersion; // the pressing it really is, never the claimed one
  const site = siteUrl.replace(/\/+$/, "");
  return {
    id: source.id,
    url: `${site}/listings/${source.id}`,
    artist: source.album.artist,
    album: source.album.title,
    cover_url: fullAddress(source.coverPhotoUrl ?? source.album.coverUrl, site), // this copy, or the album cover (Q15)
    pressing: { name: version.name, label: version.label, year: version.releaseYear, country: version.country },
    condition: { code: source.condition.code, name: source.condition.name },
    price: { amount: source.price, currency: "EUR" },
    availability: source.status === "on_sale" ? "available" : "sold",
    seller: { id: source.sellerId, name: seller.kind === "shop" ? seller.shopName : "Private seller" },
  };
}
