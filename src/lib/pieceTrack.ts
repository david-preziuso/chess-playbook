import { Chess, type Color, type PieceSymbol, type Square } from "chess.js";
import type { LastMove } from "./line.ts";

type PieceLetter = "P" | "N" | "B" | "R" | "Q" | "K";
export type PieceCode = `${Color}${PieceLetter}`;

const LETTER: Record<PieceSymbol, PieceLetter> = { p: "P", n: "N", b: "B", r: "R", q: "Q", k: "K" };

export interface TrackedPiece {
  /** Stable across moves, so a mini board can slide the same element between squares. */
  id: string;
  code: PieceCode;
  square: Square;
}

export interface Frame {
  pieces: readonly TrackedPiece[];
  last: LastMove | null;
}

function square(file: string, rank: string): Square | null {
  const name = `${file}${rank}`;
  return /^[a-h][1-8]$/.test(name) ? (name as Square) : null;
}

/** Frames 0..upto of a line: the start position, then one frame per move. */
export function trackLine(moves: readonly string[], upto: number): Frame[] {
  const chess = new Chess();
  const bySquare = new Map<Square, TrackedPiece>();
  for (const row of chess.board()) {
    for (const cell of row) {
      if (cell) bySquare.set(cell.square, { id: cell.square, code: `${cell.color}${LETTER[cell.type]}`, square: cell.square });
    }
  }
  const snapshot = (last: LastMove | null): Frame => ({
    pieces: [...bySquare.values()].map((piece) => ({ ...piece })),
    last,
  });

  const frames = [snapshot(null)];
  const limit = Math.max(0, Math.min(upto, moves.length));
  for (let index = 0; index < limit; index += 1) {
    const san = moves[index];
    if (!san) break;
    let move;
    try {
      move = chess.move(san);
    } catch {
      break;
    }
    const mover = bySquare.get(move.from);
    if (!mover) break;

    if (move.isEnPassant()) {
      const captured = square(move.to[0] ?? "", move.from[1] ?? "");
      if (captured) bySquare.delete(captured);
    } else {
      bySquare.delete(move.to);
    }

    bySquare.delete(move.from);
    mover.square = move.to;
    if (move.promotion) mover.code = `${move.color}${LETTER[move.promotion]}`;
    bySquare.set(move.to, mover);

    if (move.isKingsideCastle() || move.isQueensideCastle()) {
      const rank = move.from[1] ?? "";
      const rookFrom = square(move.isKingsideCastle() ? "h" : "a", rank);
      const rookTo = square(move.isKingsideCastle() ? "f" : "d", rank);
      const rook = rookFrom ? bySquare.get(rookFrom) : undefined;
      if (rook && rookFrom && rookTo) {
        bySquare.delete(rookFrom);
        rook.square = rookTo;
        bySquare.set(rookTo, rook);
      }
    }

    frames.push(snapshot({ from: move.from, to: move.to }));
  }
  return frames;
}
