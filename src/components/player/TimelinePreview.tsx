import { plyNotation } from "../../lib/playerText.ts";
import type { Side } from "../../types.ts";
import { MiniBoard } from "../MiniBoard.tsx";
import { San } from "../San.tsx";

interface TimelinePreviewProps {
  moves: readonly string[];
  ply: number;
  orientation: Side;
  chapter?: string;
  /** Pixel offset of the preview's centre from the left of the timeline. */
  left: number;
}

/** The hover thumbnail above the timeline: the position at that ply, its move and chapter. */
export function TimelinePreview({ moves, ply, orientation, chapter, left }: TimelinePreviewProps) {
  const notation = plyNotation(moves, ply);
  const san = moves[ply - 1];
  return (
    <div
      className="pointer-events-none absolute bottom-full z-40 mb-3 w-32 -translate-x-1/2 sm:w-36"
      style={{ left }}
      aria-hidden="true"
    >
      <div className="overflow-hidden rounded-lg border border-white/15 bg-player-surface shadow-2xl shadow-black/60">
        <MiniBoard moves={moves} ply={ply} orientation={orientation} label="" className="rounded-none ring-0" />
        <div className="space-y-0.5 px-2 py-1.5 text-center">
          {chapter ? (
            <p className="truncate text-[0.7rem] font-medium leading-tight text-player-accent">{chapter}</p>
          ) : null}
          <p className="font-mono text-xs font-medium text-white">
            {ply === 0 || !san ? (
              notation
            ) : (
              <>
                {notation.slice(0, notation.length - san.length)}
                <San move={san} />
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
