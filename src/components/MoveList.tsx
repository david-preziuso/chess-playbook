import { memo, useEffect, useRef } from "react";
import { cx } from "../lib/cx.ts";
import { San } from "./San.tsx";

interface MoveListProps {
  moves: readonly string[];
  ply: number;
  revealed: number;
  interactive?: boolean;
  onSelect?: (ply: number) => void;
}

/** The score sheet. The current move is highlighted and kept in view inside the list's own scroll area. */
export const MoveList = memo(function MoveList({ moves, ply, revealed, interactive = false, onSelect }: MoveListProps) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const current = list?.querySelector<HTMLElement>('[aria-current="step"]');
    if (!list || !current) {
      if (list && ply === 0) list.scrollTop = 0;
      return;
    }
    // Scroll the list itself, never the page.
    const top = current.offsetTop; // The list is positioned, so this is relative to it.
    const bottom = top + current.offsetHeight;
    const margin = 8;
    if (top - margin < list.scrollTop) {
      list.scrollTo({ top: Math.max(0, top - margin), behavior: "smooth" });
    } else if (bottom + margin > list.scrollTop + list.clientHeight) {
      list.scrollTo({ top: bottom + margin - list.clientHeight, behavior: "smooth" });
    }
  }, [ply]);

  const rows: Array<{ number: number; white?: string; whiteIndex?: number; black?: string; blackIndex?: number }> =
    [];
  for (let index = 0; index < moves.length; index += 2) {
    const whiteVisible = index < revealed;
    const blackVisible = index + 1 < moves.length && index + 1 < revealed;
    if (!whiteVisible && !blackVisible) continue;
    rows.push({
      number: index / 2 + 1,
      white: whiteVisible ? moves[index] : undefined,
      whiteIndex: whiteVisible ? index : undefined,
      black: blackVisible ? moves[index + 1] : undefined,
      blackIndex: blackVisible ? index + 1 : undefined,
    });
  }

  if (rows.length === 0) {
    return <p className="text-sm text-muted">The score sheet fills in as the line is played.</p>;
  }

  return (
    <ol ref={listRef} className="relative max-h-80 space-y-1 overflow-y-auto pr-1 font-mono text-sm">
      {rows.map((row) => (
        <li key={row.number} className="grid grid-cols-[2.25rem_1fr_1fr] items-center gap-1">
          <span className="text-muted">{row.number}.</span>
          <MoveCell
            san={row.white}
            index={row.whiteIndex}
            ply={ply}
            interactive={interactive}
            onSelect={onSelect}
          />
          <MoveCell
            san={row.black}
            index={row.blackIndex}
            ply={ply}
            interactive={interactive}
            onSelect={onSelect}
          />
        </li>
      ))}
    </ol>
  );
});

function MoveCell({
  san,
  index,
  ply,
  interactive,
  onSelect,
}: {
  san?: string;
  index?: number;
  ply: number;
  interactive: boolean;
  onSelect?: (ply: number) => void;
}) {
  if (!san || index === undefined) return <span />;
  const current = ply === index + 1;
  const className = cx(
    "rounded-md px-2 py-1 text-left",
    current ? "bg-brass-soft font-medium text-ink" : "text-ink",
    interactive && "hover:bg-panel-2",
  );
  if (!interactive || !onSelect) {
    return (
      <span className={className} aria-current={current ? "step" : undefined}>
        <San move={san} />
      </span>
    );
  }
  return (
    <button
      type="button"
      className={className}
      aria-current={current ? "step" : undefined}
      onClick={() => onSelect(index + 1)}
    >
      <San move={san} />
    </button>
  );
}
