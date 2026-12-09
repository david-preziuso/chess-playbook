import type { Difficulty } from "../types.ts";

/** Classes for a difficulty level. Difficulty is shown only as a small labeled pill (or its text color). */
export const difficultyTone: Record<Difficulty, { pill: string; text: string }> = {
  beginner: { pill: "bg-beginner-soft text-beginner", text: "text-beginner" },
  intermediate: { pill: "bg-intermediate-soft text-intermediate", text: "text-intermediate" },
  advanced: { pill: "bg-advanced-soft text-advanced", text: "text-advanced" },
};

export const DIFFICULTY_ORDER: readonly Difficulty[] = ["beginner", "intermediate", "advanced"];
