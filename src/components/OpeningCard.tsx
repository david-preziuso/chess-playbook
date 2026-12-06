import { useState } from "react";
import { Link } from "react-router-dom";
import { DifficultyMark } from "./DifficultyMark.tsx";
import { MiniBoard } from "./MiniBoard.tsx";
import { MovePairs } from "./MovePairs.tsx";
import { UsageStat } from "./UsageStat.tsx";
import { difficultyTone } from "../lib/difficulty.ts";
import { cx } from "../lib/cx.ts";
import type { BestScore } from "../lib/storage.ts";
import { formatApproxShare, usageOf } from "../lib/usage.ts";
import { keyPositionLabel, titleCase } from "../lib/notation.ts";
import { summaryLead } from "../lib/summaryLead.ts";
import type { Opening } from "../types.ts";

interface OpeningCardProps {
  opening: Opening;
  score?: BestScore | null;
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
  const [hovered, setHovered] = useState(false);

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
          <span className="ml-auto font-mono text-ink" title="How often masters play it (approximate share of master games)">
            {formatApproxShare(usageOf(opening.id))}
          </span>
          {score ? <span className="font-mono text-good">{score.correct}/{score.total}</span> : null}
        </span>
      </Link>
    );
  }

  return (
    <article
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      className={cx(
        "group relative flex h-full flex-col rounded-2xl border border-line border-l-4 bg-panel p-3 shadow-sm transition hover:-translate-y-0.5 hover:border-y-brass hover:border-r-brass",
        difficultyTone[opening.difficulty].edge,
      )}
    >
      <div className="flex gap-3">
        <MiniBoard
          moves={opening.moves}
          ply={opening.keyPositionPly}
          orientation={opening.side}
          playing={hovered}
          label={keyPositionLabel(opening)}
          className="w-[108px] shrink-0"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-mono tracking-wide text-muted" title="ECO code: this opening’s catalogue number">
              {opening.eco}
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <SideDot side={opening.side} />
              {titleCase(opening.side)}
            </span>
          </div>
          <h4 className="mt-1 font-serif text-xl leading-tight text-ink group-hover:text-brass">
            <Link
              to={`/opening/${opening.id}`}
              className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-brass"
            >
              {opening.name}
            </Link>
          </h4>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
            <span className="rounded-full border border-line px-2 py-0.5">{titleCase(opening.style)}</span>
            <DifficultyMark difficulty={opening.difficulty} />
          </div>
        </div>
      </div>
      <MovePairs
        moves={opening.moves}
        limit={Math.ceil(opening.keyPositionPly / 2)}
        className="mt-2.5 text-[11px] text-ink/85"
      />
      <p className="mt-1.5 text-xs leading-snug text-ink/80">{summaryLead(opening.summary)}</p>
      <div className="mt-auto pt-3">
        <UsageStat openingId={opening.id} />
        {score ? (
          <p className="mt-1.5 text-right font-mono text-[11px] text-good">
            Best practice {score.correct}/{score.total}
          </p>
        ) : null}
      </div>
    </article>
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
