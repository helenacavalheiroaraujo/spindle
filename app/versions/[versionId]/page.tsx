import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getVersionPageData,
  type VersionDetails,
} from "@/lib/db/recommendation";
import {
  formatPriorities,
  parsePriorities,
  PRIORITIES,
  type Priority,
} from "@/lib/rules/priorities";
import {
  fillReason,
  formatPrice,
  type PriceFacts,
} from "@/lib/rules/recommendation";
import { fitOf } from "@/lib/rules/compare";
import { Header } from "@/components/Header";
import { ListingsBeside } from "@/components/ListingsBeside";
import { ListingEvents } from "@/components/ListingEvents";
import { GlossaryText } from "@/app/albums/[albumId]/recommendation/GlossaryText";

const LABEL = Object.fromEntries(
  PRIORITIES.map((p) => [p.id, p.label]),
) as Record<Priority, string>;

const lowestOf = (v: VersionDetails) =>
  v.activePrices.length ? Math.min(...v.activePrices) : null;
const priceFacts = (v: VersionDetails): PriceFacts => ({
  lowestPrice: lowestOf(v),
  typicalMin: v.typicalMin,
  typicalMax: v.typicalMax,
});

// Version page (story 4), opened from a column of "Compare pressings". Design: docs/design/version-page.html.
// The ranking comes from the address: "?priorities=price,sound". Without it (story 49, e.g. a link from an
// OnPlan event) the page opens as it is: no fit tags, no fit block, and a "Tell us what matters" link.
// Design: docs/design/version-page-no-priorities.html.
export default async function VersionPage({
  params,
  searchParams,
}: {
  params: Promise<{ versionId: string }>;
  searchParams: Promise<{ priorities?: string | string[] }>;
}) {
  const { versionId } = await params;
  const { priorities } = await searchParams;
  const data = await getVersionPageData(versionId);
  if (!data) notFound();
  const { album, versions, glossary } = data;
  const version = versions.find((v) => v.id === versionId)!;

  const ranking = parsePriorities(
    Array.isArray(priorities) ? priorities[0] : priorities,
  );
  const hasPriorities = ranking.length > 0;
  const listingsQuery = hasPriorities
    ? `?priorities=${formatPriorities(ranking)}`
    : "";

  const lowest = lowestOf(version);
  const count = version.activePrices.length;
  const firstPressing = [...versions].sort(
    (a, b) => a.releaseYear - b.releaseYear,
  )[0];
  const { matches, misses } = fitOf(ranking, version, versions);
  const reasons = ranking
    .map((p, i) => {
      const sentence = version.reasons[p];
      const text = sentence
        ? fillReason(sentence, {
            own: priceFacts(version),
            firstPressing: priceFacts(firstPressing),
          })
        : null;
      return text ? { key: p, rank: i + 1, text } : null;
    })
    .filter(
      (r): r is { key: Priority; rank: number; text: string } => r !== null,
    );

  return (
    <main className="px-4 pb-16 page-main">
      <Header />
      {/* Desktop (owner's layout, 13 Dec 2026): the record and its events on top, then the track list and the
          listings across the page. Phone: one column, in the order below. */}
      <div className="mt-4 space-y-4 lg:grid lg:grid-cols-[1fr_400px] lg:items-start lg:gap-x-8 lg:gap-y-6 lg:space-y-0">
          <section className="lg:col-start-1 lg:row-start-1 lg:self-stretch rounded-2xl border border-[#d9ccb2] bg-[#ece3d1] p-5">
            <p className="text-sm text-navy/70">{album.title} · {album.artist} · version</p>
            <h1 className="font-heading text-4xl leading-none lg:text-6xl">
              <GlossaryText text={version.name} terms={glossary} />
            </h1>
            <p className="mt-2 text-sm text-navy/70">
              {version.releaseYear} · {version.country} · {version.label} ·{" "}
              {version.format}
              {count > 0 &&
                ` · ${count} ${count === 1 ? "listing" : "listings"}`}
            </p>
            {lowest !== null && (
              <p className="mt-3 text-[22px] font-medium">
                From {formatPrice(lowest)}
              </p>
            )}
            {hasPriorities ? (
              <ul
                aria-label="Fit with your priorities"
                className="mt-3 flex flex-wrap gap-2"
              >
                {matches.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border border-navy/30 bg-white/60 px-3.5 py-1 text-[13px] font-medium"
                  >
                    Matches: {LABEL[p].toLowerCase()}
                  </li>
                ))}
                {misses.map((p) => (
                  <li
                    key={p}
                    className="rounded-full border-[1.5px] border-navy px-3.5 py-1 text-[13px] font-medium"
                  >
                    Not a match: {LABEL[p].toLowerCase()}
                  </li>
                ))}
              </ul>
            ) : (
              // Story 49 · Design option B: the link sits where the fit tags sit with priorities.
              <Link
                href={`/albums/${album.id}/priorities`}
                className="mt-3 inline-flex min-h-11 items-center rounded-full border border-navy/30 bg-white/60 px-3.5 text-[13px] font-semibold underline"
              >
                Tell us what matters →
              </Link>
            )}
          </section>

        <div className="space-y-4 empty:hidden lg:col-span-2 lg:row-start-2">
          {hasPriorities && (
            <section className="rounded-2xl border border-line bg-[#faf7f1] p-4">
              <h2 className="font-heading text-[22px] leading-tight">
                How it fits your priorities
              </h2>
              <ul
                aria-label="How it fits your priorities"
                className="mt-2 list-disc space-y-2 pl-5"
              >
                {reasons.map((r) => (
                  <li key={r.key}>
                    <strong>
                      {r.rank}. {LABEL[r.key]}:
                    </strong>{" "}
                    <GlossaryText text={r.text} terms={glossary} />
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[13px] text-navy/70">
                Based on {version.ratingCount} collector ratings · Illustrative
                data
              </p>
            </section>
          )}

          {/* No track list when the version has no tracks (same rule as the recommendation page). */}
          {version.tracks.length > 0 && (
            <details className="rounded-2xl border border-line bg-[#faf7f1]">
              <summary className="flex min-h-12 cursor-pointer items-center px-4 font-semibold">
                Track list ({version.tracks.length})
              </summary>
              <ol className="px-4 pb-4">
                {version.tracks.map((t) => (
                  <li
                    key={t.position}
                    className="flex items-center gap-3 border-t border-line py-2 text-sm"
                  >
                    <span className="w-8 text-navy/60">{t.position}</span>
                    <span className="flex-1">{t.title}</span>
                    {t.isExtra && (
                      <span className="rounded-full bg-brown px-2 py-0.5 text-xs text-cream">
                        Bonus
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </details>
          )}
        </div>

        {/* Story 48 · Phone: after the track list, before "See verified listings". Desktop: beside the record,
            at the top. The same with and without priorities. */}
        <ListingEvents
          versionId={version.id}
          className="lg:col-start-2 lg:row-start-1"
        />

        {count > 0 && (
          <div className="lg:hidden">
            <Link
              href={`/versions/${version.id}/listings${listingsQuery}`}
              className="flex min-h-14 items-center justify-center rounded-full bg-navy px-6 text-lg font-semibold text-cream"
            >
              See verified listings
            </Link>
            <p className="mt-2 text-center text-xs text-navy/70">
              {count} verified {count === 1 ? "listing" : "listings"} · from{" "}
              {formatPrice(lowest!)}
            </p>
          </div>
        )}

        {/* Desktop: the listings in a row of three, under the track list. */}
        <div className="lg:col-span-2 lg:row-start-3">
          <ListingsBeside
            inRow
            versionId={version.id}
            ranking={ranking}
            typicalRange={{ min: version.typicalMin, max: version.typicalMax }}
          />
        </div>
      </div>
    </main>
  );
}
