import { redirect } from "next/navigation";
import { Header } from "@/components/Header";
import { BackLink } from "@/components/BackLink";
import { SignInRequired } from "@/components/SignInRequired";
import { getListingCheck } from "@/lib/db/listings";
import { getOnplanLink } from "@/lib/db/onplanLinks";
import { currentProfileId, getProfileName } from "@/lib/db/profiles";
import { currentUser } from "@/lib/db/session";
import { eventFormAccess } from "@/lib/rules/newEvent";
import { EventForm } from "./EventForm";
import { NotConnected } from "./NotConnected";

// Story 40 · "Create a listening event", its own page (docs/design/event-form-approved.html, option A).
// Who gets the form is the rule eventFormAccess: signed out → the log-in window (story 29); a listing that is missing,
// sold, removed or someone else's → back to the listing page, with no message (finding #88); not connected to OnPlan →
// a wide card with a preview of the event and the OnPlan connect card, no form and no "Back to your listing"
// (DECISIONS 2026-12-12). The pressing shown is the listing's actual version: the event is about it.
export default async function NewEventPage({ params }: { params: Promise<{ listingId: string }> }) {
  const { listingId } = await params;
  const user = await currentUser();
  if (!user) return <SignInRequired path={`/listings/${listingId}/events/new`} />;
  const [l, me, link] = await Promise.all([getListingCheck(listingId), currentProfileId(), getOnplanLink(user.id)]);
  const access = eventFormAccess(l && { sellerId: l.sellerId, status: l.status }, me, true, link !== null);
  if (access === "back_to_listing" || !l) redirect(`/listings/${listingId}`);

  const connected = access === "form";
  const preview = {
    albumTitle: l.albumTitle,
    versionName: l.actualVersionName,
    coverUrl: l.albumCoverUrl,
    sellerName: (await getProfileName(user.id)) ?? "you",
  };
  return (
    // Not connected: the full page width for the OnPlan card; the form keeps its narrow column, on the header's left edge.
    <main className={`px-4 pb-16 page-main`}>
      <Header />
      <div className={connected ? "max-w-[28rem]" : ""}>
        {connected && <BackLink href={`/listings/${listingId}`}>Back to your listing</BackLink>}
        <h1 className={`font-heading text-4xl leading-tight ${connected ? "mt-4" : "mt-6"}`}>Create a listening event</h1>
        <p className="mt-1 text-navy/70">
          {l.albumTitle} · {l.actualVersionName}
        </p>
        {connected ? <EventForm listingId={listingId} preview={preview} /> : <NotConnected {...preview} />}
      </div>
    </main>
  );
}
