import Link from "next/link";
import { getMyEvents } from "@/lib/db/listingEvents";
import { currentProfileId } from "@/lib/db/profiles";
import { myEventRows } from "@/lib/rules/accountEvents";
import { MyEvents } from "./MyEvents";

// Your account, Events tab (story 40, docs/design/account-events-approved.html, option A: one list).
// Every event of mine; order, status word and Cancel are the rule in lib/rules/accountEvents.ts.
export default async function EventsTab() {
  const me = await currentProfileId();
  const rows = me ? myEventRows(await getMyEvents(me), new Date()) : [];

  if (rows.length === 0) {
    return (
      <div className="mt-4">
        <div className="rounded-2xl border border-line bg-white/60 p-5">
          <p className="font-semibold">No events yet</p>
          <p className="mt-1 text-navy/70">Open one of your listings to create a listening event.</p>
        </div>
        <Link href="/account/for-sale" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-navy px-6 font-semibold text-cream">
          See your listings
        </Link>
      </div>
    );
  }
  return <MyEvents rows={rows} />;
}
