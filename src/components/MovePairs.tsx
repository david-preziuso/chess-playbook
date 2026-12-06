import { cx } from "../lib/cx.ts";
import { limitMovePairs } from "../lib/notation.ts";
import { San } from "./San.tsx";

interface MovePairsProps {
  moves: readonly string[];
  /** Number of full moves (White plus Black) to show before "+N more". */
  limit: number;
  className?: string;
}

export function MovePairs({ moves, limit, className }: MovePairsProps) {
  const { shown, hidden } = limitMovePairs(moves, limit);
  return (
    <p className={cx("flex flex-wrap gap-x-2 gap-y-0.5 font-mono leading-relaxed", className)}>
      {shown.map((pair) => (
        <span key={pair.number} className="whitespace-nowrap">
          {pair.number}.{"\u00a0"}
          <San move={pair.white} />
          {pair.black ? (
            <>
              {"\u00a0"}
              <San move={pair.black} />
            </>
          ) : null}
        </span>
      ))}
      {hidden > 0 ? (
        <span className="whitespace-nowrap text-muted" title={`${hidden} more move${hidden === 1 ? "" : "s"} in the full line`}>
          +{hidden} more
        </span>
      ) : null}
    </p>
  );
}
