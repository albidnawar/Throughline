# Throughline

**Link every product decision to the evidence behind it and the outcome after it.**

Live demo: _coming with the first deploy_ · [PRD](docs/PRD.md) · [Decision log](docs/DECISIONS.md) · [Roadmap](docs/ROADMAP.md)

![A walkthrough: the landing page, the demo workspace for a fictional meal-kit company, its decision story, and the module pages.](docs/images/walkthrough.gif)

## The problem

Product teams decide things based on assumptions that are rarely written down, rarely linked to evidence and almost never checked later. Research findings get lost in slide decks, specs state guesses as facts, and A/B results ship without anyone checking whether they can be trusted.

Throughline is for a PM at a 10 to 200 person startup who runs their own discovery, writes their own specs and has no dedicated researcher or data scientist.

## How it works

Throughline joins four tools around one shared object: the **assumption**. Insights supply its evidence, specs cite it, experiments test it and reviews record whether it held.

![The evidence loop: interviews feed insights, insights are evidence for assumptions, experiments test them and reviews update them; PRD claims must cite an assumption.](docs/images/evidence-loop.png)

| Module | What it does | Phase | Status |
| --- | --- | --- | --- |
| Assumption Ledger | Log decisions and their assumptions, set a check-by date, record whether each held | 1 | Planned |
| Insight Traceability | Turn transcripts into insights where every claim links to the exact quote | 2 | Planned |
| PRD Linter | Flag weak specs and claims with no evidence behind them | 3 | Planned |
| Experiment Checker | Turn A/B results into a plain verdict that updates the assumption | 4 | Planned |

## What it looks like

The demo follows one decision at Saffron Crate, a fictional meal-kit startup: *should we launch a tier of 15-minute recipes?* Each step of the story, from interviews to the final review, becomes explorable as its module ships. No account needed.

<table>
  <tr>
    <td width="50%"><img src="docs/images/landing.png" alt="Landing page: link every product decision to the evidence behind it and the outcome after it."></td>
    <td width="50%"><img src="docs/images/demo-overview.png" alt="Demo workspace: the company, its key numbers and the decision being traced."></td>
  </tr>
  <tr>
    <td><b>Landing page.</b> The pitch, the evidence loop and the build roadmap.</td>
    <td><b>Demo workspace.</b> A fictional company and the decision followed through the loop.</td>
  </tr>
  <tr>
    <td><img src="docs/images/module-placeholder.png" alt="Assumption Ledger page, locked until Phase 1, listing what it will do and the demo steps it unlocks."></td>
    <td align="center"><img src="docs/images/demo-mobile.png" alt="The demo workspace on a phone." width="45%"></td>
  </tr>
  <tr>
    <td><b>Modules.</b> Each one unlocks when its phase ships, and shows which demo steps it will open.</td>
    <td><b>Mobile.</b> The whole app works on a phone.</td>
  </tr>
</table>

## Roadmap

![Six phases over about 14 weeks, each with a gate.](docs/images/roadmap.png)

**Now: Phase 0, Foundation.** A deployed shell app, a written PRD and a repo that shows the process from day one. See [ROADMAP.md](docs/ROADMAP.md) for every gate.

## Run it locally

Requires Node 20.9+ and pnpm 10.

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

With no configuration the app runs in demo mode: the landing page and the demo workspace (`/demo`) work, and the sign-in page explains that login isn't set up.

### Turn on sign-in (Supabase)

1. Create a free project at [supabase.com](https://supabase.com).
2. Copy `apps/web/.env.example` to `apps/web/.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `DATABASE_URL`.
3. In Supabase, go to **Authentication → URL Configuration** and add `http://localhost:3000/auth/confirm` to the redirect URLs (plus your Vercel URLs once deployed).
4. Create the tables and the demo workspace:

   ```bash
   pnpm db:migrate
   pnpm db:seed
   ```

### Checks

```bash
pnpm lint
pnpm typecheck
pnpm test          # unit tests (Vitest)
pnpm test:e2e      # end-to-end tests (Playwright); run `pnpm --filter web exec playwright install chromium` once first
```

CI runs all of these on every pull request.

## Repo layout

```
throughline/
├── docs/                  PRD, decision log, roadmap, metrics
├── apps/web/              Next.js app (App Router, Tailwind, shadcn/ui)
└── packages/
    └── db/                Drizzle schema, migrations, demo seed data
```

`packages/stats` (Phase 4) and `packages/linter` (Phase 3) arrive with their phases.

## Tech stack

Next.js 16 + TypeScript · Tailwind CSS + shadcn/ui · Supabase (Postgres + auth) · Drizzle ORM · Vitest + Playwright · Vercel. The reasoning is in the [decision log](docs/DECISIONS.md).

## License

[MIT](LICENSE)
