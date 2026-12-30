# Decision log

One entry per real choice, newest first. Each entry says what else was considered and what would make us revisit it.

## 2026-12-10: Demo data lives in code, and is also seeded into the database

- Options: demo reads from the database only / demo reads from a typed module in `packages/db/src/demo` that the seed script also writes to the database
- Chose: typed module, seeded to the database too
- Why: the demo has to work for every visitor, including on preview deploys with no database. One source of truth means the demo and the seed can't drift apart.
- Revisit if: demo data gets too big to ship in the bundle (likely in Phase 2, with transcripts), or users need to edit demo data

## 2026-12-10: Phase order: ledger first, then insights, linter, experiments

- Options: build in the order of the loop (insights first) / build the core object first (ledger first) / build the most impressive module first (experiment checker)
- Chose: ledger first
- Why: the assumption is the object every other module links to. Insights need something to be evidence for, the linter needs a ledger to check claims against, and experiment verdicts need an assumption to update. Phase 1 alone is also a complete, demoable project if time runs out.
- Revisit if: Phase 1 slips by more than a week, in which case cut calibration charts before starting Phase 2

## 2026-12-10: Single user before teams

- Options: single user / small teams / full workspaces
- Chose: single user
- Why: teams add permissions and sharing work that delays the core loop by about 3 weeks
- Revisit if: 3 or more feedback PMs ask to share a ledger with their team

## 2026-12-10: One TypeScript codebase on free tiers

- Options: Next.js + Supabase (TypeScript everywhere) / Next.js front end + Python FastAPI for stats / Rails or Django monolith
- Chose: Next.js (App Router) + Supabase + Drizzle, deployed on Vercel, as a pnpm monorepo (`apps/web`, `packages/*`)
- Why: UI and API in one codebase, free tiers for hosting, database and login, preview deploys on every pull request, and well-documented tools that are easy to build with AI coding help. The stats module will be a tested TypeScript package that runs in the browser, so no separate service is needed.
- Revisit if: the stats checks in Phase 4 can't match SciPy to 4 decimal places in TypeScript; then move only the stats module to a small FastAPI service
