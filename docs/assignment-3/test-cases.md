# Test cases · Spindle × OnPlan integration

The 26 cases were defined by Helena and Sofia. The LLM organised them into this file on 14 Dec 2026, using [`api-contract-v1.md`](api-contract-v1.md) and stories 40, 43, 50, 55 and 56. 14 of 26 cases reviewed so far. Correction, 22 Dec 2026: this file previously said that the LLM wrote the draft.

- **Automated:** an existing test seems to cover it (matched by test title; not run for this list). "Stub" means against the fake OnPlan, not the real one.
- **Real:** by hand on the two deployed apps. **With Sofia:** needs OnPlan's side too.
- **Priority:** 1 = must pass before the demo.
- **Review:** accepted / corrected / rejected, filled in by Helena.

## End to end (real servers)

| ID | P | Case | Expected | How | Result | Review |
|---|---|---|---|---|---|---|
| T01 | 1 | Generate a code in OnPlan, paste it in Spindle | "Connected as @[username]" | Real, With Sofia | Pass | Accepted |
| T02 | 1 | Create an event from a listing on sale (OK Computer 2012 Reissue) | Same title, date, Lisbon time and place on OnPlan and on Spindle's version, listing and Events pages | Real | Pass (22 Dec 2026, desktop only; Megalithic Symphony, 2011 US original) | Accepted |
| T03 | 1 | Open the event on OnPlan | "The record" shows the pressing and its copies, with images | With Sofia | Pass | Accepted |
| T04 | 1 | From Spindle, "See more and join on OnPlan" without an account; sign up and join | Back on the same event; joined | Real, With Sofia | Pass | Accepted |
| T05 | 1 | After T04, reload the Spindle pages after 60 s | "going" count is the same on both sides | Real | Pass | Accepted |
| T06 | 1 | Cancel the event in Spindle | Gone from OnPlan and from Spindle's pages | Real | Pass | Accepted |
| T07 | 2 | Disconnect with one upcoming event | Event cancelled on both sides; OnPlan account unlinked | Real | Pass | Accepted |

## Account link

| ID | P | Case | Expected | How | Result | Review |
|---|---|---|---|---|---|---|
| T08 | 2 | Wrong, expired or already used code | "This code is wrong, expired or already used…"; nothing saved | Automated (stub); expired and used: Real | Pass | Accepted |
| T09 | 3 | Spindle account already linked to another OnPlan account | "…already connected to another OnPlan account." | Automated | Pass | |
| T10 | 3 | More than 10 attempts in a minute | "Too many attempts…" | Automated | Pass | |
| T11 | 2 | Unlink on OnPlan's side, then create an event in Spindle | Seller is taken back to "Connect OnPlan"; nothing saved | Automated; Real | Pass (automated, and by hand on the real apps, 23 Dec 2026) | Accepted |

## Creating and cancelling events

| ID | P | Case | Expected | How | Result | Review |
|---|---|---|---|---|---|---|
| T12 | 1 | OnPlan answers 500 on create | Error message; nothing saved; form keeps what was typed | Automated (stub) | Pass | |
| T13 | 2 | OnPlan creates the event but answers after 2 s; the seller sends again | One event on OnPlan, saved in Spindle | Automated (unit) | Pass | |
| T14 | 2 | As T13, but the seller does **not** send again | The message must not claim "Nothing was changed": the event exists on OnPlan | Automated (unit) | Defect found and fixed (message, 22 Dec 2026, `5785c8a`); unit tests pass; not re-run on the deployed apps | |
| T15 | 2 | Disconnect with two events; OnPlan fails on the second | The message must be true; a retry finishes the job | Automated (unit) | Defect found and fixed (message, 22 Dec 2026, `5785c8a`); unit tests pass; not re-run on the deployed apps | |
| T16 | 2 | Event cancelled or deleted on OnPlan itself | Gone from Spindle's buyer pages within 60 s. The seller's Events tab still says published (not in any story) | Real | Pass (by hand; recorded on 23 Dec 2026). The seller's Events tab still says published | Accepted |
| T17 | 3 | Event with a date near midnight, Lisbon time | Same day and time on both sides | Automated (unit) | Pass | |

## OnPlan reads Spindle (`GET /api/v1/versions/{id}`)

| ID | P | Case | Expected | How | Result | Review |
|---|---|---|---|---|---|---|
| T18 | 1 | Right key, known version, on the deployed app | 200 with the contract's fields and types | Automated; Real | Pass (22 Dec 2026) | Accepted |
| T19 | 2 | Version with no copies on sale and an active event | `copies: []`; OnPlan shows the event without errors | Automated; With Sofia | Not run | |
| T20 | 2 | No key / wrong key | 401 / 403, common error format | Automated; Real | Pass | |
| T21 | 3 | Unknown id, id that is not a UUID, method other than GET | 404 / 404 / 405 | Automated; Real (the two 404s) | Pass (two 404s also on the deployed app, 22 Dec 2026) | |
| T22 | 1 | Privacy: read the whole JSON | No buyer data, traffic light or check results | Automated; Real | Pass (22 Dec 2026, deployed app; OK Computer 2012 Reissue, 3 copies) | Accepted |

## Failure and privacy on the other side

| ID | P | Case | Expected | How | Result | Review |
|---|---|---|---|---|---|---|
| T23 | 1 | OnPlan down or slower than 2 s: open the version, listing, recommendation and Events pages | Only the events area shows the error with "Try again"; Buy works | Script: Spindle run locally (production build), fake OnPlan answering after 5 s, then switched off | Pass (23 Dec 2026, phone and desktop). Buy checked up to the log-in window that leads to checkout; no order created. With a slow OnPlan, the desktop listings on the version and recommendation pages appear only after the 2 s limit (2.9 s). A first run in development mode failed the 5 s criterion (5.4 s), so the test was moved to a production build, the same kind of build as the deployed app. The test ran without the 60-second cache that the deployed app uses. | Accepted |
| T24 | 1 | Spindle down: open the event on OnPlan | OnPlan's page works; the record area shows its error state | With Sofia | Not run on the real apps. OnPlan's automated tests pass: the page opens and "The record" shows its error state; they do not check the rest of the page | |
| T25 | 2 | Private or not announced event on OnPlan | Never shows in Spindle; no participant names in any answer | With Sofia | Partly run (by hand; recorded on 23 Dec 2026): a private event does not show in Spindle. Participant names not checked | Accepted |
| T26 | 2 | The API keys | Not in the browser, the logs or Git | Real (browser network tab, Vercel logs, `git log`) | Not run | |
