// Story 56 · the events buyers see: read from OnPlan, completed with what only Spindle knows (type, cover).
// Server only.
import { getSavedEventKinds, getVersionCovers } from "@/lib/db/listingEvents";
import { readOnplanEvents } from "@/lib/external/onplan";
import type { PageEvent } from "@/lib/rules/eventsPage";
import { onplanEvents, onplanVersionIds } from "@/lib/rules/onplanEvents";

// versionId: only the events about that pressing.
export async function loadOnplanEvents(versionId?: string): Promise<PageEvent[]> {
  const answer = await readOnplanEvents(versionId);
  const [kinds, covers] = await Promise.all([getSavedEventKinds(), getVersionCovers(onplanVersionIds(answer))]);
  const events = onplanEvents(answer, kinds, covers);
  return versionId ? events.filter((e) => e.versionId === versionId) : events;
}
