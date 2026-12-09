import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  DEFAULT_FILTERS,
  filtersAreActive,
  type OpeningFilters,
} from "../lib/filterOpenings.ts";

interface FiltersContextValue {
  filters: OpeningFilters;
  patch: (partial: Partial<OpeningFilters>) => void;
  /** Replace every filter at once. Keeps the same state when nothing changed, so it is safe to call from an effect. */
  replace: (next: OpeningFilters) => void;
  reset: () => void;
  active: boolean;
}

function sameFilters(a: OpeningFilters, b: OpeningFilters): boolean {
  return a.query === b.query && a.side === b.side && a.style === b.style && a.difficulty === b.difficulty;
}

const FiltersContext = createContext<FiltersContextValue | null>(null);

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<OpeningFilters>(DEFAULT_FILTERS);
  const value = useMemo<FiltersContextValue>(
    () => ({
      filters,
      patch: (partial) => setFilters((current) => ({ ...current, ...partial })),
      replace: (next) => setFilters((current) => (sameFilters(current, next) ? current : next)),
      reset: () => setFilters(DEFAULT_FILTERS),
      active: filtersAreActive(filters),
    }),
    [filters],
  );
  return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>;
}

export function useFilters(): FiltersContextValue {
  const value = useContext(FiltersContext);
  if (!value) {
    throw new Error("useFilters must be used within FiltersProvider");
  }
  return value;
}
