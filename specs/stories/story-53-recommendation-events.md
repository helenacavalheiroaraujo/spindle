# Story 53 · Hear the recommended pressing

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer, I want to see the events for the recommended pressing on the recommendation page, so I know I can hear it before I choose a copy.**

## Scope
- Recommendation page (`/albums/{id}/recommendation`): the "Hear it before you buy" area (stories 41 and 48) shows the events of the recommended version. Same card, order, "Illustrative data" and error as story 48.
- Place: below the listings.
- A version with no upcoming events: the area is not shown (no empty state on this page).

## Use cases
1. **The recommended version has upcoming events** → the area shows them below the listings, soonest first
2. **The buyer changes priorities and another version is recommended** → the area shows that version's events
3. **The recommended version has no upcoming events** → no area
4. **The events cannot be read** → only this area shows the error; Buy and the listings keep working

## Acceptance criteria
- [ ] The same events, in the same order, as on the version page of the recommended version
- [ ] Changing priorities changes the events with the recommended version
- [ ] No upcoming events: the area is not shown
- [ ] Error only in this area; 375 px and 1280 px

## Designs
- Option B, owner's choice, 12 Dec 2026 (drawn in the chat, no file): the area sits below the listings on desktop. Phone (this page has no listings): after "See verified listings" and "Compare pressings", before "Based on · Change" (owner's choice, 12 Dec 2026). While loading, the area shows its loading mask; with no upcoming events it then disappears (owner's choice, 12 Dec 2026). Option A (one line under the recommendation) and C (a tag on each listing) were not chosen.

## Why this story
- Owner's request, 12 Dec 2026: the events showed only after opening a listing or the version page. Stories 41 and 48 are built, so their files are not changed.
