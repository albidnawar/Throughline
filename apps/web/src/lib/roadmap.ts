import { ACTIVE_PHASE } from "./modules";

export type RoadmapPhase = {
  phase: number;
  name: string;
  weeks: string;
  release: string;
  /** What must be true before the next phase starts. */
  gate: string;
};

export const roadmap: RoadmapPhase[] = [
  { phase: 0, name: "Foundation", weeks: "Weeks 1–2", release: "shell", gate: "App deploys, PRD v0 written" },
  { phase: 1, name: "Assumption Ledger", weeks: "Weeks 3–5", release: "v0.1", gate: "10 real assumptions logged" },
  { phase: 2, name: "Insight Traceability", weeks: "Weeks 6–8", release: "v0.2", gate: "Every quote matches its source" },
  { phase: 3, name: "PRD Linter", weeks: "Weeks 9–10", release: "v0.3", gate: "Lints its own PRD in CI" },
  { phase: 4, name: "Experiment Checker", weeks: "Weeks 11–12", release: "v0.4", gate: "8 of 8 test verdicts right" },
  { phase: 5, name: "Launch", weeks: "Weeks 13–14", release: "v1.0", gate: "Live demo, 5 PMs tried it" },
];

export type PhaseStatus = "shipped" | "in progress" | "planned";

export function phaseStatus(phase: number, activePhase = ACTIVE_PHASE): PhaseStatus {
  if (phase < activePhase) return "shipped";
  return phase === activePhase ? "in progress" : "planned";
}
