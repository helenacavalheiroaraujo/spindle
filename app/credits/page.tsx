import { listArtists } from "@/lib/db/artists";
import { CREDITS_NOTE, photoCredits } from "@/lib/rules/artists";
import { Header } from "@/components/Header";

// Photo credits (story 52): one line per artist, alphabetical. The author links to the photo's page on Wikimedia
// Commons and the licence to the licence (DECISIONS 2026-12-12). Plain text page, no design of its own.
export default async function CreditsPage() {
  const credits = photoCredits(await listArtists());
  const link = "font-semibold underline underline-offset-[3px] hover:text-navy/70";
  return (
    <main className="px-4 pb-16 page-main">
      <Header />
      <h1 className="mt-3 font-heading text-4xl lg:text-5xl">Photo credits</h1>
      <ul className="mt-4 space-y-2">
        {credits.map((c) => (
          <li key={c.artist}>
            {c.artist}: photo by{" "}
            <a href={c.sourceUrl} className={link}>
              {c.author}
            </a>
            ,{" "}
            {c.licenceUrl ? (
              <a href={c.licenceUrl} className={link}>
                {c.licence}
              </a>
            ) : (
              c.licence
            )}
            , via Wikimedia Commons, cropped.
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-navy/70">{CREDITS_NOTE}</p>
    </main>
  );
}
