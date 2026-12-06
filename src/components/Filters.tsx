import type { ReactNode } from "react";
import { difficultyTone } from "../lib/difficulty.ts";
import { cx } from "../lib/cx.ts";
import type { OpeningFilters } from "../lib/filterOpenings.ts";
import { titleCase } from "../lib/notation.ts";
import type { Difficulty, Side, Style } from "../types.ts";

interface FiltersProps {
  filters: OpeningFilters;
  onChange: (partial: Partial<OpeningFilters>) => void;
  onReset: () => void;
  active: boolean;
  countLabel: string;
  layout?: "stack" | "wide";
}

const SIDES: Array<Side | "all"> = ["all", "white", "black"];
const STYLES: Array<Style | "all"> = ["all", "aggressive", "positional", "solid"];
const LEVELS: Array<Difficulty | "all"> = ["all", "beginner", "intermediate", "advanced"];

export function Filters({ filters, onChange, onReset, active, countLabel, layout = "stack" }: FiltersProps) {
  return (
    <section className="rounded-2xl border border-line bg-panel p-4 shadow-sm">
      <header className="flex items-center justify-between gap-3">
        <h2 className="font-serif text-2xl leading-none text-ink">Filters</h2>
        <span className="rounded-full bg-panel-2 px-2.5 py-1 font-mono text-[11px] text-muted">{countLabel}</span>
      </header>
      <label className="mt-4 block">
        <span className="sr-only">Search openings</span>
        <span className="flex items-center gap-2 rounded-xl border border-line bg-panel-2 px-3 py-2 focus-within:border-brass">
          <SearchIcon />
          <input
            value={filters.query}
            onChange={(event) => onChange({ query: event.target.value })}
            placeholder="Name, ECO, or moves"
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted/80"
          />
        </span>
      </label>
      <div className={cx("mt-1", layout === "wide" && "lg:grid lg:grid-cols-3 lg:gap-6")}>
        <Group label="Color">
          {SIDES.map((side) => (
            <Choice
              key={side}
              selected={filters.side === side}
              onSelect={() => onChange({ side })}
              selectedClass={sideClass(side)}
            >
              {side === "all" ? (
                "All colors"
              ) : (
                <span className="inline-flex items-center gap-2">
                  <Disc side={side} />
                  {titleCase(side)}
                </span>
              )}
            </Choice>
          ))}
        </Group>
        <Group label="Style">
          {STYLES.map((style) => (
            <Choice
              key={style}
              selected={filters.style === style}
              onSelect={() => onChange({ style })}
              selectedClass="bg-brass-soft text-brass"
            >
              {style === "all" ? "All styles" : titleCase(style)}
            </Choice>
          ))}
        </Group>
        <Group label="Difficulty">
          {LEVELS.map((level) => (
            <Choice
              key={level}
              selected={filters.difficulty === level}
              onSelect={() => onChange({ difficulty: level })}
              selectedClass={level === "all" ? "bg-brass-soft text-brass" : difficultyTone[level].selected}
            >
              {level === "all" ? (
                "All levels"
              ) : (
                <span className={cx("inline-flex items-center gap-2", difficultyTone[level].text)}>
                  <span className={cx("h-2 w-2 rounded-full", difficultyTone[level].dot)} aria-hidden="true" />
                  {titleCase(level)}
                </span>
              )}
            </Choice>
          ))}
        </Group>
      </div>
      <button
        type="button"
        onClick={onReset}
        disabled={!active}
        className="mt-4 w-full rounded-xl border border-line px-3 py-2 text-sm font-medium text-ink disabled:cursor-not-allowed disabled:opacity-40"
      >
        Clear filters
      </button>
    </section>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="mt-4">
      <legend className="px-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">{label}</legend>
      <div className="mt-1.5 space-y-0.5" role="group" aria-label={label}>
        {children}
      </div>
    </fieldset>
  );
}

function Choice({
  selected,
  onSelect,
  selectedClass,
  children,
}: {
  selected: boolean;
  onSelect: () => void;
  selectedClass: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cx(
        "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-sm",
        selected ? selectedClass : "text-ink hover:bg-panel-2",
      )}
    >
      <span
        className={cx(
          "grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border",
          selected ? "border-current" : "border-muted/50",
        )}
        aria-hidden="true"
      >
        {selected ? <span className="h-1.5 w-1.5 rounded-full bg-current" /> : null}
      </span>
      {children}
    </button>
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

function sideClass(side: Side | "all"): string {
  if (side === "white") return "bg-[#f4efe6] text-[#241c16]";
  if (side === "black") return "bg-[#1a1612] text-[#f4efe6]";
  return "bg-brass-soft text-brass";
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true">
      <circle cx="7" cy="7" r="4.25" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.2 10.2 13 13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
