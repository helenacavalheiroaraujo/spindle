# Story 56 · Events come from OnPlan

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer, I want to see the events that exist on OnPlan and open one there, so I can join and hear the pressing.**

## Scope
- The version page, listing page, recommendation page and Events page read `GET /events` (with `record=spindle:{version id}` for one pressing). Server side only.
- The local illustrative events are hidden from buyers, not deleted.
- Type: shown when Spindle has a saved event with the same OnPlan id; otherwise the card has no type and appears only under "All".
- "See more and join on OnPlan" opens the event's `url` in a new tab.
- Cover and "See the record" come from Spindle's version.
- "Illustrative data" and "Joining opens once Spindle and OnPlan are connected." leave these areas.
- OnPlan's answers are kept for 60 seconds (API contract), and dropped when an event is created or cancelled in Spindle.
- At most 50 events per request (OnPlan's limit).
- An event that has already started does not show, even if OnPlan still returns it.

## Acceptance criteria
- [ ] Only upcoming events about a known Spindle version show, soonest first
- [ ] Each card shows title, date and time, place, "[n] going" and the link; type when known
- [ ] A filter appears only for a type with upcoming events
- [ ] No events: "Nothing coming up yet"
- [ ] OnPlan slow (over 2 s), refusing or answering `500`: the events area shows the error with "Try again" (Events page: `ErrorScreen`); the rest of the page and Buy keep working
- [ ] An event cancelled on OnPlan no longer shows (within 60 s)
- [ ] The key never reaches the browser or the logs
- [ ] 375 px and 1280 px

## Tests
- Decision table: OnPlan's answer and the saved events → what shows.
- End-to-end against the local fake OnPlan.

## Designs
- No new screens: the approved event cards, rows and empty state, without the type when it is unknown.

## Out of scope
- Changing the seller's Events tab in Your account; a "kind" field in the API.

## Open points
None.
