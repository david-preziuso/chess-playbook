import { difficultyTone } from "../lib/difficulty.ts";
import { cx } from "../lib/cx.ts";
import { titleCase } from "../lib/notation.ts";
import type { Difficulty } from "../types.ts";

export function DifficultyMark({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span className={cx("rounded-full border px-2 py-0.5 font-medium", difficultyTone[difficulty].chip)}>
      {titleCase(difficulty)}
    </span>
  );
}
