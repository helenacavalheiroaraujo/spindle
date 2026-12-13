// Story 56 · Events come from OnPlan: turns OnPlan's answer to GET /events into the events Spindle shows.
// Only events about a Spindle version that Spindle knows. Which ones are upcoming, their order and how they
// read stay in lib/rules/listingEvents.ts and eventsPage.ts. Covered by tests/unit/onplanEvents.test.ts.
import type { PageEvent } from "./eventsPage";
import type { ListingEventKind } from "./listingEvents";
import { lisbonToIso } from "./newEvent";
import type { OnplanAnswer } from "./onplanAnswer";

const object = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});

function list(a: OnplanAnswer): Record<string, unknown>[] {
  const data = a.status === 200 ? object(a.body).data : null;
  if (!Array.isArray(data)) throw new Error(`OnPlan did not give its events (status ${a.status ?? "none"})`);
  return data.map(object);
}

// The Spindle versions the answer is about, so their covers can be read.
export function onplanVersionIds(a: OnplanAnswer): string[] {
  const ids = list(a).flatMap((e) => {
    const record = object(e.record);
    return record.source === "spindle" && typeof record.ref === "string" ? [record.ref] : [];
  });
  return [...new Set(ids)];
}

// kinds: the type of each event Spindle created, by OnPlan id. covers: the known versions and their covers.
// Throws when OnPlan did not answer properly (the screen shows the error). An event missing what a card needs,
// or with a link that is not a web address, is left out.
export function onplanEvents(
  a: OnplanAnswer,
  kinds: ReadonlyMap<string, ListingEventKind>,
  covers: ReadonlyMap<string, string>,
): PageEvent[] {
  return list(a).flatMap((e) => {
    const record = object(e.record);
    const versionId = record.source === "spindle" && typeof record.ref === "string" ? record.ref : "";
    const coverUrl = covers.get(versionId);
    const startsAt = lisbonToIso(String(e.date), String(e.start_time));
    const { id, title, location, going_count: going, url } = e;
    if (coverUrl === undefined || !startsAt || !Number.isInteger(id) || !Number.isInteger(going)) return [];
    if (typeof title !== "string" || typeof location !== "string" || typeof url !== "string" || !/^https?:\/\//.test(url)) return [];
    return [
      {
        id: String(id),
        kind: kinds.get(String(id)) ?? null,
        title,
        startsAt,
        place: location,
        goingCount: going as number,
        status: "published" as const,
        url,
        versionId,
        coverUrl,
      },
    ];
  });
}
