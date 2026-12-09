import { memo, useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { Chessboard, type PieceDropHandlerArgs, type PieceHandlerArgs, type SquareHandlerArgs } from "react-chessboard";
import type { Side } from "../types.ts";

interface Highlight {
  from: string;
  to: string;
}

interface BoardProps {
  fen: string;
  orientation: Side;
  boardId: string;
  lastMove?: Highlight | null;
  arrows?: readonly (readonly [string, string])[];
  hint?: Highlight | null;
  interactive?: boolean;
  onMove?: (from: string, to: string) => boolean;
  animate?: boolean;
  animationMs?: number;
  showNotation?: boolean;
  framed?: boolean;
  feedbackKey?: number;
  label: string;
}

function turnFromFen(fen: string): Side {
  return fen.split(" ")[1] === "b" ? "black" : "white";
}

/** Memoised: the demo player re-renders every animation frame, the board only when its position changes. */
export const Board = memo(function Board({
  fen,
  orientation,
  boardId,
  lastMove,
  arrows,
  hint,
  interactive = false,
  onMove,
  animate = true,
  animationMs = 280,
  showNotation = true,
  framed = true,
  feedbackKey = 0,
  label,
}: BoardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const turn = turnFromFen(fen);
  // The board library calls the drop handler captured at drag start. Reading
  // through a ref keeps a later book-move check even if that closure is stale.
  const onMoveRef = useRef(onMove);
  useEffect(() => {
    onMoveRef.current = onMove;
  });

  useEffect(() => {
    const frame = frameRef.current;
    if (!feedbackKey || !frame) return;
    frame.animate(
      [
        { transform: "translateX(0)" },
        { transform: "translateX(-7px)" },
        { transform: "translateX(6px)" },
        { transform: "translateX(-3px)" },
        { transform: "translateX(0)" },
      ],
      { duration: 420, easing: "ease-in-out" },
    );
  }, [feedbackKey]);

  // Tap-to-move: tap one of your pieces, then the square it should go to. Easier than dragging on a phone.
  const [selected, setSelected] = useState<{ square: string; fen: string } | null>(null);
  const selectedSquare = interactive && selected?.fen === fen ? selected.square : null;

  const canDragPiece = useCallback(
    ({ piece }: PieceHandlerArgs) => {
      if (!interactive) return false;
      const color = piece.pieceType.startsWith("w") ? "white" : "black";
      return color === turn;
    },
    [interactive, turn],
  );

  const onPieceDrop = useCallback(({ sourceSquare, targetSquare }: PieceDropHandlerArgs) => {
    setSelected(null);
    if (!targetSquare || !onMoveRef.current) return false;
    return onMoveRef.current(sourceSquare, targetSquare);
  }, []);

  const onSquareClick = useCallback(
    ({ piece, square }: SquareHandlerArgs) => {
      if (!interactive) return;
      const ownPiece = piece ? (piece.pieceType.startsWith("w") ? "white" : "black") === turn : false;
      if (ownPiece) {
        setSelected(selectedSquare === square ? null : { square, fen });
        return;
      }
      if (selectedSquare) {
        setSelected(null);
        onMoveRef.current?.(selectedSquare, square);
      }
    },
    [interactive, turn, fen, selectedSquare],
  );

  const squareStyles: Record<string, CSSProperties> = {};
  if (lastMove) {
    squareStyles[lastMove.from] = { backgroundColor: "rgba(214, 168, 60, 0.55)" };
    squareStyles[lastMove.to] = { backgroundColor: "rgba(214, 168, 60, 0.9)" };
  }
  if (selectedSquare) {
    squareStyles[selectedSquare] = { boxShadow: "inset 0 0 0 4px rgba(214, 168, 60, 0.95)" };
  }
  if (hint) {
    squareStyles[hint.from] = { backgroundColor: "rgba(56, 148, 84, 0.55)" };
    squareStyles[hint.to] = { backgroundColor: "rgba(56, 148, 84, 0.92)" };
  }

  return (
    <div ref={frameRef} aria-label={label}>
      <div
        className={
          framed
            ? "rounded-md bg-[#1c1917] p-2 shadow-lg shadow-black/25 sm:p-2.5"
            : "overflow-hidden rounded-sm border border-line"
        }
      >
        <div className="relative aspect-square w-full">
          <Chessboard
            options={{
              id: boardId,
              position: fen,
              boardStyle: {
                width: "100%",
                height: "100%",
                gridTemplateRows: "repeat(8, minmax(0, 1fr))",
              },
              boardOrientation: orientation,
              allowDragging: interactive,
              allowDragOffBoard: false,
              allowDrawingArrows: false,
              clearArrowsOnClick: false,
              showAnimations: animate,
              animationDurationInMs: animate ? animationMs : 0,
              showNotation,
              arrows: (arrows ?? []).map(([startSquare, endSquare]) => ({
                startSquare,
                endSquare,
                color: "#2a7a45",
              })),
              squareStyles,
              lightSquareStyle: { backgroundColor: "#ecd6ae" },
              darkSquareStyle: { backgroundColor: "#7b5536" },
              lightSquareNotationStyle: { color: "#7b5536" },
              darkSquareNotationStyle: { color: "#ecd6ae" },
              dropSquareStyle: { backgroundColor: "rgba(56, 148, 84, 0.45)" },
              canDragPiece,
              onPieceDrop,
              onSquareClick,
            }}
          />
          {feedbackKey > 0 ? (
            <div
              key={feedbackKey}
              className="pointer-events-none absolute inset-0 z-30 animate-flash bg-red-500/40"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
});
