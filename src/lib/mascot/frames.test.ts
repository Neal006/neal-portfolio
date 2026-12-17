import { describe, expect, it } from "vitest";
import { FRAMES, PALETTE, toPaths } from "./frames";

describe("mascot frames", () => {
  it("every frame is a full rectangle using only palette colours", () => {
    for (const rows of Object.values(FRAMES)) {
      expect(rows).toHaveLength(34);
      for (const row of rows) {
        expect(row).toHaveLength(26);
        for (const c of row) expect(c === "." || c in PALETTE).toBe(true);
      }
    }
  });
  it("frames differ from idle", () => {
    for (const name of ["blink", "walkA", "walkB", "wave"] as const) expect(FRAMES[name]).not.toEqual(FRAMES.idle);
  });
  it("merges pixel runs into one path per colour", () => {
    expect(toPaths(["kk.k"])).toEqual([{ fill: PALETTE.k, d: "M0 0h2v1h-2zM3 0h1v1h-1z" }]);
  });
});
