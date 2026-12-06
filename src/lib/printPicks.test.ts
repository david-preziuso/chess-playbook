import { describe, expect, it } from "vitest";
import { cleanPicks, printedIds } from "./printPicks.ts";

describe("print picks", () => {
  const visible = ["italian-game", "ruy-lopez", "french-defense"];

  it("prints everything visible when nothing is picked", () => {
    expect([...printedIds(visible, new Set())]).toEqual(visible);
  });

  it("prints only the picked openings once any is picked", () => {
    expect([...printedIds(visible, new Set(["ruy-lopez"]))]).toEqual(["ruy-lopez"]);
  });

  it("falls back to everything visible when every pick is filtered out", () => {
    expect([...printedIds(visible, new Set(["kings-indian-defense"]))]).toEqual(visible);
  });

  it("drops unknown ids, duplicates and junk from stored picks", () => {
    const known = ["italian-game", "ruy-lopez"];
    expect(cleanPicks(["ruy-lopez", "nope", 3, "ruy-lopez", "italian-game"], known)).toEqual(known);
    expect(cleanPicks("ruy-lopez", known)).toEqual([]);
    expect(cleanPicks(null, known)).toEqual([]);
  });
});
