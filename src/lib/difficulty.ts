import type { Difficulty } from "../types.ts";

export const difficultyTone: Record<
  Difficulty,
  { chip: string; dot: string; text: string; edge: string; selected: string }
> = {
  beginner: {
    chip: "border-beginner/50 bg-beginner-soft text-beginner",
    dot: "bg-beginner",
    text: "text-beginner",
    edge: "border-l-beginner",
    selected: "bg-beginner-soft text-beginner",
  },
  intermediate: {
    chip: "border-intermediate/50 bg-intermediate-soft text-intermediate",
    dot: "bg-intermediate",
    text: "text-intermediate",
    edge: "border-l-intermediate",
    selected: "bg-intermediate-soft text-intermediate",
  },
  advanced: {
    chip: "border-advanced/50 bg-advanced-soft text-advanced",
    dot: "bg-advanced",
    text: "text-advanced",
    edge: "border-l-advanced",
    selected: "bg-advanced-soft text-advanced",
  },
};
