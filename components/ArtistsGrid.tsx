"use client";
// The Artists page's pills and grid (story 54). Design: docs/design/artists-page-approved.html (option A, grid).
// Replaces the Artists panel of story 51 (DECISIONS 2026-12-12). The rule (order, pills, counts, photo fallback) is
// lib/rules/artistsPanel; this file only shows what it returns. "All" is chosen when the page opens; the chosen pill
// is not kept in the address.
import Link from "next/link";
import { useState } from "react";
import { ALL, artistsPanel } from "@/lib/rules/artistsPanel";
import type { Artist } from "@/lib/rules/artists";

type AlbumFacts = { artist: string; releaseYear: number; coverUrl: string };

export function ArtistsGrid({ artists, albums }: { artists: Artist[]; albums: AlbumFacts[] }) {
  const [pill, setPill] = useState(ALL);
  const page = artistsPanel(artists, albums, pill);

  return (
    <>
      <div className="mt-3 lg:mt-6 lg:flex lg:items-baseline lg:gap-4">
        <h1 className="font-heading text-[40px] leading-none lg:text-[56px]">Artists</h1>
        <p className="mt-1 text-sm text-navy/70 lg:mt-0">{page.countLine}</p>
      </div>
      <div role="group" aria-label="Genre" className="-mx-4 mt-4 flex gap-2 overflow-x-auto whitespace-nowrap px-4 pb-1 lg:mx-0 lg:mt-5 lg:flex-wrap lg:px-0">
        {page.pills.map((p) => (
          <button
            key={p}
            type="button"
            aria-pressed={p === pill}
            onClick={() => setPill(p)}
            className={`min-h-11 shrink-0 rounded-full border-[1.5px] border-navy px-4 text-sm font-semibold ${p === pill ? "bg-navy text-cream" : ""}`}
          >
            {p}
          </button>
        ))}
      </div>
      <ul aria-label="Artist list" className="mt-6 grid grid-cols-3 gap-x-2 gap-y-5 lg:mt-8 lg:grid-cols-[repeat(auto-fill,minmax(184px,1fr))] lg:gap-x-4 lg:gap-y-7">
        {page.artists.map((a) => (
          <li key={a.slug}>
            <Link href={`/artists/${a.slug}`} className="block rounded-xl py-1 text-center hover:bg-sand/60">
              {a.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={a.image}
                  alt=""
                  width={92}
                  height={92}
                  className="mx-auto mb-2.5 block h-[92px] w-[92px] lg:h-40 lg:w-40 rounded-full border-4 border-cream bg-[#c4a26c] object-cover object-[50%_25%] shadow-[0_0_0_1px_#e2dacb]"
                />
              ) : (
                <span aria-hidden className="mx-auto mb-2.5 block h-[92px] w-[92px] lg:h-40 lg:w-40 rounded-full border-4 border-cream bg-[#c4a26c] shadow-[0_0_0_1px_#e2dacb]" />
              )}
              <span className="block text-[15px] font-semibold leading-tight">{a.name}</span>
              <span className="mt-0.5 block text-[13px] text-navy/70">{a.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
