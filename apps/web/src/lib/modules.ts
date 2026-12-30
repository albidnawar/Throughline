/**
 * The four Throughline modules. ACTIVE_PHASE is the phase being built now:
 * earlier phases have shipped, and a module unlocks once its phase is active.
 * Bump it when a phase's gate passes (see docs/ROADMAP.md).
 */
export const ACTIVE_PHASE = 0;

export type ModuleSlug = "ledger" | "insights" | "linter" | "experiments";

export type ModuleInfo = {
  slug: ModuleSlug;
  name: string;
  phase: 1 | 2 | 3 | 4;
  summary: string;
  highlights: string[];
};

export const modules: ModuleInfo[] = [
  {
    slug: "ledger",
    name: "Assumption Ledger",
    phase: 1,
    summary:
      "Log decisions and the assumptions behind them, set a date to check each one, and record whether it held.",
    highlights: [
      "Decisions with their rationale and the options you considered",
      "Assumptions with a type, a confidence from 1 to 5 and a check-by date",
      "A reminder email when an assumption comes due",
      "Your hit rate, and whether your confident calls are right more often",
    ],
  },
  {
    slug: "insights",
    name: "Insight Traceability",
    phase: 2,
    summary:
      "Turn interview transcripts into insights where every claim links to the exact words people said.",
    highlights: [
      "Quotes pulled from transcripts and checked word for word against the source",
      "Draft insights you edit, merge, split or reject before anything is saved",
      "Insight strength: the number of different people behind it",
      "Insights linked to assumptions as evidence",
    ],
  },
  {
    slug: "linter",
    name: "PRD Linter",
    phase: 3,
    summary:
      "Review a spec and flag each problem with where it is, which rule it breaks and a suggested fix.",
    highlights: [
      "Missing sections, vague words and metrics with no target",
      "Assumptions written as facts, and claims with no evidence in the ledger",
      "Fix, dismiss or mark each finding “won’t fix”",
      "A command-line tool and GitHub Action for PRDs in any repo",
    ],
  },
  {
    slug: "experiments",
    name: "Experiment Checker",
    phase: 4,
    summary:
      "Enter A/B test results and get a plain verdict: safe to ship, inconclusive or don’t trust this.",
    highlights: [
      "Sample ratio mismatch, power and confidence intervals",
      "Peeking risk, multiple comparisons and novelty effects",
      "A “what to do next” line for every problem found",
      "The verdict updates the assumption the test was checking",
    ],
  },
];

export function isUnlocked(mod: Pick<ModuleInfo, "phase">, activePhase = ACTIVE_PHASE): boolean {
  return mod.phase <= activePhase;
}

export function getModule(slug: string): ModuleInfo | undefined {
  return modules.find((m) => m.slug === slug);
}
