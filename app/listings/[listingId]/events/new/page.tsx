import { redirect } from "next/navigation";
import { Header } from "@/components/Header";
import { BackLink } from "@/components/BackLink";
import { SignInRequired } from "@/components/SignInRequired";
import { getListingCheck } from "@/lib/db/listings";
import { getOnplanLink } from "@/lib/db/onplanLinks";
import { currentProfileId } from "@/lib/db/profiles";
import { currentUser } from "@/lib/db/session";
import { eventFormAccess } from "@/lib/rules/newEvent";
import { EventForm } from "./EventForm";
import { NotConnected } from "./NotConnected";

// Story 40 · "Create a listening event", its own page (docs/design/event-form-approved.html, option A).
// Who gets the form is the rule eventFormAccess: signed out → the log-in window (story 29); a listing that is missing,
// sold, removed or someone else's → back to the listing page, with no message (finding #88); not connected to OnPlan →
// the explanation and the link, no form. The pressing shown is the listing's actual version: the event is about it.
export default async function NewEventPage({ params }: { params: Promise<{ listingId: string }> }) {
  const { listingId } = await params;
  const user = await currentUser();
  if (!user) return <SignInRequired path={`/listings/${listingId}/events/new`} />;
  const [l, me, link] = await Promise.all([getListingCheck(listingId), currentProfileId(), getOnplanLink(user.id)]);
  const access = eventFormAccess(l && { sellerId: l.sellerId, status: l.status }, me, true, link !== null);
  if (access === "back_to_listing" || !l) redirect(`/listings/${listingId}`);

  return (
    <main className="px-4 pb-16 page-main page-form">
      <Header />
      <div>
        <BackLink href={`/listings/${listingId}`}>Back to your listing</BackLink>
        <h1 className="mt-4 font-heading text-4xl leading-tight">Create a listening event</h1>
        <p className="mt-1 text-navy/70">
          {l.albumTitle} · {l.actualVersionName}
        </p>
        {access === "form" ? <EventForm listingId={listingId} /> : <NotConnected />}
      </div>
    </main>
  );
}
