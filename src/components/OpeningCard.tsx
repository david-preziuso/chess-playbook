import { Link } from "react-router-dom";
import { categoryById } from "../data/categories.ts";
import { DifficultyMark } from "./DifficultyMark.tsx";
import { UsageStat } from "./UsageStat.tsx";
import { difficultyTone } from "../lib/difficulty.ts";
import { cx } from "../lib/cx.ts";
import { formatShare, usageOf } from "../lib/usage.ts";
import { formatMoves, titleCase } from "../lib/notation.ts";
import type { Opening } from "../types.ts";

interface OpeningCardProps {
  opening: Opening;
  score?: { correct: number; total: number } | null;
  active?: boolean;
  layout?: "grid" | "row";
  onNavigate?: () => void;
}

export function OpeningCard({
  opening,
  score,
  active = false,
  layout = "grid",
  onNavigate,
}: OpeningCardProps) {
  const category = categoryById(opening.category);
  if (layout === "row") {
    return (
      <Link
        to={`/opening/${opening.id}`}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cx(
          "block rounded-lg border px-3 py-2 transition",
          active ? "border-brass bg-brass-soft" : "border-transparent hover:border-line hover:bg-panel-2",
        )}
      >
        <span className="flex items-baseline justify-between gap-2">
          <span className="font-medium text-ink">{opening.name}</span>
          <span className="font-mono text-[11px] text-muted">{opening.eco}</span>
        </span>
        <span className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted">
          <SideDot side={opening.side} />
          {titleCase(opening.side)}
          <span className={cx("h-2 w-2 rounded-full", difficultyTone[opening.difficulty].dot)} aria-hidden="true" />
          <span className={difficultyTone[opening.difficulty].text}>{titleCase(opening.difficulty)}</span>
          <span className="ml-auto font-mono text-ink">{formatShare(usageOf(opening.id))}</span>
          {score ? <span className="font-mono text-good">{score.correct}/{score.total}</span> : null}
        </span>
      </Link>
    );
  }

  return (
    <Link
      to={`/opening/${opening.id}`}
      className={cx(
        "group flex h-full flex-col rounded-2xl border border-line border-l-4 bg-panel p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-y-brass hover:border-r-brass",
        difficultyTone[opening.difficulty].edge,
      )}
    >
      <span className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs tracking-wide text-brass">{opening.eco}</span>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <SideDot side={opening.side} />
          {titleCase(opening.side)}
        </span>
      </span>
      <span className="mt-2 font-serif text-2xl leading-tight text-ink group-hover:text-brass">
        {opening.name}
      </span>
      <span className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">{category.title}</span>
      <span className="mt-3 line-clamp-2 font-mono text-xs leading-relaxed text-ink/80">
        {formatMoves(opening.moves)}
      </span>
      <span className="mt-3 line-clamp-2 text-sm leading-snug text-muted">{opening.keyIdeas[0]}</span>
      <span className="mt-4 block">
        <UsageStat openingId={opening.id} />
      </span>
      <span className="mt-auto flex items-center gap-2 pt-4 text-xs text-muted">
        <Chip>{titleCase(opening.style)}</Chip>
        <DifficultyMark difficulty={opening.difficulty} />
        {score ? (
          <span className="ml-auto font-mono text-good">
            Best {score.correct}/{score.total}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

function SideDot({ side }: { side: Opening["side"] }) {
  return (
    <span
      className={cx(
        "inline-block h-2.5 w-2.5 rounded-full border",
        side === "white" ? "border-ink/40 bg-[#f4efe6]" : "border-ink/40 bg-[#1a1612]",
      )}
      aria-hidden="true"
    />
  );
}

function Chip({ children }: { children: string }) {
  return <span className="rounded-full border border-line px-2 py-0.5">{children}</span>;
}
