import { listAlbumSummaries } from "@/lib/db/albums";
import { listArtists } from "@/lib/db/artists";
import { Header } from "@/components/Header";
import { ArtistsGrid } from "@/components/ArtistsGrid";

// Story 54 · The artists on a page of their own. Design: docs/design/artists-page-approved.html (option A, grid).
// "Artists" in the menu links here (DECISIONS 2026-12-12: the panel of story 51 is gone).
export default async function ArtistsPage() {
  const [artists, albums] = await Promise.all([listArtists(), listAlbumSummaries()]);
  return (
    <main className="px-4 pb-16 page-main">
      <Header />
      <ArtistsGrid artists={artists} albums={albums.map((a) => ({ artist: a.artist, releaseYear: a.releaseYear, coverUrl: a.coverUrl }))} />
    </main>
  );
}
