import { describe, expect, it } from "vitest";
import { DEFAULT_FILTERS } from "./filterOpenings.ts";
import { hasFilterParams, parseLibraryParams, parseSort, writeLibraryParams } from "./filterParams.ts";

describe("library URL params", () => {
  it("reads defaults from an empty URL", () => {
    expect(parseLibraryParams(new URLSearchParams())).toEqual({ filters: DEFAULT_FILTERS, view: "cards", sort: null });
  });

  it("reads every filter, the view and the sort", () => {
    const state = parseLibraryParams(
      new URLSearchParams("q=sicilian&color=black&style=Aggressive&difficulty=advanced&view=sheet&sort=-popularity"),
    );
    expect(state).toEqual({
      filters: { query: "sicilian", side: "black", style: "aggressive", difficulty: "advanced" },
      view: "sheet",
      sort: { key: "popularity", direction: "desc" },
    });
  });

  it("drops invalid values", () => {
    const state = parseLibraryParams(new URLSearchParams("color=purple&style=&difficulty=expert&view=grid&sort=moves"));
    expect(state).toEqual({ filters: DEFAULT_FILTERS, view: "cards", sort: null });
  });

  it("round-trips and leaves defaults out of the URL", () => {
    const filters = { query: "e4 c5", side: "white", style: "all", difficulty: "beginner" } as const;
    const params = writeLibraryParams(new URLSearchParams("keep=1"), {
      filters,
      view: "sheet",
      sort: { key: "name", direction: "asc" },
    });
    expect(params.toString()).toBe("keep=1&q=e4+c5&color=white&difficulty=beginner&view=sheet&sort=name");
    expect(parseLibraryParams(params).filters).toEqual(filters);
    const cleared = writeLibraryParams(params, { filters: DEFAULT_FILTERS, view: "cards", sort: null });
    expect(cleared.toString()).toBe("keep=1");
  });

  it("knows when the URL sets a filter", () => {
    expect(hasFilterParams(new URLSearchParams("view=sheet"))).toBe(false);
    expect(hasFilterParams(new URLSearchParams("color=white"))).toBe(true);
  });

  it("parses sort keys and directions", () => {
    expect(parseSort("eco")).toEqual({ key: "eco", direction: "asc" });
    expect(parseSort("-difficulty")).toEqual({ key: "difficulty", direction: "desc" });
    expect(parseSort("-")).toBeNull();
  });
});
