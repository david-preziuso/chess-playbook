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
  /** Faint file letters along the bottom and rank numbers down the left edge. */
  coordinates?: boolean;
  className?: string;
}

const FILES = "abcdefgh";
// Ebony and maple: the app's board colors, shared with Board.tsx.
const LIGHT = "#ecd6ae";
const DARK = "#7b5536";
// The last move: a clear yellow on both squares, with an outline on the square it landed on.
const FROM = "#dcc04e";
const TO = "#f0d544";
const TO_RING = "inset 0 0 0 1.5px rgba(110, 72, 0, 0.6)";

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

export function MiniBoard({
  moves,
  ply,
  orientation,
  label,
  playing = false,
  coordinates = false,
  className,
}: MiniBoardProps) {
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
    const list: { key: string; color: string; fileLabel?: string; rankLabel?: string }[] = [];
    for (let y = 0; y < 8; y += 1) {
      for (let x = 0; x < 8; x += 1) {
        const file = orientation === "white" ? x : 7 - x;
        const rank = orientation === "white" ? 8 - y : y + 1;
        const name = `${FILES[file] ?? ""}${rank}`;
        list.push({
          key: name,
          color: (file + rank) % 2 === 0 ? DARK : LIGHT,
          fileLabel: y === 7 ? FILES[file] : undefined,
          rankLabel: x === 0 ? String(rank) : undefined,
        });
      }
    }
    return list;
  }, [orientation]);

  return (
    <div
      role="img"
      aria-label={label}
      className={cx(
        "relative aspect-square overflow-hidden rounded-[3px] shadow-sm ring-1 ring-black/30 [container-type:inline-size]",
        className,
      )}
    >
      <div className="absolute inset-0 grid grid-cols-8 grid-rows-8">
        {squares.map((sq) => {
          const isTo = frame?.last?.to === sq.key;
          const highlight = isTo ? TO : frame?.last?.from === sq.key ? FROM : null;
          const ink = sq.color === LIGHT ? DARK : LIGHT;
          return (
            <div
              key={sq.key}
              className="relative"
              style={{ backgroundColor: highlight ?? sq.color, boxShadow: isTo ? TO_RING : undefined }}
            >
              {coordinates && sq.rankLabel ? (
                <span className="mini-coord left-[6%] top-[2%]" style={{ color: ink }} aria-hidden="true">
                  {sq.rankLabel}
                </span>
              ) : null}
              {coordinates && sq.fileLabel ? (
                <span className="mini-coord bottom-[1%] right-[8%]" style={{ color: ink }} aria-hidden="true">
                  {sq.fileLabel}
                </span>
              ) : null}
            </div>
          );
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
