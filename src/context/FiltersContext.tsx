import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  DEFAULT_FILTERS,
  filtersAreActive,
  type OpeningFilters,
} from "../lib/filterOpenings.ts";

interface FiltersContextValue {
  filters: OpeningFilters;
  patch: (partial: Partial<OpeningFilters>) => void;
  reset: () => void;
  active: boolean;
}

const FiltersContext = createContext<FiltersContextValue | null>(null);

export function FiltersProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<OpeningFilters>(DEFAULT_FILTERS);
  const value = useMemo<FiltersContextValue>(
    () => ({
      filters,
      patch: (partial) => setFilters((current) => ({ ...current, ...partial })),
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
