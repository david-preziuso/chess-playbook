import { describe, expect, it } from "vitest";
import { cleanPicks, printSelection } from "./printPicks.ts";

describe("print picks", () => {
  const visible = ["italian-game", "ruy-lopez", "french-defense"];

  it("prints everything visible when nothing is picked", () => {
    const { printed, pickedCount } = printSelection(visible, new Set());
    expect([...printed]).toEqual(visible);
    expect(pickedCount).toBe(0);
  });

  it("prints only the picked openings once any is picked", () => {
    const { printed, pickedCount } = printSelection(visible, new Set(["ruy-lopez"]));
    expect([...printed]).toEqual(["ruy-lopez"]);
    expect(pickedCount).toBe(1);
  });

  it("falls back to everything visible when every pick is filtered out", () => {
    const { printed, pickedCount } = printSelection(visible, new Set(["kings-indian-defense"]));
    expect([...printed]).toEqual(visible);
    expect(pickedCount).toBe(0);
  });

  it("drops unknown ids, duplicates and junk from stored picks", () => {
    const known = ["italian-game", "ruy-lopez"];
    expect(cleanPicks(["ruy-lopez", "nope", 3, "ruy-lopez", "italian-game"], known)).toEqual(known);
    expect(cleanPicks("ruy-lopez", known)).toEqual([]);
    expect(cleanPicks(null, known)).toEqual([]);
  });
});
