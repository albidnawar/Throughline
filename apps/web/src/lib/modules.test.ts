import { describe, expect, it } from "vitest";
import { ACTIVE_PHASE, getModule, isUnlocked, modules } from "./modules";
import { phaseStatus, roadmap } from "./roadmap";

describe("modules", () => {
  it("has the four modules, one per build phase 1 to 4", () => {
    expect(modules.map((m) => m.phase).sort()).toEqual([1, 2, 3, 4]);
    expect(new Set(modules.map((m) => m.slug)).size).toBe(modules.length);
  });

  it("keeps every module locked during Phase 0", () => {
    expect(ACTIVE_PHASE).toBe(0);
    expect(modules.filter((m) => isUnlocked(m))).toEqual([]);
  });

  it("unlocks a module once its phase is active", () => {
    const ledger = getModule("ledger")!;
    expect(isUnlocked(ledger, 1)).toBe(true);
    expect(isUnlocked(getModule("experiments")!, 1)).toBe(false);
  });

  it("returns undefined for unknown slugs", () => {
    expect(getModule("nope")).toBeUndefined();
  });
});

describe("roadmap", () => {
  it("lists phases 0 to 5 in order", () => {
    expect(roadmap.map((p) => p.phase)).toEqual([0, 1, 2, 3, 4, 5]);
  });

  it("marks earlier phases shipped, the active one in progress, later ones planned", () => {
    expect([0, 1, 2, 3].map((p) => phaseStatus(p, 2))).toEqual(["shipped", "shipped", "in progress", "planned"]);
  });
});
