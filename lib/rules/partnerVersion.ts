// A pressing as a partner app (OnPlan) reads it (story 47 · API contract v1, 11 Dec 2026): covered by
// tests/unit/partnerVersion.test.ts. Served by GET /api/v1/versions/{id} (story 50, app/api/v1/versions/[id]/route.ts).
// Never in the format: the traffic light, the check results and the claimed version (Q6, Q12).
import { isActiveFor } from "@/lib/rules/activeListings";
import { listingsForVersion, type ListingForList } from "@/lib/rules/listingOrder";
import { fullAddress, partnerListing, SPINDLE_SITE_URL, type PartnerListing, type PartnerListingSource } from "@/lib/rules/partnerListing";

export type PartnerVersionSource = {
  id: string;
  name: string;
  label: string;
  releaseYear: number;
  country: string;
  format: string;
  album: { artist: string; title: string; coverUrl: string };
};

// A listing with the facts both rules need: which copies count (active listings) and how each reads (story 42).
export type PartnerCopySource = PartnerListingSource & ListingForList;

export type PartnerVersion = {
  id: string;
  url: string;
  artist: string;
  album: string;
  cover_url: string;
  pressing: { name: string; label: string; year: number; country: string; format: string };
  copies: PartnerListing[];
};

export function partnerVersion(
  version: PartnerVersionSource | null,
  listings: PartnerCopySource[],
  siteUrl: string = SPINDLE_SITE_URL,
): PartnerVersion | "not_found" {
  if (!version) return "not_found";
  // The version page's order (story 5, cheapest first), keeping only the active listings (Shared rules, finding #84).
  const copies = listingsForVersion(listings, version.id)
    .filter((row) => isActiveFor(row.listing, version.id))
    .map((row) => partnerListing(row.listing, siteUrl))
    .filter((copy): copy is PartnerListing => copy !== "not_found");
  return {
    id: version.id,
    url: `${siteUrl.replace(/\/+$/, "")}/versions/${version.id}`,
    artist: version.album.artist,
    album: version.album.title,
    cover_url: fullAddress(version.album.coverUrl, siteUrl),
    pressing: {
      name: version.name,
      label: version.label,
      year: version.releaseYear,
      country: version.country,
      format: version.format,
    },
    copies,
  };
}
