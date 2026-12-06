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
}

const SIDES: Array<Side | "all"> = ["all", "white", "black"];
const STYLES: Array<Style | "all"> = ["all", "aggressive", "positional", "solid"];
const LEVELS: Array<Difficulty | "all"> = ["all", "beginner", "intermediate", "advanced"];

export function Filters({ filters, onChange, onReset, active, countLabel }: FiltersProps) {
  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-xs font-medium uppercase tracking-[0.16em] text-muted">
          Search
        </span>
        <input
          value={filters.query}
          onChange={(event) => onChange({ query: event.target.value })}
          placeholder="Name, ECO, or moves"
          className="w-full rounded-xl border border-line bg-panel px-3 py-2 text-sm text-ink outline-none placeholder:text-muted/80"
        />
      </label>
      <ChipRow
        label="Color"
        value={filters.side}
        options={SIDES}
        onSelect={(side) => onChange({ side })}
      />
      <ChipRow
        label="Style"
        value={filters.style}
        options={STYLES}
        onSelect={(style) => onChange({ style })}
      />
      <ChipRow
        label="Difficulty"
        value={filters.difficulty}
        options={LEVELS}
        onSelect={(difficulty) => onChange({ difficulty })}
      />
      <div className="flex items-center justify-between gap-2 text-xs text-muted">
        <span>{countLabel}</span>
        {active ? (
          <button type="button" onClick={onReset} className="font-medium text-brass">
            Clear filters
          </button>
        ) : null}
      </div>
    </div>
  );
}

function ChipRow<T extends string>({
  label,
  value,
  options,
  onSelect,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onSelect: (value: T) => void;
}) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.16em] text-muted">{label}</p>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label={label}>
        {options.map((option) => {
          const selected = option === value;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(option)}
              className={cx(
                "rounded-full border px-2.5 py-1 text-xs font-medium",
                selected ? "border-brass bg-brass text-on-brass" : "border-line bg-panel text-ink hover:border-brass",
              )}
            >
              {option === "all" ? "All" : titleCase(option)}
            </button>
          );
        })}
      </div>
    </div>
  );
}
