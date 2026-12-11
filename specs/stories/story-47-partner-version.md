# Story 47 · A pressing others can read

> Part of the Spindle MVP specification. Build order, out of scope, shared rules and traceability: [`SPEC.md`](../SPEC.md).

**As Spindle, I want every pressing to be readable in one fixed format, so OnPlan can show the pressing an event is about and send buyers to it.**

## Scope
- A rule `lib/rules/partnerVersion.ts` turns a version and its copies on sale into the format OnPlan reads:
  `id`, `url`, `artist`, `album`, `cover_url`, `pressing`, `copies`.
- `url`: `https://spindle-three.vercel.app/versions/{id}`.
- `cover_url`: the album cover.
- `pressing`: `{ name, label, year, country, format }`, as separate fields.
- `copies`: the active listings of this version (Shared rules, the same as the version page), each in the story 42 format, in the version page's order (cheapest first, story 5); none → `[]`.
- No traffic light (Q6, Q12 still apply).
- Rule and tests only; the endpoint `GET /api/v1/versions/{id}` comes in the API phase.

## Use cases
1. **A version with copies on sale** → every field, one entry per copy
2. **A version with no copies on sale** → every field, `copies: []`
3. **An unknown version** → "not found"

## Acceptance criteria
- [ ] Every field is present with its type
- [ ] `url` is always the version's permanent address
- [ ] `copies` holds only the active listings of this version, the same as the version page; sold, removed, red and claimed-only listings never appear
- [ ] `copies` are in the version page's order: cheapest first
- [ ] Each copy uses the story 42 rule, and the choice of copies uses the active-listing rule, never a copy of either
- [ ] No traffic light, check results or claimed version anywhere

## Non-functional
- English text only; the rule is a pure function with a Vitest decision table

## Why this story
- DECISIONS 2026-12-11 (OnPlan contract: events link to a version, not a listing). Story 42 is built and keeps its rule, used here for each copy.
