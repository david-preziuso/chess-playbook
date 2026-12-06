import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { defaultPieces } from "react-chessboard";
import { useReducedMotion } from "../hooks/useReducedMotion.ts";
import { cx } from "../lib/cx.ts";
import { trackLine, type PieceCode } from "../lib/pieceTrack.ts";
import type { Side } from "../types.ts";

interface MiniBoardProps {
  moves: readonly string[];
  /** The position to rest on: this many plies into `moves`. */
  ply: number;
  orientation: Side;
  label: string;
  /** While true, replay the moves from the start up to `ply`. */
  playing?: boolean;
  className?: string;
}

const FILES = "abcdefgh";
const LIGHT = "#efd9b4";
const DARK = "#a97a50";
const FROM = "#d9c05a";
const TO = "#e8cf5c";

const WHITE_PIECE: CSSProperties = {
  transform: "scale(1.1)",
  filter: "drop-shadow(0 0 0.6px rgba(0,0,0,0.95)) drop-shadow(0 1px 0.6px rgba(0,0,0,0.35))",
};
const BLACK_PIECE: CSSProperties = {
  transform: "scale(1.1)",
  filter: "drop-shadow(0 0 0.7px rgba(255,255,255,0.75)) drop-shadow(0 1px 0.6px rgba(0,0,0,0.4))",
};

function renderPiece(code: PieceCode) {
  return defaultPieces[code]?.({ svgStyle: code.startsWith("w") ? WHITE_PIECE : BLACK_PIECE }) ?? null;
}

function cell(file: number, rank: number, orientation: Side) {
  return orientation === "white" ? { x: file, y: 8 - rank } : { x: 7 - file, y: rank - 1 };
}

export function MiniBoard({ moves, ply, orientation, label, playing = false, className }: MiniBoardProps) {
  const frames = useMemo(() => trackLine(moves, ply), [moves, ply]);
  const restIndex = frames.length - 1;
  const reducedMotion = useReducedMotion();
  const animating = playing && !reducedMotion && restIndex > 0;
  const [step, setStep] = useState(restIndex);

  useEffect(() => {
    if (!animating) return;
    let index = 0;
    let timer = 0;
    const tick = () => {
      setStep(index);
      index += 1;
      if (index <= restIndex) timer = window.setTimeout(tick, index === 1 ? 360 : 420);
    };
    timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, [animating, restIndex]);

  const frame = frames[animating ? Math.min(step, restIndex) : restIndex] ?? frames[0];

  const squares = useMemo(() => {
    const list: { key: string; color: string }[] = [];
    for (let y = 0; y < 8; y += 1) {
      for (let x = 0; x < 8; x += 1) {
        const file = orientation === "white" ? x : 7 - x;
        const rank = orientation === "white" ? 8 - y : y + 1;
        const name = `${FILES[file] ?? ""}${rank}`;
        list.push({ key: name, color: (file + rank) % 2 === 0 ? DARK : LIGHT });
      }
    }
    return list;
  }, [orientation]);

  return (
    <div
      role="img"
      aria-label={label}
      className={cx("relative aspect-square overflow-hidden rounded-[3px] shadow-sm ring-1 ring-black/30", className)}
    >
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8">
        {squares.map((sq) => {
          const highlight = frame?.last?.to === sq.key ? TO : frame?.last?.from === sq.key ? FROM : null;
          return <div key={sq.key} style={{ backgroundColor: highlight ?? sq.color }} />;
        })}
      </div>
      {frame?.pieces.map((piece) => {
        const file = FILES.indexOf(piece.square[0] ?? "a");
        const rank = Number(piece.square[1]);
        const { x, y } = cell(file, rank, orientation);
        return (
          <div
            key={piece.id}
            className="mini-piece absolute left-0 top-0 h-[12.5%] w-[12.5%]"
            style={{ transform: `translate(${x * 100}%, ${y * 100}%)` }}
          >
            {renderPiece(piece.code)}
          </div>
        );
      })}
    </div>
  );
}
