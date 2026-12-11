# Story 48 · Hear a pressing, wherever you look at it

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer, I want to see the events for a pressing both on the pressing's page and on each of its listings, so I find them before I choose a copy.**

## Scope
- Events link to a version (DECISIONS 2026-12-11). Migration 0015 adds `version_id` to `listing_events`, filled from each event's listing's actual version; `listing_id` stays as the listing the event was created from.
- Listing page: the "Hear it before you buy" area (story 41) shows the events of the listing's actual version, not of the listing.
- Version page (`/versions/{id}`): the same area, same card, empty state and error.
- Seed: the illustrative events keep their listings, each linked to that listing's actual version: four on Ziggy Stardust 2012 Remaster (`…003`), one on OK Computer 2012 Reissue (`…063`).

## Use cases
1. **A version with an upcoming event** → the card on the version page and on every listing on sale of that version
2. **The listing an event was created from is sold** → the event still shows on the version page and on the other listings
3. **A version with no events** → the empty state on both pages
4. **The events cannot be read** → only this area shows the error; the rest of the page keeps working

## Acceptance criteria
- [ ] The same events, in the same order, on the version page and on each listing of that version
- [ ] Selling or removing a listing never hides its version's events
- [ ] Story 41's rules still hold: published and not started, soonest first, "Illustrative data", 375 px and 1280 px
- [ ] Empty state and error as in story 41, on both pages

## Designs
- Listing page: unchanged (story 41).
- Version page: the area sits just before the listings: in the right column above the listings on desktop; after the track list (closed by default) and before the listings on phone. Same place with and without priorities (story 49) (option B, owner's choice, 11 Dec 2026; drawn in the chat, no file).

## Why this story
- DECISIONS 2026-12-11 (OnPlan contract: events link to a version, not a listing). Story 41 is built, so its file is not changed.
