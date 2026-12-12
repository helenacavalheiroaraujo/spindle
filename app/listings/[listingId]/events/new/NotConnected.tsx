import { OnplanConnectForm } from "@/app/account/OnplanSection";

// Story 40 · not connected to OnPlan: no form. A wide card that shows a preview of the event as it will look on OnPlan,
// with the OnPlan connect card itself (story 43) so the seller connects here (DECISIONS 2026-12-12, two entries;
// docs/design/event-not-connected-preview-approved.html). Connecting reloads this page, which then shows the form.
// The preview is built from the listing; date, place and spots are placeholders filled in the next step.
export type EventPreview = { albumTitle: string; versionName: string; coverUrl: string; sellerName: string };

export function NotConnected({ albumTitle, versionName, coverUrl, sellerName }: EventPreview) {
  return (
    <section
      aria-labelledby="connect-first"
      className="mt-6 grid gap-6 rounded-3xl border border-line bg-sand p-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-12 lg:p-12"
    >
      <div>
        <h2 id="connect-first" className="font-heading text-3xl leading-tight lg:text-5xl">
          Let buyers hear it before they buy
        </h2>
        <p className="mt-3 text-navy/80 lg:text-lg">
          This is how your event will look on OnPlan. Connect your OnPlan account to publish it.
        </p>
        <figure
          aria-label="Event preview"
          className="mt-5 grid grid-cols-[80px_1fr] gap-4 rounded-2xl border-[1.5px] border-dashed border-navy/30 bg-cream p-4 lg:grid-cols-[96px_1fr]"
        >
          <figcaption className="col-span-2 text-xs font-semibold text-navy/70">Preview · illustrative</figcaption>
          <img src={coverUrl} alt="" width={96} height={96} className="aspect-square w-full rounded-lg object-cover" />
          <div className="min-w-0">
            <p className="font-heading text-xl leading-tight lg:text-2xl">Listening event: {albumTitle}</p>
            <p className="mt-1 text-sm text-navy/70">
              {versionName} · hosted by {sellerName}
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Filled in the next step">
              {["Date", "Place", "Spots"].map((f) => (
                <li key={f} className="rounded-full border border-dashed border-navy/30 px-2.5 py-0.5 text-xs text-navy/70">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </figure>
      </div>
      <OnplanConnectForm className="relative rounded-2xl border border-line bg-cream p-5 lg:p-6" />
    </section>
  );
}
