# Roadmap

Six phases over about 14 weeks at 10 to 12 hours a week. Each phase ships a release and must pass its gate before the next one starts. If time runs short, stop after any gate: Phases 0 to 1 already make a complete, demoable project.

To move to the next phase, tick its gate here and bump `ACTIVE_PHASE` in `apps/web/src/lib/modules.ts`. That unlocks the module in the app and updates the roadmap on the landing page.

| Phase | Name | Weeks | Release | Status |
| --- | --- | --- | --- | --- |
| 0 | Foundation | 1–2 | — | **In progress** |
| 1 | Assumption Ledger | 3–5 | v0.1 | Planned |
| 2 | Insight Traceability | 6–8 | v0.2 | Planned |
| 3 | PRD Linter | 9–10 | v0.3 | Planned |
| 4 | Experiment Checker | 11–12 | v0.4 | Planned |
| 5 | Launch and portfolio packaging | 13–14 | v1.0 | Planned |

## Phase 0: Foundation

Goal: a deployed shell app, a written PRD and a repo that shows the process from day one.

- [x] Repo with README, MIT license and issue templates
- [x] PRD v0 in `docs/PRD.md`
- [x] Decision log with the first entries: stack, single user first, phase order
- [x] Next.js app with Supabase magic-link login and the four modules as locked placeholders
- [x] CI: lint, type checks, unit and end-to-end tests on every pull request
- [x] Seed script with one fictional demo company (Saffron Crate, a meal-kit startup)
- [x] Demo mode: explore the seeded data without signing up
- [ ] Preview deploys on Vercel

Gate:

- [ ] The app deploys automatically on every push to main
- [x] PRD v0 and the first three decision log entries are committed
- [x] Demo mode opens without a login (covered by `apps/web/e2e/demo.spec.ts`)

## Phase 1: Assumption Ledger

Gate:

- [ ] 10 real assumptions logged from your own work or life
- [ ] A reminder email arrives on a due date
- [ ] Hit rate and calibration show the correct numbers for the seeded data

## Phase 2: Insight Traceability

Gate:

- [ ] An automated test confirms 100% of displayed quotes match their source word for word
- [ ] Any demo insight traces to its quotes in one click
- [ ] Assumptions show their linked evidence

## Phase 3: PRD Linter

Gate:

- [ ] The linter runs on Throughline's own PRD in CI
- [ ] "PRD v0 (before lint)" and "PRD v1 (after lint)" are both committed
- [ ] Every rule has at least one passing and one failing test case

## Phase 4: Experiment Checker

Gate:

- [ ] All 8 reference scenarios return the correct verdict
- [ ] Stats functions match SciPy's output to 4 decimal places
- [ ] An experiment verdict updates its linked assumption

## Phase 5: Launch

Gate:

- [ ] The live demo works without a login
- [ ] 5 PMs have tried it, and their feedback is logged as issues
- [ ] The case study is published and linked from the GitHub profile
