import { describe, expect, it } from "vitest";
import { openings } from "../data/openings.ts";
import { nextSort, sortOpenings } from "./sortOpenings.ts";

describe("sortOpenings", () => {
  it("sorts by popularity, most played first when descending", () => {
    const sorted = sortOpenings(openings, { key: "popularity", direction: "desc" });
    expect(sorted[0]?.id).toBe("english-opening");
    expect(sorted.at(-1)?.id).toBe("kings-gambit");
  });

  it("sorts difficulty by level, not alphabetically, and breaks ties by name", () => {
    const sorted = sortOpenings(openings, { key: "difficulty", direction: "asc" });
    const levels = sorted.map((opening) => opening.difficulty);
    expect(levels.indexOf("intermediate")).toBeGreaterThan(levels.lastIndexOf("beginner"));
    expect(levels.indexOf("advanced")).toBeGreaterThan(levels.lastIndexOf("intermediate"));
    const beginners = sorted.filter((opening) => opening.difficulty === "beginner").map((opening) => opening.name);
    expect(beginners).toEqual([...beginners].sort((a, b) => a.localeCompare(b)));
  });

  it("does not change the list it is given", () => {
    const before = openings.map((opening) => opening.id);
    sortOpenings(openings, { key: "name", direction: "desc" });
    expect(openings.map((opening) => opening.id)).toEqual(before);
  });
});

describe("nextSort", () => {
  it("cycles ascending, descending, then off", () => {
    const first = nextSort(null, "name");
    expect(first).toEqual({ key: "name", direction: "asc" });
    const second = nextSort(first, "name");
    expect(second).toEqual({ key: "name", direction: "desc" });
    expect(nextSort(second, "name")).toBeNull();
  });

  it("starts popularity with the most played", () => {
    expect(nextSort({ key: "name", direction: "asc" }, "popularity")).toEqual({ key: "popularity", direction: "desc" });
  });
});
