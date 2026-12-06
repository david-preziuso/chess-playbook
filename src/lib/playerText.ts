/** Text for the demo player: clock times and how a ply reads aloud and on screen. */

export function formatClock(seconds: number): string {
  const whole = Math.max(0, Math.floor(seconds + 1e-6));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

export interface PlyInfo {
  /** Full-move number, as in "5. Nf3" or "5...Nf6". */
  number: number;
  side: "White" | "Black";
  san: string;
}

/** The move that led to the position after `ply` moves, or null at the start. */
export function plyInfo(moves: readonly string[], ply: number): PlyInfo | null {
  if (ply <= 0 || ply > moves.length) return null;
  const index = ply - 1;
  return {
    number: Math.floor(index / 2) + 1,
    side: index % 2 === 0 ? "White" : "Black",
    san: moves[index] ?? "",
  };
}

/** "Move 5 · Black · Nf6" */
export function plyReadout(moves: readonly string[], ply: number): string {
  const info = plyInfo(moves, ply);
  return info ? `Move ${info.number} · ${info.side} · ${info.san}` : "Starting position";
}

/** "Move 5, Black plays Nf6", for the timeline's aria-valuetext. */
export function plyValueText(moves: readonly string[], ply: number): string {
  const info = plyInfo(moves, ply);
  return info ? `Move ${info.number}, ${info.side} plays ${info.san}` : "Starting position";
}

/** "5. Nf3" or "5...Nf6" */
export function plyNotation(moves: readonly string[], ply: number): string {
  const info = plyInfo(moves, ply);
  if (!info) return "Start";
  return info.side === "White" ? `${info.number}. ${info.san}` : `${info.number}...${info.san}`;
}

export function fullMoveCount(moves: readonly string[]): number {
  return Math.ceil(moves.length / 2);
}

/** "1.25x" */
export function formatRate(rate: number): string {
  return `${rate}x`;
}
