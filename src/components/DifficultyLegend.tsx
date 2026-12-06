import { difficultyTone } from "../lib/difficulty.ts";
import { cx } from "../lib/cx.ts";
import { titleCase } from "../lib/notation.ts";
import type { Difficulty } from "../types.ts";

const LEVELS: Difficulty[] = ["beginner", "intermediate", "advanced"];

export function DifficultyLegend({ className }: { className?: string }) {
  return (
    <p className={cx("flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted", className)}>
      <span>Card edge shows difficulty:</span>
      {LEVELS.map((level) => (
        <span key={level} className="inline-flex items-center gap-1.5">
          <span className={cx("h-3 w-1 rounded-full", difficultyTone[level].dot)} aria-hidden="true" />
          <span className={difficultyTone[level].text}>{titleCase(level)}</span>
        </span>
      ))}
    </p>
  );
}
