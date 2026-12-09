import type { Opening } from "../types.ts";
import { DIFFICULTY_ORDER } from "./difficulty.ts";
import type { SortKey, SortState } from "./filterParams.ts";
import { usageOf, usageShare } from "./usage.ts";

const STYLE_ORDER = ["aggressive", "positional", "solid"];
const SIDE_ORDER = ["white", "black"];

function compareBy(key: SortKey, a: Opening, b: Opening): number {
  switch (key) {
    case "name":
      return a.name.localeCompare(b.name);
    case "eco":
      return a.eco.localeCompare(b.eco);
    case "side":
      return SIDE_ORDER.indexOf(a.side) - SIDE_ORDER.indexOf(b.side);
    case "style":
      return STYLE_ORDER.indexOf(a.style) - STYLE_ORDER.indexOf(b.style);
    case "difficulty":
      return DIFFICULTY_ORDER.indexOf(a.difficulty) - DIFFICULTY_ORDER.indexOf(b.difficulty);
    case "popularity":
      // Ascending means least played first, like any other number.
      return usageShare(usageOf(a.id)) - usageShare(usageOf(b.id));
  }
}

/** A sorted copy. Ties keep the incoming order, then fall back to the name. */
export function sortOpenings(list: readonly Opening[], sort: SortState): Opening[] {
  const sign = sort.direction === "asc" ? 1 : -1;
  return list
    .map((opening, index) => ({ opening, index }))
    .sort((a, b) => sign * compareBy(sort.key, a.opening, b.opening) || a.opening.name.localeCompare(b.opening.name) || a.index - b.index)
    .map((entry) => entry.opening);
}

/** The next sort after clicking a column: ascending, then descending, then back to the default order. */
export function nextSort(current: SortState | null, key: SortKey): SortState | null {
  // Popularity starts with the most played: that is what people look for first.
  const first = key === "popularity" ? "desc" : "asc";
  if (!current || current.key !== key) return { key, direction: first };
  if (current.direction === first) return { key, direction: first === "asc" ? "desc" : "asc" };
  return null;
}
