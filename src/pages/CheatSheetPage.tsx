import { useEffect, useMemo, useState } from "react";
import { CheatSheet } from "../components/CheatSheet.tsx";
import { Filters } from "../components/Filters.tsx";
import { openings } from "../data/openings.ts";
import {
  DEFAULT_FILTERS,
  filtersAreActive,
  matchesOpening,
  type OpeningFilters,
} from "../lib/filterOpenings.ts";

export function CheatSheetPage() {
  const [filters, setFilters] = useState<OpeningFilters>(DEFAULT_FILTERS);
  const active = filtersAreActive(filters);
  const visible = useMemo(
    () => openings.filter((opening) => matchesOpening(opening, filters)),
    [filters],
  );

  useEffect(() => {
    document.title = "Printable sheet · Chess Openings Cheat Sheet";
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="no-print mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brass">Printable</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-ink">Cheat sheet</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Every opening on one page set: the final position, the moves, and the two ideas worth
            remembering. Filter if you want a smaller stack, then print.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="h-fit rounded-full bg-brass px-4 py-2 text-sm font-medium text-on-brass"
        >
          Print
        </button>
      </div>
      <div className="no-print mb-8 rounded-2xl border border-line bg-panel p-4">
        <Filters
          filters={filters}
          onChange={(partial) => setFilters((current) => ({ ...current, ...partial }))}
          onReset={() => setFilters(DEFAULT_FILTERS)}
          active={active}
          countLabel={`${visible.length} on this sheet`}
        />
      </div>
      <CheatSheet openings={visible} />
    </div>
  );
}
