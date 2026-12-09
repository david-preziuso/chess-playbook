import { useId, useState, type ReactNode } from "react";
import { difficultyTone } from "../lib/difficulty.ts";
import { cx } from "../lib/cx.ts";
import { activeFilterCount, type OpeningFilters } from "../lib/filterOpenings.ts";
import { titleCase } from "../lib/notation.ts";
import type { Difficulty, Side, Style } from "../types.ts";

interface FiltersProps {
  filters: OpeningFilters;
  onChange: (partial: Partial<OpeningFilters>) => void;
  onReset: () => void;
  active: boolean;
  countLabel: string;
  /** "bar": one compact row, collapsed behind a button on mobile. "panel": stacked, for narrow sidebars. */
  layout?: "bar" | "panel";
}

const SIDES: Array<Side | "all"> = ["all", "white", "black"];
const STYLES: Array<Style | "all"> = ["all", "aggressive", "positional", "solid"];
const LEVELS: Array<Difficulty | "all"> = ["all", "beginner", "intermediate", "advanced"];

const SELECTED = "bg-brass text-on-brass";

export function Filters({
  filters,
  onChange,
  onReset,
  active,
  countLabel,
  layout = "bar",
}: FiltersProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const chosen = activeFilterCount(filters);
  const compact = layout === "panel";

  const search = (
    <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 focus-within:border-brass">
      <SearchIcon />
      <span className="sr-only">Search openings</span>
      <input
        type="search"
        value={filters.query}
        onChange={(event) => onChange({ query: event.target.value })}
        placeholder="Search name, ECO, or moves"
        className="w-full min-w-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted/80"
      />
    </label>
  );

  const segments = (
    <>
      <Segmented
        label="Color"
        compact={compact}
        value={filters.side}
        options={SIDES}
        onSelect={(side) => onChange({ side })}
        selectedClass={(side) =>
          side === "white" ? "bg-[#f4efe6] text-[#241c16]" : side === "black" ? "bg-[#0d0e0b] text-[#f4efe6] ring-1 ring-line" : SELECTED
        }
        renderOption={(side) =>
          side === "all" ? "All" : (
            <span className="inline-flex items-center gap-1.5">
              <Disc side={side} />
              {titleCase(side)}
            </span>
          )
        }
      />
      <Segmented
        label="Style"
        compact={compact}
        value={filters.style}
        options={STYLES}
        onSelect={(style) => onChange({ style })}
        selectedClass={() => SELECTED}
        renderOption={(style) => (style === "all" ? "All" : titleCase(style))}
      />
      <Segmented
        label="Difficulty"
        compact={compact}
        value={filters.difficulty}
        options={LEVELS}
        onSelect={(difficulty) => onChange({ difficulty })}
        selectedClass={(level) => (level === "all" ? SELECTED : cx(difficultyTone[level].pill, "ring-1 ring-current"))}
        renderOption={(level) =>
          level === "all" ? "All" : (
            <span className="inline-flex items-center gap-1.5">
              <span className={cx("h-1.5 w-1.5 rounded-full bg-current", difficultyTone[level].text)} aria-hidden="true" />
              {titleCase(level)}
            </span>
          )
        }
      />
    </>
  );

  if (compact) {
    return (
      <section aria-label="Filters" className="space-y-2.5 rounded-2xl border border-line bg-panel p-3">
        <div className="flex">{search}</div>
        <div className="flex flex-col gap-2">{segments}</div>
        <div className="flex items-center justify-between font-mono text-[11px] text-muted">
          <span>{countLabel}</span>
        </div>
        <ActiveFilters filters={filters} onChange={onChange} onReset={onReset} active={active} />
      </section>
    );
  }

  return (
    <section aria-label="Filters" className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex min-w-[10rem] flex-1 lg:max-w-[15rem]">{search}</div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className={cx(
            "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium md:hidden",
            open || chosen > 0 ? "border-brass text-ink" : "border-line text-ink",
          )}
        >
          <FilterIcon />
          Filters{chosen > 0 ? ` · ${chosen}` : ""}
        </button>
        <div
          id={panelId}
          className={cx("w-full flex-col items-start gap-2 md:contents", open ? "flex" : "hidden")}
        >
          {segments}
        </div>
        <span className="font-mono text-[11px] text-muted md:ml-auto">{countLabel}</span>
      </div>
      <ActiveFilters filters={filters} onChange={onChange} onReset={onReset} active={active} />
    </section>
  );
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onSelect,
  selectedClass,
  renderOption,
  compact,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onSelect: (value: T) => void;
  selectedClass: (value: T) => string;
  renderOption: (value: T) => ReactNode;
  compact: boolean;
}) {
  return (
    <div className={compact ? "space-y-1" : "space-y-1 md:space-y-0"}>
      <p
        className={cx(
          "px-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted",
          compact ? undefined : "md:hidden",
        )}
        aria-hidden={compact ? undefined : "true"}
      >
        {label}
      </p>
      <div
        role="group"
        aria-label={label}
        className={cx(
          "inline-flex max-w-full flex-wrap items-center gap-0.5 border border-line bg-panel p-0.5",
          compact ? "rounded-xl" : "rounded-full",
        )}
      >
        {compact ? null : (
          <span
            className="hidden px-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted md:inline"
            aria-hidden="true"
          >
            {label}
          </span>
        )}
        {options.map((option) => {
          const selected = option === value;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(option)}
              className={cx(
                "rounded-full font-medium transition-colors",
                compact ? "px-2 py-0.5 text-[11px]" : "px-1.5 py-1 text-xs",
                selected ? selectedClass(option) : "text-ink hover:bg-panel-2",
              )}
            >
              {renderOption(option)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ActiveFilters({
  filters,
  onChange,
  onReset,
  active,
}: {
  filters: OpeningFilters;
  onChange: (partial: Partial<OpeningFilters>) => void;
  onReset: () => void;
  active: boolean;
}) {
  if (!active) return null;
  const query = filters.query.trim();
  const chips: { key: string; label: string; clear: () => void }[] = [];
  if (query) chips.push({ key: "query", label: `“${query}”`, clear: () => onChange({ query: "" }) });
  if (filters.side !== "all") chips.push({ key: "side", label: titleCase(filters.side), clear: () => onChange({ side: "all" }) });
  if (filters.style !== "all") chips.push({ key: "style", label: titleCase(filters.style), clear: () => onChange({ style: "all" }) });
  if (filters.difficulty !== "all") {
    chips.push({ key: "difficulty", label: titleCase(filters.difficulty), clear: () => onChange({ difficulty: "all" }) });
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] text-muted">Active:</span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.clear}
          aria-label={`Remove filter ${chip.label}`}
          className="inline-flex items-center gap-1 rounded-full border border-brass/50 bg-brass-soft py-0.5 pl-2.5 pr-1.5 text-xs text-ink hover:border-brass"
        >
          {chip.label}
          <span aria-hidden="true" className="text-sm leading-none text-muted">
            ×
          </span>
        </button>
      ))}
      <button type="button" onClick={onReset} className="ml-1 text-xs font-medium text-brass hover:underline">
        Clear filters
      </button>
    </div>
  );
}

function Disc({ side }: { side: Side }) {
  return (
    <span
      className={cx(
        "inline-block h-2.5 w-2.5 rounded-full border border-ink/30",
        side === "white" ? "bg-[#f4efe6]" : "bg-[#1a1612]",
      )}
      aria-hidden="true"
    />
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true">
      <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-muted" aria-hidden="true">
      <path d="M2.5 4h11M4.5 8h7M6.5 12h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
