// The Artists page (story 54; the panel of story 51 before it): the order of the artists, the genre pills and the "[n] records" count.
// Covered by tests/unit/artistsPanel.test.ts.
import { artistAlbums, artistImage, artistLine, sortByName, type Artist } from "./artists";

// The pills, after "All", in the order of the approved design and the story's criteria (owner's choice,
// 12 Dec 2026). A genre with no artist has no pill.
export const PILL_ORDER = ["Rock", "Classical", "Electronic", "Jazz", "Fado", "Hip-hop", "Soul and funk"] as const;
export const ALL = "All";

type AlbumFacts = { artist: string; releaseYear: number; coverUrl: string };

export type PanelArtist = { name: string; slug: string; genre: string; line: string; image: string | null };
export type Panel = { countLine: string; pills: string[]; artists: PanelArtist[] };

// The whole panel for one chosen pill ("All" or a genre). Artists whose name matches no album are not shown.
// The count line keeps the total whatever pill is chosen.
export function artistsPanel(artists: Artist[], albums: AlbumFacts[], pill: string = ALL): Panel {
  const shown = sortByName(artists)
    .map((a) => ({ artist: a, albums: artistAlbums(albums, a.name) }))
    .filter((x) => x.albums.length > 0);
  const genres = new Set(shown.map((x) => x.artist.genre));
  return {
    countLine: `${shown.length} ${shown.length === 1 ? "artist" : "artists"} · Illustrative data`,
    pills: [ALL, ...PILL_ORDER.filter((g) => genres.has(g)), ...[...genres].filter((g) => !(PILL_ORDER as readonly string[]).includes(g))],
    artists: shown
      .filter((x) => pill === ALL || x.artist.genre === pill)
      .map(({ artist, albums }) => ({
        name: artist.name,
        slug: artist.slug,
        genre: artist.genre,
        line: artistLine(artist.genre, albums.length),
        image: artistImage(artist.photo, albums),
      })),
  };
}

// Every artist name that matches no album exactly (the data test: it must be empty).
export function artistsWithoutAlbums(artists: { name: string }[], albums: { artist: string }[]): string[] {
  const names = new Set(albums.map((a) => a.artist));
  return artists.filter((a) => !names.has(a.name)).map((a) => a.name);
}
