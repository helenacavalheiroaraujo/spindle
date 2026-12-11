# Story 41 · Hear it before you buy

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer, I want to see where I can hear a record before I buy it, so I can check the sound of the pressing myself.**

## Scope
- On the listing page (`/listings/{id}`) (Q1), an area "Hear it before you buy" with the listing's upcoming events, each as the approved event card: type, title, date and time, place, "[n] going", "See more and join on OnPlan".
- "See more and join on OnPlan" is shown off, with the line "Joining opens once Spindle and OnPlan are connected." (Q2).
- The data is local in this phase: a new table `listing_events` (migration 0014) with illustrative events in the seed, labelled "Illustrative data". Creating events is story 40.
- Shown to everyone, signed in or not.

## Use cases
1. **A listing with upcoming events** → one card per event, soonest first
2. **A listing with no upcoming events** → the empty state "Nothing coming up yet"
3. **The events cannot be read** → only this area shows the error with "Try again"; Buy still works

## Acceptance criteria
- [ ] Every published event that has not started yet, with no limit; cancelled and past events never show; soonest first
- [ ] Every card shows type, title, date and time, place and "[n] going"
- [ ] "See more and join on OnPlan" is off, with its line under it
- [ ] Empty state as designed: "Nothing coming up yet" and its line
- [ ] Error: only this area shows the error with "Try again"; the rest of the page and Buy keep working
- [ ] "Illustrative data" label while the data is local
- [ ] 375 px and 1280 px

## Edge cases
- Sold or removed listing: the page is "no longer available" (finding #61), so no events area
- The seller's own listing shows the same area

## Non-functional
- English text only; the filter and order are a pure rule in `lib/rules/` with a Vitest decision table; dates in Lisbon time

## Designs
- Event card and empty state: `docs/design/events-approved.html` (approved 11 Dec 2026)
- Where the area sits on the listing page: right after the Checklist, before the photos on phone and before the price and Buy on desktop (right column) (option B, owner's choice, 11 Dec 2026; drawn in the chat, no file)

## Out of scope
- Creating and cancelling events (story 40); the Events page (story 45); real data from OnPlan (API phase)

## Open points
None.
