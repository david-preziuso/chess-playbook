import { useCallback, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useFilters } from "../context/FiltersContext.tsx";
import { DEFAULT_FILTERS, filtersAreActive, type OpeningFilters } from "../lib/filterOpenings.ts";
import { parseLibraryParams, writeLibraryParams, type LibraryView, type SortState } from "../lib/filterParams.ts";

/**
 * The Library's filters, view and sort, kept in the URL so any view can be
 * linked. The URL's filters are mirrored into FiltersContext, so the opening
 * page's sidebar shows the same list (and the header's Library link brings
 * the sidebar's filters back into the URL).
 */
export function useLibraryParams() {
  const [params, setParams] = useSearchParams();
  const { replace } = useFilters();
  const state = useMemo(() => parseLibraryParams(params), [params]);
  const { filters } = state;

  useEffect(() => replace(filters), [filters, replace]);

  const update = useCallback(
    (next: (current: URLSearchParams) => URLSearchParams) => setParams(next, { replace: true }),
    [setParams],
  );
  const patch = useCallback(
    (partial: Partial<OpeningFilters>) =>
      update((current) =>
        writeLibraryParams(current, { filters: { ...parseLibraryParams(current).filters, ...partial } }),
      ),
    [update],
  );
  const reset = useCallback(
    () => update((current) => writeLibraryParams(current, { filters: DEFAULT_FILTERS })),
    [update],
  );
  const setView = useCallback(
    (view: LibraryView) => update((current) => writeLibraryParams(current, { view })),
    [update],
  );
  const setSort = useCallback(
    (sort: SortState | null) => update((current) => writeLibraryParams(current, { sort })),
    [update],
  );

  return { ...state, active: filtersAreActive(filters), patch, reset, setView, setSort };
}

/** A link to the Library with the given filters in its URL. */
export function libraryPath(filters: OpeningFilters): string {
  const search = writeLibraryParams(new URLSearchParams(), { filters }).toString();
  return search ? `/library?${search}` : "/library";
}
