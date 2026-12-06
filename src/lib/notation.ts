import type { Opening, Side } from "../types.ts";

export function keyPositionLabel(opening: Opening): string {
  return `${opening.name}, key position after ${formatPly(opening.moves, opening.keyPositionPly - 1)}`;
}

export function formatMoves(moves: readonly string[]): string {
  const parts: string[] = [];
  for (let index = 0; index < moves.length; index += 2) {
    const number = index / 2 + 1;
    const white = moves[index] ?? "";
    const black = moves[index + 1];
    parts.push(black ? `${number}. ${white} ${black}` : `${number}. ${white}`);
  }
  return parts.join(" ");
}

export interface MovePair {
  number: number;
  white: string;
  black?: string;
}

export function movePairs(moves: readonly string[]): MovePair[] {
  const pairs: MovePair[] = [];
  for (let index = 0; index < moves.length; index += 2) {
    const white = moves[index] ?? "";
    const black = moves[index + 1];
    pairs.push(black ? { number: index / 2 + 1, white, black } : { number: index / 2 + 1, white });
  }
  return pairs;
}

/** Whole move pairs only, so a line is never cut between White's move and Black's reply. */
export function limitMovePairs(moves: readonly string[], limit: number): { shown: MovePair[]; hidden: number } {
  const pairs = movePairs(moves);
  const shown = pairs.slice(0, Math.max(0, limit));
  return { shown, hidden: pairs.length - shown.length };
}

export function formatPly(moves: readonly string[], index: number): string {
  const san = moves[index] ?? "";
  const number = Math.floor(index / 2) + 1;
  return index % 2 === 0 ? `${number}. ${san}` : `${number}...${san}`;
}

export function isUserPly(ply: number, side: Side): boolean {
  const whiteToMove = ply % 2 === 0;
  return side === "white" ? whiteToMove : !whiteToMove;
}

export function countUserMoves(moves: readonly string[], side: Side): number {
  return moves.reduce((total, _move, index) => total + (isUserPly(index, side) ? 1 : 0), 0);
}

export function completedUserMoves(ply: number, side: Side): number {
  let count = 0;
  for (let index = 0; index < ply; index += 1) {
    if (isUserPly(index, side)) count += 1;
  }
  return count;
}

export function opposite(side: Side): Side {
  return side === "white" ? "black" : "white";
}

export function titleCase(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
