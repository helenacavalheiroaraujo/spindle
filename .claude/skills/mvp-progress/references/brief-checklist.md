# Assignment 3 brief — checklist

Paraphrased from the Assignment 3 brief, "The Merger" (ASI, MESG/FEUP): presentation and live demo on 18 Dec 2026; report due 23 Dec 2026, 23:59, on Moodle. Spindle took the **Integration** path with OnPlan (Sofia), so the merger lines of the brief (new data model) do not apply. Each line says what the brief asks and where to look for evidence.

Status per line: **Done** / **Partly** / **Missing** / **Not checked** (say why it could not be checked).

## Assessment criteria (brief, section 6)

| # | Criterion | Where to look |
|---|---|---|
| 1 | Rationale and value created by the integration | DECISIONS.md (Assignment 3 entries); `docs/assignment-3/`; the "why stronger together" text for the report |
| 2 | Clarity and quality of the REST APIs and of the decisions behind them | API contract (endpoints, formats, authentication, errors, versioning) agreed with OnPlan; endpoints under `app/api/v1/`; DECISIONS.md |
| 3 | Testing strategy and evidence that it was carried out | Test runs of this report; contract tests, data on one side only, the other system slow or down, authentication between systems, regressions; tests designed with the LLM and checked by the owner |
| 4 | Coherence of the user experience and of the final demonstration | The combined flow is visible in the interface (not only in the backend or Postman); designs approved; a demo script for 18 Dec, rehearsed with Sofia |
| 5 | LLM good practices in the repository, and individual contribution | SPEC.md, `specs/`, CLAUDE.md, ARCHITECTURE.md, DECISIONS.md, `docs/AI_USAGE.md`, tests, all committed; who did what (Spindle vs OnPlan) is clear |
| 6 | Originality of the solution and quality of the final presentation | Presentation focused on the added value, not on the history of each project; live demo |

## Everything reachable (brief, section 2)

| # | Item | Where to look |
|---|---|---|
| R1 | Both systems talk through REST APIs and are reachable from the internet | Open the Vercel address in the browser; the latest commit is pushed (`git log origin/main..main`); OnPlan's address answers |

## What to submit on Moodle (brief, section 5): one report per pair

| # | Item | Where to look |
|---|---|---|
| S1 | Links to the app(s) and to the repository | Spindle's Vercel address and repository; OnPlan's address |
| S2 | Rationale for choosing the partner, and why the products are stronger together | Report draft |
| S3 | The APIs created: endpoints, formats, authentication, errors, versioning | API contract and its final version in the repo |
| S4 | Testing strategy and its results | Test runs; contract test results; test plan |
| S5 | Main problems met and decisions taken | DECISIONS.md; `docs/assignment-3/prep-proposal.md` |

## Rule to apply when judging risk
The combined flow must be visible to a user in the interface, and the testing strategy is "a central part" of the assignment. When time is short, cut optional stories (story 44, shops) and polish before the combined flow, the API, the testing evidence or the demo.
