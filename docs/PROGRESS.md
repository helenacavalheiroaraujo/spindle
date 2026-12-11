<!-- page: https://claude.ai/artifact/W2xGvu3nfNcfcuxAv3hYsn -->
# MVP progress

Updated 2026-12-11 after story 45 · Deadline 18 Dec 2026 (Assignment 3 presentation and live demo; report 23 Dec) · **7 days left**

## Summary
- **Stories:** 38 of 41 stories in the build order built (15 with gaps), 0 in progress, 3 not started (phase 5: 43, 40, and 44 only if time is left)
- **Tests:** unit 925/925 (this run) · end-to-end, story 45's area (phone and desktop, this session): `events.spec.ts`, `menu.spec.ts`, `accountMenu`, `navyHeader`, `footer`, `search` 73 passed, 17 skipped; story 48's area earlier this session: `versionEvents.spec.ts` 24/24 over 3 repeats, listing and version pages 71 passed, 1 skipped · last full end-to-end run (11 Dec, after story 49, before story 48): 468 passed, **1 failed**, 35 skipped. The failure is story 49's own test (`versionNoPriorities.spec.ts`, desktop): it reads the page's texts before they load, so it is flaky (failed 2 of 3 alone, then passed in story 48's area run). Not fixed (owner's choice, 11 Dec); the push waits for a green full run
- **Demo:** the Assignment 2 happy path passes. The buyer's half of the combined flow is in the interface: "Hear it before you buy" on the version page and on every listing of that version (stories 41 and 48), and every upcoming event on the Events page, opened from "Events" in the menu (story 45), with illustrative events; joining is off until OnPlan is connected. The demo runs signed out until "Buy" (DECISIONS 2026-12-11)
- **Next:** stories 43 (connect OnPlan) and 40 (events about a record): no story files and no approved designs yet, so they cannot start. Meanwhile: the REST endpoints (`GET /api/v1/versions/{id}` first), and story 49's flaky test, so a full run is green and the unpushed commits can go out
- **Risk:** 7 days for 2 stories (43, 40) that still need story files and designs, the endpoints (authentication, errors and versioning agreed in `docs/assignment-3/api-contract-v1.md`), the calls to OnPlan, contract tests, the demo with Sofia and the presentation. It is tight. Cut first: story 44 (shops). Never cut the combined flow, the API or the testing evidence
- **Brief:** 0 of 6 criteria done, 5 partly, 1 missing; R1 partly; report items S1–S5 not started as a report

