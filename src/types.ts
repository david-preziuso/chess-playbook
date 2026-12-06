export type Side = "white" | "black";

export type Style = "aggressive" | "positional" | "solid";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type CategoryId = "open" | "semi-open" | "closed" | "indian" | "flank";

export type Square = `${"a" | "b" | "c" | "d" | "e" | "f" | "g" | "h"}${
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"}`;

export interface Trap {
  name: string;
  /** One line, at most 90 characters: the warning and the fix, for the Sheet view. */
  short: string;
  /** The full explanation, for the opening page. */
  description: string;
}

/** A named moment on the demo timeline: the position after `ply` moves of its line. */
export interface Chapter {
  ply: number;
  label: string;
}

export interface Variation {
  name: string;
  moves: string[];
  annotations?: Record<number, string>;
  arrows?: Record<number, [Square, Square][]>;
  chapters?: Chapter[];
}

export interface Opening {
  id: string;
  name: string;
  eco: string;
  side: Side;
  category: CategoryId;
  style: Style;
  difficulty: Difficulty;
  moves: string[];
  /** Ply count of the main line that reaches the opening's defining position (shown on mini boards). */
  keyPositionPly: number;
  summary: string;
  keyIdeas: string[];
  traps?: Trap[];
  variations: Variation[];
  annotations?: Record<number, string>;
  arrows?: Record<number, [Square, Square][]>;
  chapters?: Chapter[];
}

export interface StudyLine {
  id: string;
  name: string;
  moves: string[];
  annotations?: Record<number, string>;
  arrows?: Record<number, [Square, Square][]>;
  chapters?: Chapter[];
}
