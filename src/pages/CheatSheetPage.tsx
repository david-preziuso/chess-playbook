import { useEffect, useMemo, useState } from "react";
import { CheatSheet } from "../components/CheatSheet.tsx";
import { DifficultyLegend } from "../components/DifficultyLegend.tsx";
import { Filters } from "../components/Filters.tsx";
import { familySectionId } from "../data/categories.ts";
import { openings } from "../data/openings.ts";
import { useReducedMotion } from "../hooks/useReducedMotion.ts";
import { cx } from "../lib/cx.ts";
import {
  DEFAULT_FILTERS,
  filtersAreActive,
  groupFamilies,
  matchesOpening,
  type OpeningFilters,
} from "../lib/filterOpenings.ts";

export function CheatSheetPage() {
  const [filters, setFilters] = useState<OpeningFilters>(DEFAULT_FILTERS);
  const reducedMotion = useReducedMotion();
  const active = filtersAreActive(filters);
  const visible = useMemo(() => openings.filter((opening) => matchesOpening(opening, filters)), [filters]);
  const families = useMemo(() => groupFamilies(visible), [visible]);

  useEffect(() => {
    document.title = "Printable sheet · Chess Openings Cheat Sheet";
  }, []);

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 2xl:max-w-[1680px] print:max-w-none print:p-0">
      <div className="no-print flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="font-serif text-2xl text-ink">Cheat sheet</h1>
        <p className="text-sm text-muted">Key position, opening moves, and the two ideas to remember.</p>
      </div>
      <div className="no-print mt-3">
        <Filters
          filters={filters}
          onChange={(partial) => setFilters((current) => ({ ...current, ...partial }))}
          onReset={() => setFilters(DEFAULT_FILTERS)}
          active={active}
          countLabel={`${visible.length} on this sheet`}
        />
      </div>

      <nav
        aria-label="Jump to section"
        className="no-print sticky top-[61px] z-20 -mx-4 mt-3 flex items-center gap-1.5 border-y border-line bg-canvas/90 px-4 py-2 backdrop-blur-md"
      >
        {families.map((family) => (
          <a
            key={family.id}
            href={`#${familySectionId(family.id)}`}
            onClick={(event) => {
              event.preventDefault();
              jump(familySectionId(family.id));
            }}
            aria-disabled={family.count === 0}
            className={cx(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium",
              family.count === 0
                ? "pointer-events-none border-transparent text-muted/50"
                : "border-line text-ink hover:border-brass",
            )}
          >
            {family.title}
            <span className="font-mono text-[11px] text-muted">{family.count}</span>
          </a>
        ))}
        <button
          type="button"
          onClick={() => window.print()}
          className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-brass px-3.5 py-1.5 text-sm font-medium text-on-brass"
        >
          <PrintIcon />
          Print / Save PDF
        </button>
      </nav>

      <DifficultyLegend className="mt-3 print:mt-0" />
      <header className="mb-[2mm] hidden items-baseline justify-between print:flex">
        <p className="font-serif text-[16pt]">Chess Openings Cheat Sheet</p>
        <p className="text-[7pt] text-muted">Boards show each opening's key position. Master-game shares are approximate.</p>
      </header>

      <div className="mt-4 print:mt-[2mm]">
        <CheatSheet families={families} />
      </div>
    </div>
  );
}

function PrintIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true">
      <path
        d="M4.5 6V2.5h7V6M4.5 11.5h-2v-5h11v5h-2M4.5 9.5h7v4h-7z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
