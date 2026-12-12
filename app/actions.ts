"use server";
// Server actions: the browser never reads the database. Search (story 1), saved priorities (story 2), home page (story 12), listings beside the recommendation (story 5).
import { listAlbumSummaries, type AlbumSummary } from "@/lib/db/albums";
import { crates, featuredAlbum, type Genre } from "@/lib/rules/home";
import { searchAlbums } from "@/lib/rules/albumSearch";
import { searchSuggestions } from "@/lib/rules/searchSuggestions";
import { boxContent, type BoxContent } from "@/lib/rules/suggestionBox";
import { getVersionListings, type ListingDetails } from "@/lib/db/listings";
import { currentProfileId } from "@/lib/db/profiles";
import { saveRanking } from "@/lib/db/preferences";
import { currentUserId } from "@/lib/db/session";
import { parsePriorities } from "@/lib/rules/priorities";
import { getEventsWithRecords, getVersionEvents } from "@/lib/db/listingEvents";
import { eventsPage, type EventsPage } from "@/lib/rules/eventsPage";
import { eventCards, type EventCard } from "@/lib/rules/listingEvents";
import { listArtists } from "@/lib/db/artists";
import type { Artist } from "@/lib/rules/artists";

export type SearchResponse = { albums: AlbumSummary[]; suggestions: AlbumSummary[] };

export async function search(typed: string): Promise<SearchResponse> {
  const all = await listAlbumSummaries();
  const albums = searchAlbums(all, typed);
  return { albums, suggestions: albums.length === 0 ? searchSuggestions(all, typed) : [] };
}

// Suggestion box under the search box (story 16): the rule picks what the box shows.
export async function suggest(typed: string): Promise<BoxContent<AlbumSummary>> {
  return boxContent(await listAlbumSummaries(), typed);
}

// Listings beside the recommendation on desktop (story 5): loaded on their own, so a failure only
// affects that area, and phones (which open the listings on their own screen) never load them.
// viewerId: the signed-in user's profile id, for "Your listing" on their own listings (finding #12).
export async function versionListings(
  versionId: string,
): Promise<{ listings: ListingDetails[]; viewerId: string | null; record: { albumTitle: string; versionName: string } }> {
  const [data, viewerId] = await Promise.all([getVersionListings(versionId), currentProfileId()]);
  // record: the album and version, for the summary in the log-in window (story 27).
  const record = { albumTitle: data?.version.albumTitle ?? "", versionName: data?.version.name ?? "" };
  return { listings: data?.listings ?? [], viewerId, record };
}

// "Hear it before you buy" on the version page and the listing page (stories 41 and 48): the events
// of the pressing, loaded on their own, so a failure only affects that area and Buy keeps working.
export async function versionEventCards(versionId: string): Promise<EventCard[]> {
  return eventCards(await getVersionEvents(versionId), new Date());
}

// "See recommendation" (story 2 · phase 2): a signed-in buyer's ranking is saved, replacing any saved one
// (finding #11). Signed out: nothing is saved. A failed save does not stop the buyer; the ranking still
// travels in the address.
export async function savePriorities(value: string): Promise<void> {
  const userId = await currentUserId();
  if (!userId) return;
  try {
    await saveRanking(userId, parsePriorities(value));
  } catch (error) {
    console.error(error);
  }
}

export type HomeData = {
  crates: { genre: Genre; count: number }[];
  featured: { id: string; title: string; artist: string; releaseYear: number; coverUrl: string } | null;
};

// Crates and the featured album for the home page (story 12): loaded on their own, so a failure only affects
// those sections and the search stays usable.
export async function homeData(): Promise<HomeData> {
  const albums = await listAlbumSummaries();
  const featured = featuredAlbum(albums);
  return {
    crates: crates(albums),
    featured: featured && {
      id: featured.id,
      title: featured.title,
      artist: featured.artist,
      releaseYear: featured.releaseYear,
      coverUrl: featured.coverUrl,
    },
  };
}

// The Events page (story 45): every upcoming event with its record, loaded on its own, so a failure shows
// the shared error screen with "Try again". type: the filter in the address.
export async function eventsPageData(type?: string): Promise<EventsPage> {
  return eventsPage(await getEventsWithRecords(), new Date(), type);
}

// The Artists panel (story 51): every artist and the albums' facts; lib/rules/artistsPanel decides what shows.
export async function loadArtistsPanel(): Promise<{ artists: Artist[]; albums: { artist: string; releaseYear: number; coverUrl: string }[] }> {
  const [artists, albums] = await Promise.all([listArtists(), listAlbumSummaries()]);
  return { artists, albums: albums.map((a) => ({ artist: a.artist, releaseYear: a.releaseYear, coverUrl: a.coverUrl })) };
}
