import { Fragment } from "react";
import { cx } from "../lib/cx.ts";
import { formatMoves, movePairs } from "../lib/notation.ts";
import { San } from "./San.tsx";

interface MoveLineProps {
  moves: readonly string[];
  /** 0-based index of the move to bold: the one that defines the opening. */
  highlightIndex?: number;
  className?: string;
}

/**
 * A line of moves on one row, cut off with an ellipsis when it doesn't fit.
 * The whole line is in the tooltip.
 */
export function MoveLine({ moves, highlightIndex, className }: MoveLineProps) {
  return (
    <p className={cx("truncate font-mono", className)} title={formatMoves(moves)}>
      {movePairs(moves).map((pair, pairIndex) => (
        <Fragment key={pair.number}>
          {pairIndex > 0 ? " " : null}
          {pair.number}.{" "}
          <Move move={pair.white} strong={highlightIndex === pairIndex * 2} />
          {pair.black ? (
            <>
              {" "}
              <Move move={pair.black} strong={highlightIndex === pairIndex * 2 + 1} />
            </>
          ) : null}
        </Fragment>
      ))}
    </p>
  );
}

function Move({ move, strong }: { move: string; strong: boolean }) {
  return strong ? (
    <strong className="font-semibold text-ink" title="The move that defines this opening">
      <San move={move} />
    </strong>
  ) : (
    <San move={move} />
  );
}
