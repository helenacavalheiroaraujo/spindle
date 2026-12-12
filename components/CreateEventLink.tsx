import Link from "next/link";

// Story 40 · under "Your listing" on the seller's own listing while it is on sale: an outlined
// "Create a listening event" that opens the form's own page. After publishing, the sand box "Event published"
// with "See all your events" (docs/design/event-form-approved.html).
export function CreateEventLink({ listingId, published }: { listingId: string; published: boolean }) {
  return (
    <div className="mt-3 flex flex-col gap-3 lg:col-start-2 lg:items-end">
      <Link
        href={`/listings/${listingId}/events/new`}
        className="flex min-h-12 items-center justify-center rounded-full border border-navy px-6 font-semibold"
      >
        Create a listening event
      </Link>
      {published && (
        <p role="status" className="rounded-2xl border border-line bg-sand p-4 lg:self-stretch">
          <b className="block">Event published</b>
          <Link href="/account/events" className="font-semibold underline underline-offset-4">
            See all your events
          </Link>
        </p>
      )}
    </div>
  );
}
