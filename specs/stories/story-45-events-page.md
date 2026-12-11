# Story 45 · Vinyl events in one place

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer, I want to see upcoming vinyl events in one place, so I can hear a pressing before I buy it.**

## Scope
- "Events" in the main menu (desktop) and in the phone drawer, right after Artists, where "All genres and formats" was (story 46), opens `/events`. Desktop menu, left to right: Artists, Events, a divider, Log in (the initials when signed in), Sell for free.
- The page: the headline "Hear it before you buy" and its line, the next event, filters by type, then one cell per event.
- Filters: All, Listening sessions, Demonstrations (the two types in `listing_events`). No events without a record.
- Each cell: the record's cover on the left; on the right the type, title, date and time, place, "[n] going", "See the record" and "See more and join on OnPlan".
- "See the record" opens the version page of the event's listing (`/versions/{id}`) (DECISIONS 2026-12-11: events link to a version).
- "See more and join on OnPlan" is shown off; "Joining opens once Spindle and OnPlan are connected." appears once, under the list (DECISIONS 2026-12-11: Events page).
- The data is local: the `listing_events` table from story 41, labelled "Illustrative data". Shown to everyone, signed in or not.

## Use cases
1. **Upcoming events** → the soonest at the top as "Next", the rest as cells, soonest first
2. **A filter is chosen** → only events of that type, on the whole page
3. **No upcoming events** → the empty state "Nothing coming up yet"
4. **The events cannot be read** → the shared `ErrorScreen` with "Try again"

## Acceptance criteria
- [ ] Every published event that has not started yet, with no limit; cancelled and past events never show; soonest first
- [ ] The soonest event shows at the top as "Next" and is not repeated in the list
- [ ] Filters All, Listening sessions, Demonstrations; All is chosen when the page opens
- [ ] A type with no upcoming events has no filter
- [ ] Every cell shows the cover, type, title, date and time, place, "[n] going", "See the record" and the OnPlan link
- [ ] "See the record" opens the version page of the event's listing
- [ ] The OnPlan link is off, with its line shown once under the list
- [ ] Empty state "Nothing coming up yet" and its line, as in `events-approved.html`
- [ ] Error: the shared `ErrorScreen` with "Try again"
- [ ] "Illustrative data" label while the data is local
- [ ] 375 px (one column) and 1280 px (two columns)

## Edge cases
- An event whose listing is sold or removed still shows (DECISIONS 2026-12-11: events link to a version)
- A record with no cover → the plain cover block used elsewhere in Spindle

## Non-functional
- English text only; the filter, order and "Next" are a pure rule in `lib/rules/` with a Vitest decision table (reusing story 41's rule where it fits); dates in Lisbon time

## Designs
- Page: `docs/design/events-page-approved.html` (approved 11 Dec 2026)
- Empty state: `docs/design/events-approved.html`

## Out of scope
- Creating and cancelling events (story 40); events without a record (swap nights, fairs); a limit or "Show more"; real data from OnPlan (API phase)

## Open points
None.