## Against the brief
| Criterion | Status | Evidence / what is missing |
|---|---|---|
| 1 · Rationale and value of the integration | Partly | DECISIONS 2026-12-11 (Spindle and OnPlan stay separate) and `docs/assignment-3/prep-proposal.md`; no "stronger together" text for the report yet |
| 2 · REST APIs and the decisions behind them | Partly | The listing and pressing formats OnPlan reads are fixed and tested (story 42, `lib/rules/partnerListing.ts`; story 47, `lib/rules/partnerVersion.ts`); no endpoint yet (`app/api/` does not exist); API contract v1 saved in `docs/assignment-3/api-contract-v1.md` (authentication `X-Api-Key`, common error format, `/api/v1`); Sofia's updated version not received yet |
| 3 · Testing strategy and evidence | Partly | Unit 925/925 incl. 16 for story 41, 16 for story 42, 19 for story 47 and 18 for story 45; story 48 end-to-end 24/24 over 3 repeats at both sizes; story 45 end-to-end at both sizes; tests by level decided (DECISIONS 2026-12-11); last full end-to-end run (11 Dec, after story 49): 468 passed, 1 flaky failure (story 49's test); no contract tests, no tests for OnPlan slow or down |
| 4 · Coherent UX and final demo | Partly | "Hear it before you buy" is on the version page and the listing page (stories 41 and 48, design approved 11 Dec); the Events page is built (story 45, approved design); no design for connect OnPlan (43) or the seller's events (40); `docs/demo-script.md` is the Assignment 2 script; not rehearsed with Sofia |
| 5 · LLM good practices, individual contribution | Partly | SPEC, `specs/`, CLAUDE.md, ARCHITECTURE, DECISIONS, `docs/AI_USAGE.md`, tests;  who did what (Spindle vs OnPlan) not written down |
| 6 · Originality and final presentation | Missing | No presentation yet |
| R1 · Both systems reachable through REST APIs | Partly | https://spindle-three.vercel.app opens (11 Dec, this run; the menu has no "All genres and formats", so story 46 is online); commits not pushed (stories 47, 48, 45, 49, the demo decision and AI usage); no API endpoint online; OnPlan's address not in the repo |
| S1 · Links to the apps and repository | Partly | Spindle's address known; OnPlan's address and the repository link to confirm (Q: one or two repositories, ask the teacher) |
| S2 · Partner choice and why stronger together | Missing | No report draft |
| S3 · The APIs created | Missing | Only the listing and pressing formats (stories 42, 47); no endpoints |
| S4 · Testing strategy and results | Partly | Test runs exist; no test plan for the integration |
| S5 · Main problems and decisions | Partly | DECISIONS.md and `prep-proposal.md` hold them; not written for the report |

### Missing for the brief, by impact on the grade
1. The combined flow visible in the interface: stories 41, 49, 48 and 45 done; stories 43, 40 left; 43 and 40 need approved designs.
2. The REST endpoints (`GET /api/v1/versions/{id}` first; its format is built, story 47) with authentication, errors and versioning, and the calls to OnPlan; the API contract saved in the repo.
3. Testing evidence: contract tests; OnPlan slow or down; authentication between systems.
4. Demo script for 18 Dec, rehearsed with Sofia; the presentation.
5. Report (23 Dec): S1–S5.
6. Push stories 47, 48, 45 and 49 after a green full end-to-end run (story 49's flaky test fixed first).

## Build phases
| Phase | Stories | Status |
|---|---|---|
| 1 · Core | Stories 1, 2, 3, 5, 6, 12 | Done with gaps |
| 2 · Purchase | 9, 7, 2 (save to account) | Done with gaps |
| 3 · Seller | Story 8 | Done with gaps |
| 4 · If time allows | 7 step 3, 17, 4, 18, 16, 15, 19, 20, 14, 22, 24, 21, 23, 25, 26, 27, 28, 31, 30, 32, 33, 29, 34 | Done with gaps |
| 5 · Assignment 3 · OnPlan integration (local data first) | 46, 42, 47, 41, 49, 48, 45, 43, 40; 44 only if time is left | In progress (7 of 10) |

## Stories
| Story | Status | Requirements with automated test | Open findings |
|---|---|---|---|
| 1 · Search for an album | Built | 6 of 6 | — |
| 2 · Say what matters to me | Built with gaps | 6 of 7 | — |
| 3 · Get one recommendation | Built with gaps | 8 of 9 | — |
| 4 · Compare versions (phase 4) | Built with gaps | 6 of 7 | — |
| 5 · See verified listings | Built with gaps | 10 of 11 | — |
| 6 · Fair price | Built | 4 of 4 | — |
| 7 · Buy with protection | Built with gaps | 10 of 12 | — |
| 8 · Sell a record for free (phase 3) | Built with gaps | 13 of 14 | — |
| 9 · Sign up, log in (reviews in phase 4) | Built | 4 of 4 | — |
| 12 · Home page | Built with gaps | 4 of 5 | — |
| 14 · Desktop footer | Built | 2 of 2 | — |
| 15 · Menu | Built | 3 of 3 | — |
| 16 · Search suggestions | Built with gaps | 4 of 5 | — |
| 17 · Search results page | Built with gaps | 3 of 4 | — |
| 18 · Rate the seller | Built | 4 of 4 | — |
| 19 · Menu with chevrons | Built | 4 of 4 | — |
| 20 · Cart | Built | 7 of 7 | — |
| 21 · Album details without listings | Built with gaps | 3 of 4 | — |
| 22 · Navy header (desktop) | Built | 2 of 2 | — |
| 23 · Buying priorities on the account page | Built | 4 of 4 | — |
| 24 · More genres and a crate row | Built | 6 of 6 | — |
| 25 · Recommendation page polish | Built | 6 of 6 | UX #38, #39, #40, #42, #43 |
| 26 · Change buying priorities | Built with gaps | 5 of 6 | — |
| 27 · Log in without leaving the page | Built with gaps | 5 of 6 | — |
| 28 · One album page for every album | Built with gaps | 4 of 5 | — |
| 29 · A larger log-in window, used for every log-in | Built | 6 of 6 | — |
| 30 · Next steps after "Order placed" | Built with gaps | 4 of 5 | — |
| 31 · Your account in tabs | Built with gaps | 4 of 5 | — |
| 32 · Account button and menu | Built | 4 of 4 | — |
| 33 · "Pressing check" on every listing | Built | 4 of 4 | — |
| 34 · Listen to the album | Built | 3 of 3 | — |
| 46 · No "All genres and formats" in the menu | Built | 2 of 2 | — |
| 42 · A listing others can read | Built | 5 of 5 | — |
| 47 · A pressing others can read | Built | 5 of 5 | — |
| 41 · Hear it before you buy | Built | 3 of 3 | — |
| 49 · A pressing's page, even before I say what matters | Built | 4 of 4 | — |
| 48 · Hear a pressing, wherever you look at it | Built | 4 of 4 | — |
| 45 · Vinyl events in one place | Built | 6 of 6 | — |
| 43 · Connect OnPlan | Not started | No story file yet | — |
| 40 · Events about a record | Not started | No story file yet | — |
| 44 · Shops (only if time is left) | Not started | No story file yet | — |

The spec-review register has 0 open findings.

## Outside the MVP
Not counted in the figures above.

### Specified, not in the build order
| Story | Spec file | Status | Note |
|---|---|---|---|
| 35 · A sold record stays in the cart | `specs/stories/story-35-sold-record-stays-in-cart.md` | Built (4 of 4) | Needs a place in the build order (owner decides) |
| 36 · Arrows on the genre row (desktop) | `specs/stories/story-36-genre-row-arrows.md` | Built (3 of 3) | Needs a place in the build order (owner decides) |
| 37 · The header stays on screen while scrolling (desktop) | `specs/stories/story-37-fixed-header.md` | Built (3 of 3) | Needs a place in the build order (owner decides) |
| 38 · No search bar on the purchase and account pages | `specs/stories/story-38-no-search-on-purchase-pages.md` | Built (2 of 2) | Needs a place in the build order (owner decides) |
| 39 · Cancel an order while it is "Paid" | `specs/stories/story-39-cancel-order.md` | Built (5 of 5) | Needs a place in the build order (owner decides) |

### Not in this MVP
| Story | Spec file | What the repo says |
|---|---|---|
| 10 · No title in the repo | None | Will not be built (DECISIONS 2026-12-11, story 46); story-1-search.md: Filters (story 10); story-12-home.md: "All genres and formats" (needs filters, story 10); story-24-genres-crate-row.md: "All genres and formats" (story 10); story-5-listings.md: Messaging the seller ("Ask the seller", story 10) |
| 11 · No title in the repo | None | story-3-recommendation.md: 30-second previews (story 11); story-9-accounts.md: Separate professional accounts / paid plans for shops (after the MVP; "Spindle Pro", story 11) |
| 13 · No title in the repo | None | "Because you like…" with a wishlist (story 12) |

## Gaps (not tested automatically)
- Story 2: Loading mask and error screen with "Try again" (Shared rules)
- Story 3: Loading mask and error screen with "Try again" (Shared rules)
- Story 4: Loading mask and error screen with "Try again" (Shared rules)
- Story 5: Loading mask and error screen with "Try again" on the listings and listing check screens (Shared rules)
- Story 7: Loading mask and error screen on the checkout and the confirmation (Shared rules)
- Story 7: Your account: loading mask and error screen
- Story 8: Loading mask and error screen with "Try again"; the sell form keeps what was typed (Shared rules)
- Story 12: Loading mask and error screen with "Try again" (home sections, genre screen)
- Story 16: Loading mask "Searching…" and an error screen with "Try again" that keeps the typed text (Shared rules)
- Story 17: Loading mask and error screen with "Try again" (Shared rules)
- Story 21: "The details of this album are not available right now." when no source answers
- Story 26: Checked at 375 px and 1280 px; loading mask "Saving…" and error screen with "Try again"
- Story 27: Loading mask and error screen with "Try again"; typing kept
- Story 28: Loading mask and error screen with "Try again" (Shared rules)
- Story 30: Loading mask and error screen with "Try again"; 375 px and 1280 px
- Story 31: Loading mask and error screen with "Try again" per tab
- Bug 29: album details from live MusicBrainz (manual test M25; the automated tests use a local stub)
- Story 34: previews from live iTunes (the automated tests use a local stub)
- Bug 30: real browser or password-manager autofill (the test sets the value without an event; check on the device where it was seen)

## Before the next story can start
- End-to-end: story 49's test (`versionNoPriorities.spec.ts`, desktop) is flaky: it reads texts before the page loads (failed 2 of 3 alone). Not fixed yet (owner's choice, 11 Dec); a green full run is needed before the push. The fixed-header test (bug 38) passed in the last full run
- Before parallel agents and the API phase: decide authentication between the systems and the API errors
- Stories 43 and 40: no story files and no approved designs yet (drafts in `docs/assignment-3/prep-proposal.md`)
- Open questions: Q10 (shops), the fields of `POST /events` (type, end time), a 60-second cache, one or two repositories (Sofia's OK; ask the teacher)
- To send to Sofia (the owner sends): drop `verification`; `seller.name` is the shop name or "Private seller"; pressing and condition formats; ids are uuid; a sold record cancels its events; the connection-code format; a new date for phase 1 (was 11 Dec)
- The full end-to-end suite must start its own dev server (stop any preview server on port 3000 first), or the MusicBrainz and iTunes tests fail; only one session at a time runs end-to-end tests (one shared database, port 3000)
