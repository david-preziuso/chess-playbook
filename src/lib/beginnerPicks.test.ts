import { describe, expect, it } from "vitest";
import { openings } from "../data/openings.ts";
import { beginnerPicks } from "./beginnerPicks.ts";
import { usageOf, usageShare } from "./usage.ts";

describe("beginnerPicks", () => {
  it("picks two beginner openings per side, most played first", () => {
    for (const side of ["white", "black"] as const) {
      const picks = beginnerPicks(openings, side);
      expect(picks).toHaveLength(2);
      for (const opening of picks) {
        expect(opening.difficulty).toBe("beginner");
        expect(opening.side).toBe(side);
      }
      const shares = picks.map((opening) => usageShare(usageOf(opening.id)));
      expect(shares[0]).toBeGreaterThanOrEqual(shares[1] ?? 0);
    }
  });

  it("returns fewer when there aren't enough", () => {
    expect(beginnerPicks(openings.slice(0, 1), "black")).toEqual([]);
  });
});
