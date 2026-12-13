# Assignment 3 · OnPlan × Spindle checklist

Shared checklist agreed with Sofia (7 Dec 2026), translated, with Spindle's status on 13 Dec 2026. Contract: [`api-contract-v1.md`](api-contract-v1.md). Why things are as they are: `DECISIONS.md`.

- **Path:** Integration. OnPlan and Spindle stay separate products; each uses the other through REST APIs, and the flow is visible in the interface.
- **Dates:** presentation and live demo 18 Dec 2026; report by 23 Dec 2026, 23:59 (Moodle).
- **Internal dates (with Sofia):** individual changes by 11 Dec · **APIs by 14 Dec** · integration and tests by 16 Dec · rehearsal 17 Dec.
- **Hosting:** OnPlan at `https://onplan.alwaysdata.net` (decided 11 Dec); Spindle at `https://spindle-three.vercel.app`.

## Agreed flows
- **Flow A (Spindle → OnPlan):** a seller creates a listening event about a pressing in Spindle; it is created in OnPlan through the API, and Spindle's version and listing pages show it (title, date, place, how many are going).
- **Flow B (OnPlan → Spindle):** OnPlan's event page shows the pressing with live Spindle data.
- **Flow C (optional):** shops as organizations people can follow in OnPlan. Spindle side = story 44, only if time is left.

## Agreed rules
- Server-to-server API key (`X-Api-Key`); the seller links the accounts once.
- Only events marked "Announce on Spindle" leave OnPlan, with aggregate data only (no participant names).
- Seeing an event needs no account. To join, the person logs in or signs up on OnPlan and comes straight back to the event.
- Joining without leaving Spindle (linking the buyer's account) is only a next step in the report.

## Common
- [x] Where OnPlan is reachable from the internet (alwaysdata)
- [x] Spindle's stack confirmed with Sofia
- [x] Path and flows sent to the teacher
- [x] One repository each; the same API contract in both (OnPlan's `docs/API.md` is the reference)
- [x] API contract written together: [`api-contract-v1.md`](api-contract-v1.md) is the agreed v1 (confirmed by Sofia, 12 Dec)
- [x] Common error format (in the contract)
- [x] Generate one API key per side and exchange them outside the repository (13 Dec: `ONPLAN_API_KEY` and `ONPLAN_OUTBOUND_API_KEY` both set in Vercel)
- [ ] Demo data: a seller, two or three records, the event to show (only OK Computer 2012 Reissue decided)

## Spindle: changes before the APIs
- [x] Spec updated with the new stories (build phase 5 in `SPEC.md`)
- [x] Decisions recorded (`DECISIONS.md`, 11 Dec)
- [x] "Links to other platforms" removed from out of scope
- [x] `listing_events` table (story 41)
- [x] "Hear it before you buy" on the listing page, with empty and error states (story 41, illustrative events)
- [x] "Hear it before you buy" on the version page (story 48; still example events until story 56)
- [x] Events page (story 45; still example events until story 56)
- [x] Connect OnPlan in the seller's settings: paste the code, show the username, disconnect (story 43)
- [x] Seller creates an event from their own listing; only while it is on sale; list and cancel own events (story 40)
- [x] Stable id and permanent public URL for each version and listing (stories 42, 47, 49)
- [x] Listing status changes when sold (stories 7, 39)
- [x] Format OnPlan reads: built and tested (stories 42, 47)
- [ ] Shops (story 44, optional)
- [ ] Demo data agreed
- [ ] Public deploy working and URL confirmed with Sofia: deployed on 13 Dec (the home page answers); URL still to confirm with Sofia

## APIs and integration (12–16 Dec), Spindle side
- [x] Endpoint `GET /api/v1/versions/{id}`, with the API key and the common error format (story 50, 12 Dec; OnPlan must allow images from spindle-three.vercel.app)
- [x] Connect OnPlan calls `POST /api/v1/account-links` (story 55; unit-tested, **not yet tried against the real OnPlan**)
- [x] Create event calls `POST /api/v1/events` and stores the returned id in `listing_events` (story 55; same: not yet tried for real)
- [x] Version and listing pages read OnPlan's events, with a 2-second timeout, 60-second cache and error state (story 56; tried against a fake OnPlan, cache not tested)
- [x] "See more and join on OnPlan" opens the event's public page on OnPlan (story 56; not yet tried with a real event)
- [x] Events page reads `GET /api/v1/events`, with timeout, cache and error state (story 56)
- [x] Seller cancels or disconnects → `DELETE /api/v1/events/{id}` (a sold copy does not cancel; story 55, not yet tried for real)

## APIs and integration, common
- [ ] API documentation with request and response examples, errors and version
- [ ] First end-to-end test on the real servers: link account, create event, see it on both sides
- [ ] Review the whole flow together in the interface, from the record in Spindle to the calendar in OnPlan

## Tests (the core of the brief)
- [ ] Contract: each endpoint's JSON has the agreed fields and types, on both sides (Spindle's endpoint: unit tests)
- [ ] Data on one side only: version with no copies and an active event; event cancelled in OnPlan still shown in Spindle; seller who disconnected
- [ ] The other system slow or down: pages open without the other's section, within the timeout
- [ ] Authentication: no key (401), wrong key (403), expired or used link code (Spindle side: unit tests; link code only against a simulated OnPlan)
- [ ] Privacy: no private event and no participant name leaves through the API
- [ ] Consistency: `going_count` the same on both sides after someone joins
- [ ] Regression: Spindle's existing tests stay green (13 Dec: 1148 unit tests pass; end-to-end not run since story 55)
- [ ] Ask the LLM for test cases, review them, record what was accepted or corrected
- [ ] Keep the evidence: test output, screenshots, a results log

## Presentation (18 Dec)
- [ ] Live demo script: record in Spindle → create event → appears in OnPlan → someone without an account signs up and joins → calendar → the count goes up in Spindle
- [ ] Show one failure live (e.g. Spindle down and OnPlan still working)
- [ ] Slides on the value of the integration for both products
- [ ] Plan B: recorded video of the demo
- [ ] Rehearsal together on 17 Dec, with times split

## Report (by 23 Dec, 23:59, Moodle)
- [ ] 1. Why this partnership, and why the products are stronger together
- [ ] 2. The APIs: endpoints, formats, authentication, errors, versioning
- [ ] 4. Testing strategy and results
- [ ] 5. Main problems and decisions
- [ ] Links to both apps and the repositories
- [ ] Each one's individual contribution and evidence of good LLM practice
- [ ] Final review and submission by one of the two
