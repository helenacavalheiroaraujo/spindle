<!-- page: https://claude.ai/artifact/W2xGvu3nfNcfcuxAv3hYsn -->
# MVP progress

Updated 2026-12-12 after story 54 (the artists on a page of their own; replaces the panel of story 51) · Deadline 18 Dec 2026 (Assignment 3 presentation and live demo; report 23 Dec) · **6 days left**

## Summary
- **Stories:** 43 of 43 stories in the build order built (17 with gaps), 0 in progress, 0 not started. Story 44 (only if time is left) has no story file, so it is not counted. Stories 53 and 54 are built but not in the build order (owner decides)
- **Tests:** unit 1089/1089 (this run, 53 files) · story 54: `artistsPage.spec.ts` (rewritten from `artistsPanel.spec.ts`) and the updated `menu.spec.ts` written, **not run** (end-to-end only on the owner's request) · stories 51 and 52 (before story 54): `artistsPanel.spec.ts`, `artistPage.spec.ts`, and the updated `menu.spec.ts` and `footer.spec.ts` 35 passed, 0 failed, 15 skipped at both sizes (12 Dec, 59 s) · story 40 area: 31 passed, 0 failed, 1 skipped (12 Dec) · story 53's `recommendationEvents.spec.ts` still not run · last full end-to-end run (12 Dec, before story 43's screen and the menu fix): 487 passed, 0 failed, 35 skipped (21.0 min). The full suite runs again before the push
- **Demo:** the Assignment 2 happy path passes. The seller's half is now in the interface: connect OnPlan (story 43), create a listening event from a listing, see and cancel it in the Events tab (story 40); the buyer sees it on the listing, version and recommendation pages and on `/events` (41, 48, 53, 45). Local only: nothing is sent to OnPlan yet (`POST /events` not built). `GET /api/v1/versions/{id}` now answers 403 to a wrong key (12 Dec, this run), so `ONPLAN_API_KEY` is set in Vercel
- **Next:** story 54 (Artists page, replaces the panel) committed to main, not pushed; its end-to-end tests to run before the push. Then the calls to OnPlan (`POST /events`, with timeout and error state), the demo script and the rehearsal with Sofia (17 Dec)
- **Risk:** 6 days for the calls to OnPlan, contract tests on the real servers, the demo with Sofia, the presentation and a push with a full end-to-end run. Tight but possible. Cut first: story 44 (51 and 52 are built; leave them out of the demo). Never cut the combined flow, the API or the testing evidence. A test listing (OK Computer 2012 Reissue, seller "Ana Reis", made by hand on 12 Dec without its checks) must be removed before the demo: its listing page shows an error
- **Brief:** 0 of 6 criteria done, 5 partly, 1 missing; R1 partly; report items S1–S5 not started as a report

## Against the brief
| Criterion | Status | Evidence / what is missing |
|---|---|---|
| 1 · Rationale and value of the integration | Partly | DECISIONS 2026-12-11 (Spindle and OnPlan stay separate) and `docs/assignment-3/prep-proposal.md`; no "stronger together" text for the report yet |
| 2 · REST APIs and the decisions behind them | Partly | First endpoint built: `GET /api/v1/versions/{id}` (story 50) with `X-Api-Key`, the common error format and `/api/v1`; API contract v1 in `docs/assignment-3/api-contract-v1.md`; story 40 saves events locally, ready for `POST /events`; Spindle's calls to OnPlan not built |
| 3 · Testing strategy and evidence | Partly | Unit 1089/1089 incl. decision tables for stories 40, 51 and 52 and a data test for the artists; story 40 end-to-end 31 passed at both sizes; stories 51 and 52 end-to-end 35 passed at both sizes; real local requests for 200, 401, 403, 404, 405; last full end-to-end run (12 Dec): 487 passed, 0 failed, 35 skipped; no contract tests on the real servers, no tests for OnPlan slow or down |
| 4 · Coherent UX and final demo | Partly | "Hear it before you buy" is on the version page, the listing page (stories 41 and 48, design approved 11 Dec) and the recommendation page (story 53, option B, 12 Dec); the Events page is built (story 45, approved design); connect OnPlan is built (story 43); the seller's events are built (story 40, designs approved 12 Dec); `docs/demo-script.md` is the Assignment 2 script; not rehearsed with Sofia |
| 5 · LLM good practices, individual contribution | Partly | SPEC, `specs/`, CLAUDE.md, ARCHITECTURE, DECISIONS, `docs/AI_USAGE.md`, tests;  who did what (Spindle vs OnPlan) not written down |
| 6 · Originality and final presentation | Missing | No presentation yet |
| R1 · Both systems reachable through REST APIs | Partly | https://spindle-three.vercel.app/events answers 200 and `/api/v1/versions/{id}` answers 403 to a wrong key (12 Dec, this run); stories 53, 40, 51 and 52 pushed (12 Dec); story 54 not pushed; not re-checked in this run; OnPlan's address not in the repo |
| S1 · Links to the apps and repository | Partly | Spindle's address known; OnPlan's address and the repository link to confirm (Q: one or two repositories, ask the teacher) |
| S2 · Partner choice and why stronger together | Missing | No report draft |
| S3 · The APIs created | Partly | `GET /api/v1/versions/{id}` built (story 50) and described in the contract; no report text yet |
| S4 · Testing strategy and results | Partly | Test runs exist; no test plan for the integration |
| S5 · Main problems and decisions | Partly | DECISIONS.md and `prep-proposal.md` hold them; not written for the report |

### Missing for the brief, by impact on the grade
1. The combined flow across both systems: stories 41, 49, 48, 53, 45, 43 and 40 done in Spindle; the event still has to reach OnPlan (`POST /events`).
2. The calls to OnPlan (account links, events) with timeout, cache and error state; the key to Sofia, if not sent yet.
3. Testing evidence: contract tests; OnPlan slow or down; authentication between systems.
4. Demo script for 18 Dec, rehearsed with Sofia; the presentation.
5. Report (23 Dec): S1–S5.

## Build phases
| Phase | Stories | Status |
|---|---|---|
| 1 · Core | Stories 1, 2, 3, 5, 6, 12 | Done with gaps |
| 2 · Purchase | 9, 7, 2 (save to account) | Done with gaps |
| 3 · Seller | Story 8 | Done with gaps |
| 4 · If time allows | 7 step 3, 17, 4, 18, 16, 15, 19, 20, 14, 22, 24, 21, 23, 25, 26, 27, 28, 31, 30, 32, 33, 29, 34 | Done with gaps |
| 5 · Assignment 3 · OnPlan integration (local data first) | 46, 42, 47, 41, 49, 48, 45, 50, 43, 40; 51, 52, 44 only if time is left | Done (10 of 10); 51 and 52 done with gaps (51's panel replaced by story 54); 44 has no story file |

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
| 50 · OnPlan reads a pressing | Built | 4 of 4 | — |
| 43 · Connect my OnPlan account | Built | 5 of 5 | — |
| 40 · An event about my pressing | Built | 9 of 9 | — |
| 51 · Browse the artists (only if time is left; panel replaced by story 54) | Built with gaps | 4 of 5 | — |
| 52 · An artist's albums in one place (only if time is left) | Built with gaps | 2 of 3 | — |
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
| 53 · Hear the recommended pressing | `specs/stories/story-53-recommendation-events.md` | Built (4 of 4; end-to-end test written, not run) | Needs a place in the build order (owner decides) |
| 54 · The artists on a page of their own | `specs/stories/story-54-artists-page.md` | Built with gaps (2 of 3; end-to-end tests written, not run) | Replaces story 51's panel (DECISIONS 2026-12-12); needs a place in the build order (owner decides) |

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
- Story 51: Loading mask and error screen with "Try again" inside the Artists panel
- Story 52: Loading mask and error screen with "Try again" on the artist page and the credits page
- Story 54: Loading mask and error screen with "Try again" on the Artists page
- Bug 29: album details from live MusicBrainz (manual test M25; the automated tests use a local stub)
- Story 34: previews from live iTunes (the automated tests use a local stub)
- Bug 30: real browser or password-manager autofill (the test sets the value without an event; check on the device where it was seen)

## Before the next story can start
- Story 50: `ONPLAN_API_KEY` is set in Vercel (403 to a wrong key, 12 Dec); give the same key to Sofia outside the repo, if not sent yet
- To send to Sofia (the owner sends): OnPlan must allow images from spindle-three.vercel.app (DECISIONS 2026-12-12)
- Remove the hand-made test listing (OK Computer 2012 Reissue, seller "Ana Reis", 12 Dec) before the demo (owner's OK)
- Story 40 open point: `POST /events` has no field for the type (Listening session / Demonstration), to agree with Sofia before the API phase
- Story 43: the code format is a proposal to be confirmed by OnPlan (Sofia)
- Open questions: Q10 (shops), the fields of `POST /events` (type, end time), one or two repositories (Sofia's OK; ask the teacher); contract section 6 items 1–3
- The full end-to-end suite must start its own dev server (stop any preview server on port 3000 first), or the MusicBrainz and iTunes tests fail; only one session at a time runs end-to-end tests (one shared database, port 3000)
