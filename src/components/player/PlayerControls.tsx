import type { ReactNode } from "react";
import { cx } from "../../lib/cx.ts";
import { formatClock, plyReadout } from "../../lib/playerText.ts";
import type { SpeedRate } from "../../lib/storage.ts";
import type { Chapter, Side, StudyLine } from "../../types.ts";
import { EpisodeMenu } from "./EpisodeMenu.tsx";
import {
  CaptionsIcon,
  ExitFullscreenIcon,
  FlipIcon,
  FullscreenIcon,
  KeyboardIcon,
  NextMoveIcon,
  PauseIcon,
  PlayIcon,
  PrevMoveIcon,
} from "./icons.tsx";
import { SpeedMenu } from "./SpeedMenu.tsx";
import { Timeline } from "./Timeline.tsx";

export type PlayerMenu = "speed" | "episodes";

interface PlayerControlsProps {
  visible: boolean;
  moves: readonly string[];
  chapters?: readonly Chapter[];
  orientation: Side;
  ply: number;
  fraction: number;
  isPlaying: boolean;
  secondsPerMove: number;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (ply: number) => void;
  onScrubChange: (scrubbing: boolean) => void;
  captionsOn: boolean;
  onCaptions: () => void;
  rate: SpeedRate;
  onRate: (rate: SpeedRate) => void;
  lines: readonly StudyLine[];
  lineId: string;
  onLine: (id: string) => void;
  openMenu: PlayerMenu | null;
  onOpenMenu: (menu: PlayerMenu | null) => void;
  flipped: boolean;
  onFlip: () => void;
  fullscreenSupported: boolean;
  isFullscreen: boolean;
  onFullscreen: () => void;
  onShortcuts: () => void;
}

const CONTROL_BUTTON = cx(
  "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[1.1rem] text-white/90 transition @md:h-9 @md:w-9 @md:text-[1.25rem]",
  "hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-player-accent",
  "disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent",
);

function ControlButton({
  label,
  onClick,
  disabled,
  pressed,
  className,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  pressed?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      onClick={onClick}
      disabled={disabled}
      className={cx(CONTROL_BUTTON, className)}
    >
      {children}
    </button>
  );
}

/** The bar along the bottom edge of the board: the timeline, then the buttons. */
export function PlayerControls(props: PlayerControlsProps) {
  const {
    visible,
    moves,
    ply,
    isPlaying,
    secondsPerMove,
    fraction,
    openMenu,
    onOpenMenu,
  } = props;
  const length = moves.length;
  const elapsed = formatClock(fraction * length * secondsPerMove);
  const total = formatClock(length * secondsPerMove);
  const readout = plyReadout(moves, ply);

  return (
    <div
      className={cx(
        "absolute inset-x-0 bottom-0 z-30 transition-opacity duration-300",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      // Hidden controls stay in the DOM so focus can bring them back.
      data-visible={visible || undefined}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />
      <div className="relative px-2.5 pb-1.5 pt-6 @md:px-3.5">
        <p className="mb-0.5 truncate px-1 text-xs font-medium text-white/90 @md:hidden">
          {readout}
          <span className="ml-2 font-mono text-white/60 tabular-nums">
            {elapsed} / {total}
          </span>
        </p>
        <Timeline
          moves={moves}
          ply={ply}
          fraction={fraction}
          chapters={props.chapters}
          orientation={props.orientation}
          onSeek={props.onSeek}
          onScrubChange={props.onScrubChange}
        />
        <div className="flex items-center gap-0.5 @md:gap-1">
          <ControlButton label={isPlaying ? "Pause (k)" : "Play (k)"} onClick={props.onToggle}>
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </ControlButton>
          <ControlButton label="Previous move (j)" onClick={props.onPrev} disabled={ply <= 0}>
            <PrevMoveIcon />
          </ControlButton>
          <ControlButton label="Next move (l)" onClick={props.onNext} disabled={ply >= length}>
            <NextMoveIcon />
          </ControlButton>
          <div className="ml-1.5 hidden min-w-0 items-baseline gap-2 text-sm text-white @md:flex">
            <span className="truncate font-medium">{readout}</span>
            <span className="shrink-0 font-mono text-xs text-white/65 tabular-nums">
              {elapsed} / {total}
            </span>
          </div>
          <div className="flex-1" />
          <ControlButton
            label={props.captionsOn ? "Captions on (c)" : "Captions off (c)"}
            onClick={props.onCaptions}
            pressed={props.captionsOn}
            className={cx(
              "relative",
              props.captionsOn &&
                "after:absolute after:bottom-1 after:left-1/2 after:h-0.5 after:w-4 after:-translate-x-1/2 after:rounded-full after:bg-player-accent",
            )}
          >
            <CaptionsIcon />
          </ControlButton>
          <SpeedMenu
            rate={props.rate}
            onRate={props.onRate}
            open={openMenu === "speed"}
            onOpenChange={(open) => onOpenMenu(open ? "speed" : null)}
            buttonClassName={cx(CONTROL_BUTTON, "w-auto px-1.5")}
          />
          <EpisodeMenu
            lines={props.lines}
            lineId={props.lineId}
            onSelect={props.onLine}
            open={openMenu === "episodes"}
            onOpenChange={(open) => onOpenMenu(open ? "episodes" : null)}
            buttonClassName={CONTROL_BUTTON}
          />
          <ControlButton label="Flip board" onClick={props.onFlip} pressed={props.flipped}>
            <FlipIcon />
          </ControlButton>
          <ControlButton label="Keyboard shortcuts (?)" onClick={props.onShortcuts} className="hidden @sm:inline-flex">
            <KeyboardIcon />
          </ControlButton>
          {props.fullscreenSupported ? (
            <ControlButton
              label={props.isFullscreen ? "Exit full screen (f)" : "Full screen (f)"}
              onClick={props.onFullscreen}
            >
              {props.isFullscreen ? <ExitFullscreenIcon /> : <FullscreenIcon />}
            </ControlButton>
          ) : null}
        </div>
      </div>
    </div>
  );
}
