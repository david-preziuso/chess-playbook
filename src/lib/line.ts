import { Chess, type Square } from "chess.js";
import type { Chapter, Opening } from "../types.ts";
import { formatPly } from "./notation.ts";

export interface LastMove {
  from: Square;
  to: Square;
}

export interface BoardPosition {
  fen: string;
  last: LastMove | null;
}

export interface BookMove {
  from: Square;
  to: Square;
  san: string;
}

export type Grade = "illegal" | "wrong" | "correct";

const SQUARE = /^[a-h][1-8]$/;

function apply(moves: readonly string[], ply: number): Chess | null {
  const chess = new Chess();
  const limit = Math.max(0, Math.min(ply, moves.length));
  for (let index = 0; index < limit; index += 1) {
    const san = moves[index];
    if (!san) return null;
    try {
      chess.move(san);
    } catch {
      return null;
    }
  }
  return chess;
}

export function positionAt(moves: readonly string[], ply: number): BoardPosition {
  const chess = new Chess();
  let last: LastMove | null = null;
  const limit = Math.max(0, Math.min(ply, moves.length));
  for (let index = 0; index < limit; index += 1) {
    const san = moves[index];
    if (!san) break;
    try {
      const move = chess.move(san);
      last = { from: move.from, to: move.to };
    } catch {
      break;
    }
  }
  return { fen: chess.fen(), last };
}

export function peekMove(moves: readonly string[], ply: number): BookMove | null {
  if (ply < 0 || ply >= moves.length) return null;
  const chess = apply(moves, ply);
  const san = moves[ply];
  if (!chess || !san) return null;
  try {
    const move = chess.move(san);
    return { from: move.from, to: move.to, san: move.san };
  } catch {
    return null;
  }
}

export function gradeMove(
  moves: readonly string[],
  ply: number,
  from: string,
  to: string,
): Grade {
  const expectedGame = apply(moves, ply);
  const san = moves[ply];
  if (!expectedGame || !san) return "illegal";
  let expected;
  try {
    expected = expectedGame.move(san);
  } catch {
    return "illegal";
  }
  const trial = apply(moves, ply);
  if (!trial) return "illegal";
  try {
    const played = trial.move({ from, to, promotion: "q" });
    const sameSquare = played.from === expected.from && played.to === expected.to;
    const samePromotion = played.promotion === expected.promotion;
    return sameSquare && samePromotion ? "correct" : "wrong";
  } catch {
    return "illegal";
  }
}

function checkLine(moves: readonly string[], label: string): string[] {
  if (moves.length < 4) {
    return [`[openings] ${label}: move list is too short to be a real line.`];
  }
  const chess = new Chess();
  for (let index = 0; index < moves.length; index += 1) {
    const san = moves[index];
    if (!san) {
      return [`[openings] ${label}: empty move at position ${index + 1}.`];
    }
    try {
      chess.move(san);
    } catch (error) {
      const reason = error instanceof Error ? error.message : "illegal move";
      const played = chess.history().join(" ");
      return [
        `[openings] ${label}: illegal move ${index + 1} (${formatPly(moves, index)}). ${reason}. After: ${played || "the starting position"}.`,
      ];
    }
  }
  return [];
}

function checkMarks(
  moves: readonly string[],
  label: string,
  annotations?: Record<number, string>,
  arrows?: Record<number, [string, string][]>,
): string[] {
  const errors: string[] = [];
  if (annotations) {
    for (const key of Object.keys(annotations)) {
      const index = Number(key);
      if (!Number.isInteger(index) || index < 0 || index >= moves.length) {
        errors.push(`[openings] ${label}: annotation ${key} does not match a move in the line.`);
      }
    }
  }
  if (arrows) {
    for (const [key, list] of Object.entries(arrows)) {
      const index = Number(key);
      if (!Number.isInteger(index) || index < 0 || index >= moves.length) {
        errors.push(`[openings] ${label}: arrow ${key} does not match a move in the line.`);
      }
      for (const pair of list) {
        const from = pair[0];
        const to = pair[1];
        if (!from || !to || !SQUARE.test(from) || !SQUARE.test(to)) {
          errors.push(`[openings] ${label}: arrow ${key} has an invalid square (${from ?? "?"} → ${to ?? "?"}).`);
        }
      }
    }
  }
  return errors;
}

/** Chapter markers must name a ply that exists in their line: 1 to the line's length. */
export function chaptersInRange(moves: readonly string[], chapters: readonly Chapter[] | undefined): boolean {
  return (chapters ?? []).every(
    (chapter) => Number.isInteger(chapter.ply) && chapter.ply >= 1 && chapter.ply <= moves.length,
  );
}

function checkChapters(moves: readonly string[], label: string, chapters?: readonly Chapter[]): string[] {
  const errors: string[] = [];
  for (const chapter of chapters ?? []) {
    if (!chaptersInRange(moves, [chapter])) {
      errors.push(`[openings] ${label}: chapter "${chapter.label}" at ply ${chapter.ply} is outside the line (1–${moves.length}).`);
    }
  }
  return errors;
}

export function keyPositionInRange(opening: Opening): boolean {
  const ply = opening.keyPositionPly;
  return Number.isInteger(ply) && ply >= 1 && ply <= opening.moves.length;
}

export function validateOpenings(openings: readonly Opening[]): string[] {
  const errors: string[] = [];
  for (const opening of openings) {
    if (!keyPositionInRange(opening)) {
      errors.push(
        `[openings] ${opening.name}: keyPositionPly ${opening.keyPositionPly} is outside the main line (1–${opening.moves.length}).`,
      );
    }
    errors.push(...checkLine(opening.moves, opening.name));
    errors.push(...checkMarks(opening.moves, opening.name, opening.annotations, opening.arrows));
    errors.push(...checkChapters(opening.moves, opening.name, opening.chapters));
    for (const variation of opening.variations) {
      const label = `${opening.name} / ${variation.name}`;
      errors.push(...checkLine(variation.moves, label));
      errors.push(...checkMarks(variation.moves, label, variation.annotations, variation.arrows));
      errors.push(...checkChapters(variation.moves, label, variation.chapters));
    }
  }
  return errors;
}

export function reportOpeningErrors(openings: readonly Opening[]): void {
  for (const error of validateOpenings(openings)) {
    console.error(error);
  }
}
