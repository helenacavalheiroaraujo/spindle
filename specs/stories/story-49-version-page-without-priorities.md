# Story 49 · A pressing's page, even before I say what matters

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As a buyer coming from a link (an OnPlan event), I want the pressing's page to open as it is, so I see the pressing I was promised and not a question first.**

## Scope
- `/versions/{id}` without `?priorities=` opens the version page; it no longer sends the buyer to the priorities screen (story 4 behaviour).
- Without priorities: version details, price ("From €…"), number of listings, track list and verified listings, as with priorities.
- Without priorities, no "Matches" tags and no "How it fits your priorities" block; in their place a link "Tell us what matters" opens the priorities screen of that album.
- With priorities in the address: unchanged (story 4).
- This replaces the redirect of story 4; that story file is not changed.

## Use cases
1. **Open `/versions/{id}` with no priorities** → the version page, without the fit block, with "Tell us what matters"
2. **Open it with priorities** → the version page as today
3. **Unknown version** → not found, as today

## Acceptance criteria
- [ ] No redirect without priorities; the page shows the same version, price, listings and track list as with priorities
- [ ] Without priorities: no "Matches" tag and no fit block; "Tell us what matters" opens that album's priorities screen
- [ ] With priorities: nothing changes (story 4 tests still pass)
- [ ] 375 px and 1280 px

## Non-functional
- English text only

## Designs
- The version page without priorities: **to be drawn and approved before this story starts.**

## Out of scope
- Events on the version page (story 48)

## Open points
- Q-a: a signed-in buyer with saved priorities (stories 2, 23): use them, or show the page without priorities?
- Q-b: "Back to compare" without priorities: hide it, or go to the album's priorities screen?
