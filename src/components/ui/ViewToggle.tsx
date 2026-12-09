import type { ReactNode } from "react";
import { cx } from "../../lib/cx.ts";

interface ViewToggleProps<T extends string> {
  label: string;
  value: T;
  options: readonly { value: T; label: string; icon?: ReactNode }[];
  onChange: (value: T) => void;
}

/** A small segmented control for switching views. The selected segment takes the accent. */
export function ViewToggle<T extends string>({ label, value, options, onChange }: ViewToggleProps<T>) {
  return (
    <div role="group" aria-label={label} className="inline-flex shrink-0 rounded-lg border border-line bg-panel p-0.5">
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(option.value)}
            className={cx(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-sm font-medium transition-colors",
              selected ? "bg-brass-soft text-brass" : "text-muted hover:text-ink",
            )}
          >
            {option.icon}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
