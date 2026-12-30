# Throughline PRD v0

_Status: v0, written before the PRD linter exists, on purpose. Phase 3 lints this file and commits the result as v1; this version is then kept as `PRD-v0-before-lint.md` so the diff is visible._

_Last updated: 2026-12-10_

## Problem

Product teams decide things based on assumptions that are rarely written down, rarely linked to evidence and almost never checked later. Research findings get lost in slide decks, specs state guesses as facts, and A/B results ship without anyone checking whether they can be trusted.

The cost is quiet: teams repeat the same mistakes, can't explain why a past decision was made, and never learn whether their instincts are any good.

## Users

**Primary:** a PM at a 10 to 200 person startup who runs their own discovery, writes their own specs and has no dedicated researcher or data scientist.

What they need:

- To show where a claim came from when someone asks "how do we know that?"
- To catch a weak spec or an untrustworthy experiment result before it leads to a bad decision.
- To find out, months later, whether the assumptions behind a decision held.

**Not targeted in v1:** research teams with dedicated tools, data science teams running their own experimentation platform, and teams that need shared workspaces.

## Solution

A web app that joins four tools around one shared object: the **assumption**.

| Module | What it does | Phase |
| --- | --- | --- |
| Assumption Ledger | Log decisions and the assumptions behind them, set a check-by date, record whether each held | 1 |
| Insight Traceability | Turn interview transcripts into insights where every claim links to the exact quote | 2 |
| PRD Linter | Flag weak spec writing and claims with no evidence in the ledger | 3 |
| Experiment Checker | Turn A/B results into a plain verdict, and update the assumption the test was checking | 4 |

Insights supply an assumption's evidence, specs cite it, experiments test it and reviews record whether it held. That loop is what makes Throughline more than four separate tools.

## Goals

1. Show the evidence behind any assumption in one click.
2. Catch weak specs and untrustworthy experiment results before they lead to bad decisions.
3. Close the loop: every assumption gets a review date and a recorded outcome.

## Non-goals for v1

- Team features: shared workspaces, permissions, comments. Single user first.
- Integrations with Jira, Linear, Notion or analytics tools.
- Running experiments or splitting traffic. Throughline checks results; it does not run tests.
- Mobile apps, payments or pricing.

## Success metrics

The north star is the share of assumptions reviewed on time, because that measures whether the loop actually closes.

| Metric | Target | How it is measured |
| --- | --- | --- |
| **North star:** assumptions reviewed on time | 60% reviewed within 7 days of their check date | Review date vs. check date in the database |
| Activation | 40% of new users log 3+ assumptions in their first session | Product analytics event |
| Evidence coverage | 50% of assumptions linked to at least one insight | Database query |
| Linter usefulness | 50% of lint findings fixed rather than dismissed | Finding status |
| Checker accuracy | 8 of 8 reference scenarios give the correct verdict | Automated test suite |
| Portfolio reach, first month after launch | 50 demo visitors, 5 PMs giving feedback, 25 GitHub stars | Analytics, GitHub issues, repo stats |

Latest numbers live in [METRICS.md](METRICS.md).

## Key requirements

- **Demo mode:** anyone can explore a fictional company's data without signing up.
- **No made-up quotes:** every quote shown must match its source transcript word for word.
- **Human approval:** AI-drafted insights are never saved without the user's approval.
- **Trustworthy numbers:** every statistical check is tested against reference scenarios and cross-checked with SciPy.
- **Cost control:** demo mode shows pre-computed AI output; signed-in users can bring their own API key.
- **Personal data:** a warning on transcript upload and a "delete all my data" button.

## Risks

| Risk | Mitigation |
| --- | --- |
| Scope creep stalls the project | Each phase ships on its own; new ideas go to a `later` issue label |
| AI invents quotes or insights | Word-for-word check on every quote; user approves every insight |
| A stats mistake hurts credibility | Reference test suite, SciPy cross-checks, a plain-language explainer page |
| Uploaded transcripts contain personal data | Fictional demo data only, upload warning, delete-all button |
| AI costs grow with visitors | Pre-computed demo output, rate limits, bring your own key |

## Plan

Six phases over about 14 weeks. See [ROADMAP.md](ROADMAP.md).
