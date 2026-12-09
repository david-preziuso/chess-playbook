import { DEFAULT_FILTERS, type OpeningFilters } from "./filterOpenings.ts";
import type { Difficulty, Side, Style } from "../types.ts";

/**
 * The Library's state in the URL, so any view can be linked:
 * `?q=sicilian&color=black&style=aggressive&difficulty=advanced&view=sheet&sort=-popularity`.
 * Unknown or invalid values are dropped, and defaults are left out of the URL.
 */
export type LibraryView = "cards" | "sheet";

export const SORT_KEYS = ["name", "eco", "side", "style", "difficulty", "popularity"] as const;
export type SortKey = (typeof SORT_KEYS)[number];
export interface SortState {
  key: SortKey;
  direction: "asc" | "desc";
}

export interface LibraryState {
  filters: OpeningFilters;
  view: LibraryView;
  sort: SortState | null;
}

const SIDES: readonly Side[] = ["white", "black"];
const STYLES: readonly Style[] = ["aggressive", "positional", "solid"];
const LEVELS: readonly Difficulty[] = ["beginner", "intermediate", "advanced"];

/** URL parameter names, by filter. */
const PARAM = { query: "q", side: "color", style: "style", difficulty: "difficulty" } as const;
const FILTER_PARAMS: readonly string[] = Object.values(PARAM);

function pick<T extends string>(value: string | null, allowed: readonly T[]): T | "all" {
  const lowered = value?.toLowerCase();
  return allowed.find((option) => option === lowered) ?? "all";
}

export function parseSort(value: string | null): SortState | null {
  if (!value) return null;
  const direction = value.startsWith("-") ? "desc" : "asc";
  const key = SORT_KEYS.find((candidate) => candidate === value.replace(/^-/, ""));
  return key ? { key, direction } : null;
}

export function formatSort(sort: SortState | null): string | null {
  return sort ? `${sort.direction === "desc" ? "-" : ""}${sort.key}` : null;
}

export function parseLibraryParams(params: URLSearchParams): LibraryState {
  return {
    filters: {
      query: params.get(PARAM.query) ?? "",
      side: pick(params.get(PARAM.side), SIDES),
      style: pick(params.get(PARAM.style), STYLES),
      difficulty: pick(params.get(PARAM.difficulty), LEVELS),
    },
    view: params.get("view") === "sheet" ? "sheet" : "cards",
    sort: parseSort(params.get("sort")),
  };
}

/** True when the URL sets any filter, valid or not. */
export function hasFilterParams(params: URLSearchParams): boolean {
  return FILTER_PARAMS.some((name) => params.has(name));
}

/** A copy of `current` with the given parts of the Library state written in. Other parameters are kept. */
export function writeLibraryParams(current: URLSearchParams, update: Partial<LibraryState>): URLSearchParams {
  const next = new URLSearchParams(current);
  const set = (name: string, value: string | null) => {
    if (value === null || value === "" || value === "all") next.delete(name);
    else next.set(name, value);
  };
  if (update.filters) {
    const filters = { ...DEFAULT_FILTERS, ...update.filters };
    set(PARAM.query, filters.query.trim() === "" ? null : filters.query);
    set(PARAM.side, filters.side);
    set(PARAM.style, filters.style);
    set(PARAM.difficulty, filters.difficulty);
  }
  if (update.view) set("view", update.view === "sheet" ? "sheet" : null);
  if (update.sort !== undefined) set("sort", formatSort(update.sort));
  return next;
}
