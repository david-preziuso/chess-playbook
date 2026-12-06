import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cx } from "../../lib/cx.ts";
import { plyValueText } from "../../lib/playerText.ts";
import type { Chapter, Side } from "../../types.ts";
import { TimelinePreview } from "./TimelinePreview.tsx";

interface TimelineProps {
  moves: readonly string[];
  ply: number;
  /** Overall position 0–1, including progress towards the next ply. */
  fraction: number;
  chapters?: readonly Chapter[];
  orientation: Side;
  onSeek: (ply: number) => void;
  onScrubChange: (scrubbing: boolean) => void;
}

const PREVIEW_HALF_WIDTH = 72;

interface Hover {
  ply: number;
  x: number;
  width: number;
}

/**
 * The seek bar. It fills continuously while playing, shows a tick at every
 * ply and a gold marker at every chapter, previews the position under the
 * pointer, and snaps to the nearest ply when clicked or dragged.
 */
export function Timeline({ moves, ply, fraction, chapters, orientation, onSeek, onScrubChange }: TimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<Hover | null>(null);
  const [dragging, setDragging] = useState(false);
  const [pointerType, setPointerType] = useState<string>("mouse");
  const length = moves.length;

  const locate = (clientX: number): Hover | null => {
    const track = trackRef.current;
    if (!track || length === 0) return null;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const snapped = Math.round(ratio * length);
    return { ply: snapped, x: ratio * rect.width, width: rect.width };
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.focus({ preventScroll: true });
    setPointerType(event.pointerType);
    setDragging(true);
    onScrubChange(true);
    const spot = locate(event.clientX);
    if (spot) {
      setHover(spot);
      onSeek(spot.ply);
    }
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const spot = locate(event.clientX);
    if (!spot) return;
    if (dragging) {
      setHover(spot);
      if (spot.ply !== ply) onSeek(spot.ply);
    } else if (event.pointerType === "mouse") {
      setPointerType("mouse");
      setHover(spot);
    }
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setDragging(false);
    onScrubChange(false);
    if (event.pointerType !== "mouse") setHover(null);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let target: number | null = null;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown") target = ply - 1;
    else if (event.key === "ArrowRight" || event.key === "ArrowUp") target = ply + 1;
    else if (event.key === "PageDown") target = ply - 4;
    else if (event.key === "PageUp") target = ply + 4;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = length;
    if (target === null) return;
    // Handled here, so the page-wide shortcuts don't step a second time.
    event.preventDefault();
    event.stopPropagation();
    onSeek(Math.max(0, Math.min(length, target)));
  };

  const chapterAt = (at: number) => chapters?.find((chapter) => chapter.ply === at)?.label;
  const showPreview = hover && (dragging || pointerType === "mouse");
  const previewLeft = hover
    ? Math.min(Math.max(hover.x, PREVIEW_HALF_WIDTH), Math.max(PREVIEW_HALF_WIDTH, hover.width - PREVIEW_HALF_WIDTH))
    : 0;
  const fill = `${Math.min(1, Math.max(0, fraction)) * 100}%`;
  const hoverFill = hover && length > 0 ? `${(hover.ply / length) * 100}%` : "0%";

  return (
    <div className="relative">
      {showPreview ? (
        <TimelinePreview
          moves={moves}
          ply={hover.ply}
          orientation={orientation}
          chapter={chapterAt(hover.ply)}
          left={previewLeft}
        />
      ) : null}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Seek"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={length}
        aria-valuenow={ply}
        aria-valuetext={plyValueText(moves, ply)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={() => {
          if (!dragging) setHover(null);
        }}
        onKeyDown={onKeyDown}
        className={cx(
          "group/timeline relative flex h-5 cursor-pointer touch-none select-none items-center rounded-sm pointer-coarse:h-7",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-player-accent",
        )}
        data-dragging={dragging || undefined}
      >
        <div
          ref={trackRef}
          className={cx(
            "relative h-1 w-full rounded-full bg-white/25 transition-[height] duration-150 ease-out",
            "group-hover/timeline:h-1.5 group-focus-visible/timeline:h-1.5 group-data-dragging/timeline:h-1.5 pointer-coarse:h-1.5",
          )}
        >
          {hover && !dragging ? (
            <div className="absolute inset-y-0 left-0 rounded-full bg-white/30" style={{ width: hoverFill }} />
          ) : null}
          <div className="absolute inset-y-0 left-0 rounded-full bg-player-accent" style={{ width: fill }} />
          {Array.from({ length: Math.max(0, length - 1) }, (_, index) => (
            <span
              key={index}
              className="absolute top-1/2 h-full w-px -translate-x-1/2 -translate-y-1/2 bg-black/45"
              style={{ left: `${((index + 1) / length) * 100}%` }}
              aria-hidden="true"
            />
          ))}
          {(chapters ?? []).map((chapter) => (
            <span
              key={chapter.ply}
              title={chapter.label}
              className="absolute top-1/2 h-[calc(100%+6px)] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-player-marker shadow-[0_0_0_1px_rgba(0,0,0,0.55)]"
              style={{ left: `${Math.min(100, (chapter.ply / Math.max(1, length)) * 100)}%` }}
              aria-hidden="true"
            />
          ))}
          <span
            className={cx(
              "absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-player-accent shadow-md shadow-black/50 transition-transform duration-150",
              "scale-0 group-hover/timeline:scale-100 group-focus-visible/timeline:scale-100 group-data-dragging/timeline:scale-100",
              "pointer-coarse:h-6 pointer-coarse:w-6 pointer-coarse:scale-100",
            )}
            style={{ left: fill }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
