// Artist rules (story 52): an artist's albums, the photo of the banner, and the photo credits.
// Covered by tests/unit/artists.test.ts.
import { newestFirst, recordsLabel } from "./home";

export type ArtistPhoto = {
  url: string;
  author: string;
  licence: string;
  licenceUrl: string | null; // public domain has no licence link
  sourceUrl: string; // the photo's page on Wikimedia Commons
};

export type Artist = { name: string; slug: string; genre: string; photo: ArtistPhoto | null };

type AlbumFacts = { artist: string; releaseYear: number; coverUrl: string };

// An artist's albums: exactly their name in albums.artist (story 51 · Data), newest first, as on the genre page.
export function artistAlbums<T extends AlbumFacts>(albums: T[], name: string): T[] {
  return newestFirst(albums.filter((a) => a.artist === name));
}

// "Rock · 4 records" under the artist's name (banner and Artists panel).
export function artistLine(genre: string, albumCount: number): string {
  return `${genre} · ${recordsLabel(albumCount)}`;
}

// The round photo: the artist's own photo, or with none the cover of their newest album; null with neither.
export function artistImage(photo: ArtistPhoto | null, albums: AlbumFacts[]): string | null {
  return photo?.url ?? newestFirst(albums)[0]?.coverUrl ?? null;
}

export type CreditLine = { artist: string; author: string; sourceUrl: string; licence: string; licenceUrl: string | null };

// The credits page: one line per artist with a photo, alphabetical (ignoring case and accents).
export function photoCredits(artists: Artist[]): CreditLine[] {
  return sortByName(artists.filter((a) => a.photo !== null)).map((a) => ({
    artist: a.name,
    author: a.photo!.author,
    sourceUrl: a.photo!.sourceUrl,
    licence: a.photo!.licence,
    licenceUrl: a.photo!.licenceUrl,
  }));
}

// The credit line as plain text: "Radiohead: photo by Yasuko Otani, CC BY-SA 4.0, via Wikimedia Commons, cropped."
export function creditText(c: CreditLine): string {
  return `${c.artist}: photo by ${c.author}, ${c.licence}, via Wikimedia Commons, cropped.`;
}

export const CREDITS_NOTE = "Photos are cropped to a circle. They do not mean the artists endorse Spindle.";

// Alphabetical, ignoring case and accents: "Amália" sorts as "amalia", "AWOLNATION" as "awolnation".
export function sortByName<T extends { name: string }>(items: T[]): T[] {
  const key = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  return [...items].sort((a, b) => (key(a.name) < key(b.name) ? -1 : key(a.name) > key(b.name) ? 1 : 0));
}
