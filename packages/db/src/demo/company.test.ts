import { describe, expect, it } from "vitest";
import { demoCompany } from "./company";

describe("demo company", () => {
  it("is clearly marked as fictional", () => {
    expect(demoCompany.description.toLowerCase()).toContain("fictional");
  });

  it("tells the story in date order", () => {
    const dates = demoCompany.story.map((s) => s.date);
    expect([...dates].sort()).toEqual(dates);
  });

  it("covers every object in the evidence loop", () => {
    const kinds = new Set(demoCompany.story.map((s) => s.kind));
    for (const kind of ["source", "insight", "assumption", "decision", "spec", "experiment", "review"]) {
      expect(kinds).toContain(kind);
    }
  });

  it("uses valid ISO dates", () => {
    for (const step of demoCompany.story) {
      expect(new Date(step.date).toISOString().slice(0, 10)).toBe(step.date);
    }
  });
});
