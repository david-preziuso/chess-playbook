import { cx } from "../lib/cx.ts";
import { San } from "./San.tsx";

interface MoveListProps {
  moves: readonly string[];
  ply: number;
  revealed: number;
  interactive?: boolean;
  onSelect?: (ply: number) => void;
}

export function MoveList({ moves, ply, revealed, interactive = false, onSelect }: MoveListProps) {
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
    <ol className="space-y-1 font-mono text-sm">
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
}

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
