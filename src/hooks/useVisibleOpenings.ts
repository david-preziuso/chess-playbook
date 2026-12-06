import { useMemo } from "react";
import { useFilters } from "../context/FiltersContext.tsx";
import { openings } from "../data/openings.ts";
import { groupFamilies, groupOpenings, matchesOpening } from "../lib/filterOpenings.ts";

/** The shared library filters, plus the openings they let through, grouped by category and by first-move family. */
export function useVisibleOpenings() {
  const filterState = useFilters();
  const { filters } = filterState;
  const visible = useMemo(() => openings.filter((opening) => matchesOpening(opening, filters)), [filters]);
  const groups = useMemo(() => groupOpenings(visible), [visible]);
  const families = useMemo(() => groupFamilies(visible), [visible]);
  return { ...filterState, visible, groups, families, total: openings.length };
}
