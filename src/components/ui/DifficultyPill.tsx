import { difficultyTone } from "../../lib/difficulty.ts";
import { titleCase } from "../../lib/notation.ts";
import type { Difficulty } from "../../types.ts";
import { Pill } from "./Pill.tsx";

export function DifficultyPill({ difficulty, className }: { difficulty: Difficulty; className?: string }) {
  return (
    <Pill className={[difficultyTone[difficulty].pill, className].filter(Boolean).join(" ")} title="Difficulty">
      {titleCase(difficulty)}
    </Pill>
  );
}
