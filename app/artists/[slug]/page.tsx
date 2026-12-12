import Link from "next/link";
import { notFound } from "next/navigation";
import { listAlbumSummaries } from "@/lib/db/albums";
import { getArtistBySlug } from "@/lib/db/artists";
import { artistAlbums, artistImage, artistLine } from "@/lib/rules/artists";
import { Header } from "@/components/Header";
import { GenreAlbums } from "@/app/genres/[genre]/GenreAlbums";

// Artist page (story 52). Design: docs/design/artist-page-approved.html (option 1). The same layout as the genre page
// (story 12): a banner with the name, "[Genre] · [n] records" and the round photo, then the albums, newest first, in the
// genre page's rows. "Photo credits" under the list (DECISIONS 2026-12-12: the footer shows only on desktop).
export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [artist, all] = await Promise.all([getArtistBySlug(slug), listAlbumSummaries()]);
  if (!artist) notFound();
  const albums = artistAlbums(all, artist.name);
  const image = artistImage(artist.photo, albums);

  return (
    <main className="px-4 pb-16 page-main">
      <Header />
      <div className="mt-3 flex min-h-40 items-center justify-between gap-4 overflow-hidden rounded-2xl bg-[#c4a26c] p-5 text-navy lg:min-h-48 lg:p-7">
        <div className="min-w-0 self-end">
          <h1 className="font-heading text-5xl leading-none lg:text-6xl">{artist.name}</h1>
          <p className="mt-1 text-sm lg:mt-1.5">{artistLine(artist.genre, albums.length)}</p>
        </div>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt=""
            width={150}
            height={150}
            className="h-24 w-24 shrink-0 rounded-full border-[5px] border-cream bg-sand object-cover object-[50%_25%] lg:mr-3 lg:h-[150px] lg:w-[150px]"
          />
        ) : null}
      </div>
      <p className="mb-2 mt-4 text-sm text-navy/70">Newest first · Illustrative data</p>
      <GenreAlbums albums={albums} />
      <p className="mt-5">
        <Link href="/credits" className="text-[13px] font-semibold text-navy/70 underline underline-offset-[3px] hover:text-navy">
          Photo credits
        </Link>
      </p>
    </main>
  );
}
