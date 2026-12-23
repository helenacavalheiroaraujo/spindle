# Manual and user tests · Spindle × OnPlan integration

> **Recorded afterwards, on 20 Dec 2026, from Helena's account.** These tests were done between 13 and 18 Dec 2026 and were not written down at the time. The exact day of each test is not known, and no screenshots or notes of them exist. The automated tests are recorded in `test-run-green-unit-2026-12-20.txt` and `test-run-green-e2e-2026-12-20.txt`; the 26-case joint test plan is in `assignment-3/test-cases.md` (a draft of 14 Dec; its results were kept in a separate sheet).

## Manual tests

| # | What was tested | How | Result |
|---|---|---|---|
| 1 | Create an event, join with several users, leave, cancel | Helena on Spindle and Sofia on OnPlan, each on her own computer, at the same time. Both to explore and to prepare the demo | A bug in cancelling an event, fixed on the OnPlan side |
| 2 | Link the two accounts with the code | Same way | Went well |
| 3 | The Events page | Same way | Went well |

### Added on 23 Dec 2026

Manual tests by Helena, from the joint test plan. The note at the top of this file does not apply to them. T11 was repeated on 23 Dec 2026. T16 and T25 were done earlier and recorded on 23 Dec 2026; their exact day is not known.

| # | What was tested | How | Result |
|---|---|---|---|
| 4 | T11: unlink on OnPlan's side, then create an event in Spindle | Helena, by hand on the real apps | Pass |
| 5 | T16: event cancelled or deleted on OnPlan itself | Helena, by hand | Pass. The seller's Events tab still says published |
| 6 | T25: private or not announced event on OnPlan | Helena, by hand | Partly run: a private event does not show in Spindle. Participant names not checked |

### An edge case that was not handled

Joining an event at the exact moment it starts or ends: the join button can be clicked, but there is no answer and no error message. The Spindle screen shows nothing new until the event disappears once the time has passed.

- **Decision:** not handled. This is a proof of concept for a contained environment (the course submission and demo), and the chance of meeting the case is very low, so the risk was accepted.
- **Before real users:** it must be handled. A next version should show that the event has already started or has ended.

## User test

- **Who:** one person from Spindle's target audience, outside the course and outside the partnership.
- **Task:** free exploration and a usability test, to see whether the feature was intuitive.
- **Result:** it was intuitive. The person was unsure whether they would engage, but found the cross-sell between the two products interesting, and said that encouraging sharing and community events is always an asset, whether commercial or not.
- **Limits:** a single person, so this is a signal and not evidence. It is not recorded whether the test led to a change.
