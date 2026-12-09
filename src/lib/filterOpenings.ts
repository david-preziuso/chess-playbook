import { CATEGORIES, CATEGORY_FAMILY, FAMILIES } from "../data/categories.ts";
import type { Difficulty, Opening, Side, Style } from "../types.ts";

export interface OpeningFilters {
  query: string;
  side: Side | "all";
  style: Style | "all";
  difficulty: Difficulty | "all";
}

export const DEFAULT_FILTERS: OpeningFilters = {
  query: "",
  side: "all",
  style: "all",
  difficulty: "all",
};

export function filtersAreActive(filters: OpeningFilters): boolean {
  return (
    filters.query.trim() !== "" ||
    filters.side !== "all" ||
    filters.style !== "all" ||
    filters.difficulty !== "all"
  );
}

export function matchesOpening(opening: Opening, filters: OpeningFilters): boolean {
  if (filters.side !== "all" && opening.side !== filters.side) return false;
  if (filters.style !== "all" && opening.style !== filters.style) return false;
  if (filters.difficulty !== "all" && opening.difficulty !== filters.difficulty) return false;
  const query = filters.query.trim().toLowerCase();
  if (!query) return true;
  const haystack = [
    opening.name,
    opening.eco,
    opening.moves.join(" "),
    ...opening.variations.flatMap((variation) => [variation.name, variation.moves.join(" ")]),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
}

export function groupOpenings(list: readonly Opening[]) {
  return CATEGORIES.map((category) => ({
    ...category,
    openings: list.filter((opening) => opening.category === category.id),
  })).filter((group) => group.openings.length > 0);
}

export type OpeningGroups = ReturnType<typeof groupOpenings>;

export function groupFamilies(groups: OpeningGroups) {
  return FAMILIES.map((family) => {
    const inFamily = groups.filter((group) => CATEGORY_FAMILY[group.id] === family.id);
    return {
      ...family,
      groups: inFamily,
      count: inFamily.reduce((total, group) => total + group.openings.length, 0),
    };
  });
}

export type FamilyGroups = ReturnType<typeof groupFamilies>;

export function activeFilterCount(filters: OpeningFilters): number {
  return [filters.side, filters.style, filters.difficulty].filter((value) => value !== "all").length;
}

/** "25 openings", or "6 of 25 openings" while filters hide some. */
export function countLabel(shown: number, total: number): string {
  const noun = total === 1 ? "opening" : "openings";
  return shown === total ? `${total} ${noun}` : `${shown} of ${total} ${noun}`;
}
