import type { ReactNode } from "react";
import { cx } from "../lib/cx.ts";
import type { OpeningFilters } from "../lib/filterOpenings.ts";
import type { Difficulty, Side, Style } from "../types.ts";
import { FilterChip, type ChipOption } from "./ui/FilterChip.tsx";
import { SearchInput } from "./ui/SearchInput.tsx";
import { SideDot } from "./ui/SideDot.tsx";

interface FiltersProps {
  filters: OpeningFilters;
  onChange: (partial: Partial<OpeningFilters>) => void;
  onReset: () => void;
  active: boolean;
  /** "25 openings", or "6 of 25 openings". */
  countLabel: string;
  /** Controls at the right end of the count row, such as the view toggle. */
  trailing?: ReactNode;
  /** A link after the count, e.g. back to the last opening. */
  countExtra?: ReactNode;
  /** "bar": the Library toolbar. "panel": stacked, for the opening page's sidebar. */
  layout?: "bar" | "panel";
}

const SIDE_OPTIONS: ChipOption<Side>[] = (["white", "black"] as const).map((side) => ({
  value: side,
  text: side === "white" ? "White" : "Black",
  label: (
    <>
      <SideDot side={side} />
      {side === "white" ? "White" : "Black"}
    </>
  ),
}));
const STYLE_OPTIONS: ChipOption<Style>[] = [
  { value: "aggressive", text: "Aggressive" },
  { value: "positional", text: "Positional" },
  { value: "solid", text: "Solid" },
];
const LEVEL_OPTIONS: ChipOption<Difficulty>[] = [
  { value: "beginner", text: "Beginner" },
  { value: "intermediate", text: "Intermediate" },
  { value: "advanced", text: "Advanced" },
];

export function Filters({
  filters,
  onChange,
  onReset,
  active,
  countLabel,
  trailing,
  countExtra,
  layout = "bar",
}: FiltersProps) {
  const panel = layout === "panel";
  const chips = (
    <>
      <FilterChip label="Color" anyText="Any color" value={filters.side} options={SIDE_OPTIONS} onChange={(side) => onChange({ side })} />
      <FilterChip label="Style" anyText="Any style" value={filters.style} options={STYLE_OPTIONS} onChange={(style) => onChange({ style })} />
      <FilterChip
        label="Difficulty"
        anyText="Any difficulty"
        value={filters.difficulty}
        options={LEVEL_OPTIONS}
        onChange={(difficulty) => onChange({ difficulty })}
      />
    </>
  );
  const clear = active ? (
    <button
      type="button"
      onClick={onReset}
      className="shrink-0 whitespace-nowrap px-1 text-sm font-medium text-muted underline underline-offset-2 hover:text-ink"
    >
      Clear all
    </button>
  ) : null;

  return (
    <section aria-label="Search and filters" className="space-y-2.5">
      <div className={cx("flex gap-2", panel ? "flex-col" : "flex-col md:flex-row md:items-center")}>
        <div className={cx("flex", panel ? undefined : "md:max-w-md md:flex-1")}>
          <SearchInput value={filters.query} onChange={(query) => onChange({ query })} debounceMs={150} />
        </div>
        {/* On narrow screens the chips scroll sideways in one row instead of wrapping. */}
        <div
          className={
            panel
              ? "flex flex-wrap items-center gap-2"
              : "-mx-4 flex items-center gap-2 overflow-x-auto px-4 py-0.5 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
          }
        >
          {chips}
          {clear}
        </div>
      </div>
      <div className="flex min-h-8 items-center justify-between gap-3">
        <div className="flex min-w-0 items-baseline gap-3">
          <p className="shrink-0 text-sm text-muted" aria-live="polite">
            {countLabel}
          </p>
          {countExtra}
        </div>
        {trailing ? <div className="flex items-center gap-3">{trailing}</div> : null}
      </div>
    </section>
  );
}
