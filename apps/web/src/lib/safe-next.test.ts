import { describe, expect, it } from "vitest";
import { safeNext } from "./safe-next";

describe("safeNext", () => {
  it("allows paths on this site", () => {
    expect(safeNext("/app/ledger?x=1")).toBe("/app/ledger?x=1");
  });

  it.each([null, undefined, "", "https://evil.example", "//evil.example", "/\\evil.example", "javascript:alert(1)"])(
    "falls back for %s",
    (next) => {
      expect(safeNext(next)).toBe("/app");
    },
  );
});
