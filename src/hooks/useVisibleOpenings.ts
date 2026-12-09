import { useMemo } from "react";
import { useFilters } from "../context/FiltersContext.tsx";
import { openings } from "../data/openings.ts";
import { groupFamilies, groupOpenings, matchesOpening, type OpeningFilters } from "../lib/filterOpenings.ts";

/** The openings a set of filters lets through, grouped by category and by first-move family. */
export function useFilteredOpenings(filters: OpeningFilters) {
  const visible = useMemo(() => openings.filter((opening) => matchesOpening(opening, filters)), [filters]);
  const groups = useMemo(() => groupOpenings(visible), [visible]);
  const families = useMemo(() => groupFamilies(groups), [groups]);
  return { visible, groups, families };
}

/** The shared library filters, plus the openings they let through. */
export function useVisibleOpenings() {
  const filterState = useFilters();
  return { ...filterState, ...useFilteredOpenings(filterState.filters) };
}
