import type { Side } from "../types.ts";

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
