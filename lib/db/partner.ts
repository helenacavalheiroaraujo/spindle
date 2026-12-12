// A version and its on-sale listings, as the story 47 rule needs them (story 50: GET /api/v1/versions/{id}).
// Only facts are read here; which copies count and how each reads stay in lib/rules/partnerVersion.ts.
import { db } from "./client";
import { LISTING_FACTS_COLUMNS, toListingFacts } from "./listings";
import { listingPlace } from "@/lib/rules/seller";
import type { PartnerCopySource, PartnerVersionSource } from "@/lib/rules/partnerVersion";

type PressingRow = { name: string; label: string; release_year: number; country: string };
const pressingOf = (p: PressingRow) => ({ name: p.name, label: p.label, releaseYear: p.release_year, country: p.country });

// Null when there is no such version.
export async function getPartnerVersionSource(
  versionId: string,
): Promise<{ version: PartnerVersionSource; listings: PartnerCopySource[] } | null> {
  const client = db();
  const versionResult = await client
    .from("versions")
    .select("id, name, label, release_year, country, format, albums (artist, title, cover_url)")
    .eq("id", versionId)
    .maybeSingle();
  if (versionResult.error?.code === "22P02") return null; // not a valid version id
  if (versionResult.error) throw versionResult.error;
  const v = versionResult.data;
  if (!v) return null;
  const albumRow = v.albums as unknown as { artist: string; title: string; cover_url: string };
  const album = { artist: albumRow.artist, title: albumRow.title, coverUrl: albumRow.cover_url };

  const listings = await client
    .from("listings")
    .select(
      `id, price, seller_id, seller_city, seller_shop_name, cover_photo_url, ${LISTING_FACTS_COLUMNS},
       profiles (shop_name, city),
       condition_grades (code, name),
       claimed:versions!listings_claimed_version_id_fkey (name, label, release_year, country),
       actual:versions!listings_actual_version_id_fkey (name, label, release_year, country)`,
    )
    .eq("status", "on_sale")
    .or(`claimed_version_id.eq.${versionId},actual_version_id.eq.${versionId}`);
  if (listings.error) throw listings.error;

  return {
    version: {
      id: v.id,
      name: v.name,
      label: v.label,
      releaseYear: v.release_year,
      country: v.country,
      format: v.format,
      album,
    },
    listings: listings.data.map((l) => {
      const profile = l.profiles as unknown as { shop_name: string | null; city: string | null };
      const place = listingPlace(
        { sellerCity: l.seller_city, sellerShopName: l.seller_shop_name },
        { city: profile.city, shopName: profile.shop_name },
      );
      return {
        ...toListingFacts(l as unknown as Parameters<typeof toListingFacts>[0]),
        id: l.id,
        price: Number(l.price),
        sellerId: l.seller_id,
        shopName: place.shopName,
        coverPhotoUrl: l.cover_photo_url,
        album,
        claimedVersion: pressingOf(l.claimed as unknown as PressingRow),
        actualVersion: pressingOf(l.actual as unknown as PressingRow),
        condition: l.condition_grades as unknown as { code: string; name: string },
      };
    }),
  };
}
