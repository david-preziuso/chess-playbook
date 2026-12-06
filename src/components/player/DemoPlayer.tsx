import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { DemoPlayback } from "../../hooks/useDemoPlayback.ts";
import { useFullscreen } from "../../hooks/useFullscreen.ts";
import { cx } from "../../lib/cx.ts";
import { activatesOnSpace, isTypingTarget } from "../../lib/keyboard.ts";
import { formatRate } from "../../lib/playerText.ts";
import { positionAt } from "../../lib/line.ts";
import {
  SPEED_RATES,
  readAutoplayNext,
  readCaptions,
  secondsPerMove,
  writeAutoplayNext,
  writeCaptions,
  type SpeedRate,
} from "../../lib/storage.ts";
import type { Side, StudyLine } from "../../types.ts";
import { Board } from "../Board.tsx";
import { EndScreen } from "./EndScreen.tsx";
import {
  CaptionsIcon,
  FasterIcon,
  NextMoveIcon,
  PauseIcon,
  PlayIcon,
  PrevMoveIcon,
  ReplayIcon,
  SlowerIcon,
} from "./icons.tsx";
import { PlayerControls, type PlayerMenu } from "./PlayerControls.tsx";
import { ShortcutsOverlay } from "./ShortcutsOverlay.tsx";

const HIDE_AFTER_MS = 2500;
const HIDE_AFTER_TOUCH_MS = 3000;
/** Pieces glide for this share of the time per move, up to MAX_ANIMATION_MS. */
const ANIMATION_SHARE = 0.4;
const MAX_ANIMATION_MS = 400;

interface DemoPlayerProps {
  boardId: string;
  label: string;
  line: StudyLine;
  lines: readonly StudyLine[];
  onLine: (id: string) => void;
  playback: DemoPlayback;
  rate: SpeedRate;
  onRate: (rate: SpeedRate) => void;
  orientation: Side;
  flipped: boolean;
  onFlip: () => void;
  nextOpeningName: string | null;
  /** `byUser` is false when the end screen's countdown moves on by itself. */
  onNextOpening: (byUser: boolean) => void;
  /** When false the end screen offers the next opening but never counts down to it. */
  countdownToNext: boolean;
  onPractice: () => void;
  reducedMotion: boolean;
}

interface Flash {
  id: number;
  icon: ReactNode;
  text?: string;
}

/**
 * The opening demo as a video player: the board is the picture, with a
 * timeline and control bar over its bottom edge that fade out while playing.
 */
export function DemoPlayer({
  boardId,
  label,
  line,
  lines,
  onLine,
  playback,
  rate,
  onRate,
  orientation,
  flipped,
  onFlip,
  nextOpeningName,
  onNextOpening,
  countdownToNext,
  onPractice,
  reducedMotion,
}: DemoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fullscreen = useFullscreen(containerRef);
  const [captionsOn, setCaptionsOn] = useState(readCaptions);
  const [autoplayNext, setAutoplayNext] = useState(readAutoplayNext);
  const [openMenu, setOpenMenu] = useState<PlayerMenu | null>(null);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [scrubbing, setScrubbing] = useState(false);
  const [active, setActive] = useState(true);
  const [flash, setFlash] = useState<Flash | null>(null);
  const hideTimer = useRef(0);
  const lastPointer = useRef("mouse");

  const { ply, isPlaying, ended, length } = playback;
  const moves = line.moves;
  const seconds = secondsPerMove(rate);
  const position = useMemo(() => positionAt(moves, ply), [moves, ply]);
  const arrows = ply > 0 ? line.arrows?.[ply - 1] : undefined;
  const caption = ply > 0 ? line.annotations?.[ply - 1] : undefined;
  const animationMs =
    reducedMotion || scrubbing ? 0 : Math.min(MAX_ANIMATION_MS, Math.round(seconds * 1000 * ANIMATION_SHARE));

  const showEndScreen = ended && !isPlaying;
  const showBigPlay = !isPlaying && !showEndScreen && (ply === 0 || ply >= length);
  const controlsVisible = !isPlaying || active || openMenu !== null || scrubbing || shortcutsOpen;

  // Controls: shown on any activity, hidden again after a quiet spell while playing.
  const poke = useCallback((ms?: number) => {
    setActive(true);
    window.clearTimeout(hideTimer.current);
    const delay = ms ?? (lastPointer.current === "touch" ? HIDE_AFTER_TOUCH_MS : HIDE_AFTER_MS);
    hideTimer.current = window.setTimeout(() => setActive(false), delay);
  }, []);

  // Starting playback shows the controls, then the quiet-spell timer hides them.
  const [wasPlaying, setWasPlaying] = useState(isPlaying);
  if (wasPlaying !== isPlaying) {
    setWasPlaying(isPlaying);
    if (isPlaying) setActive(true);
  }
  useEffect(() => {
    if (!isPlaying) return;
    window.clearTimeout(hideTimer.current);
    const delay = lastPointer.current === "touch" ? HIDE_AFTER_TOUCH_MS : HIDE_AFTER_MS;
    hideTimer.current = window.setTimeout(() => setActive(false), delay);
  }, [isPlaying]);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const showFlash = useCallback((icon: ReactNode, text?: string) => {
    setFlash({ id: Date.now() + Math.random(), icon, text });
  }, []);

  const toggleCaptions = useCallback(() => {
    setCaptionsOn(!captionsOn);
    writeCaptions(!captionsOn);
  }, [captionsOn]);

  const changeRate = useCallback(
    (step: 1 | -1) => {
      const index = SPEED_RATES.indexOf(rate);
      const next = SPEED_RATES[Math.min(SPEED_RATES.length - 1, Math.max(0, index + step))] ?? rate;
      onRate(next);
      showFlash(step > 0 ? <FasterIcon /> : <SlowerIcon />, formatRate(next));
    },
    [rate, onRate, showFlash],
  );

  const toggleWithFlash = useCallback(() => {
    showFlash(isPlaying ? <PauseIcon /> : <PlayIcon />);
    playback.toggle();
  }, [isPlaying, playback, showFlash]);

  // Scrubbing holds playback still and resumes it on release, as on a video.
  const resumeAfterScrub = useRef(false);
  const changeScrubbing = useCallback(
    (on: boolean) => {
      setScrubbing(on);
      if (on) {
        resumeAfterScrub.current = isPlaying;
        playback.pause();
      } else if (resumeAfterScrub.current) {
        resumeAfterScrub.current = false;
        if (ply < length) playback.play();
      }
    },
    [isPlaying, playback, ply, length],
  );

  const changeAutoplayNext = useCallback((on: boolean) => {
    setAutoplayNext(on);
    writeAutoplayNext(on);
  }, []);

  // Shortcuts apply only while at least half the player is on screen (or it holds focus),
  // so Space, Home and End still scroll the page once the board is out of view.
  const inView = useRef(true);
  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry ? entry.intersectionRatio >= 0.5 : true;
      },
      { threshold: [0, 0.5, 1] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcuts, read through a ref so the listener is attached once.
  const onKeyRef = useRef<(event: KeyboardEvent) => void>(() => undefined);
  useEffect(() => {
    onKeyRef.current = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTypingTarget(event.target)) return;
      const focusInside = event.target instanceof Node && Boolean(containerRef.current?.contains(event.target));
      if (!inView.current && !focusInside && !fullscreen.isFullscreen) return;
      const key = event.key;
      let handled = true;
      if (key === " " || key === "Enter") {
        if (activatesOnSpace(event.target) || key === "Enter") return;
        toggleWithFlash();
      } else if (key === "k" || key === "K") {
        toggleWithFlash();
      } else if (key === "ArrowLeft" || key === "j" || key === "J") {
        if (ply > 0) showFlash(<PrevMoveIcon />);
        playback.prev();
      } else if (key === "ArrowRight" || key === "l" || key === "L") {
        if (ply < length) showFlash(<NextMoveIcon />);
        playback.next();
      } else if (key === "Home") {
        playback.seek(0);
      } else if (key === "End") {
        playback.seek(length);
      } else if (/^[0-9]$/.test(key)) {
        playback.seek((Number(key) / 10) * length);
      } else if (key === "f" || key === "F") {
        fullscreen.toggle();
      } else if (key === "c" || key === "C") {
        showFlash(<CaptionsIcon />, captionsOn ? "Captions off" : "Captions on");
        toggleCaptions();
      } else if (key === "<" || (event.shiftKey && key === ",")) {
        changeRate(-1);
      } else if (key === ">" || (event.shiftKey && key === ".")) {
        changeRate(1);
      } else if (key === "?") {
        setShortcutsOpen((open) => !open);
      } else if (key === "Escape" && (shortcutsOpen || openMenu)) {
        setShortcutsOpen(false);
        setOpenMenu(null);
      } else {
        handled = false;
      }
      if (handled) {
        event.preventDefault();
        poke();
      }
    };
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKeyRef.current(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);

  const onBoardClick = () => {
    if (lastPointer.current === "touch" && !controlsVisible) {
      poke(HIDE_AFTER_TOUCH_MS);
      return;
    }
    toggleWithFlash();
    poke();
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={`${label} demo player`}
      className={cx(
        "@container relative select-none",
        fullscreen.isFullscreen && "flex h-full w-full items-center justify-center bg-black",
        !controlsVisible && "cursor-none",
      )}
      onPointerDown={(event) => {
        lastPointer.current = event.pointerType;
      }}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") poke(HIDE_AFTER_MS);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && isPlaying && !scrubbing && !openMenu) {
          window.clearTimeout(hideTimer.current);
          setActive(false);
        }
      }}
      onFocus={() => poke()}
    >
      <div
        className={cx(
          "relative overflow-hidden rounded-md",
          fullscreen.isFullscreen ? "w-[min(100vw,100dvh)]" : "w-full shadow-lg shadow-black/25",
        )}
      >
        <Board
          fen={position.fen}
          orientation={orientation}
          boardId={boardId}
          lastMove={position.last}
          arrows={arrows}
          animate={animationMs > 0}
          animationMs={animationMs}
          label={`${label} board`}
        />

        {/* The board is the picture: a click anywhere on it plays or pauses. */}
        <div className="absolute inset-0 z-10" onClick={onBoardClick} aria-hidden="true" />

        {showBigPlay ? (
          <div className="player-fade absolute inset-0 z-20 grid place-items-center bg-black/30">
            <button
              type="button"
              onClick={() => {
                showFlash(<PlayIcon />);
                playback.play();
              }}
              aria-label={ply >= length ? "Replay from the start" : "Play"}
              className="grid h-16 w-16 place-items-center rounded-full bg-player-accent/95 text-3xl text-player-ink shadow-xl shadow-black/50 transition hover:scale-105 hover:bg-player-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white @md:h-20 @md:w-20 @md:text-4xl"
            >
              {ply >= length ? <ReplayIcon /> : <PlayIcon className="translate-x-[6%]" />}
            </button>
          </div>
        ) : null}

        {showEndScreen ? (
          <EndScreen
            lineName={line.name}
            nextName={nextOpeningName}
            autoplayNext={autoplayNext}
            onAutoplayNextChange={changeAutoplayNext}
            onReplay={playback.play}
            onPractice={onPractice}
            onNext={onNextOpening}
            countdown={countdownToNext}
          />
        ) : null}

        <div
          className={cx(
            "pointer-events-none absolute inset-x-0 z-[25] flex justify-center px-4 transition-[bottom] duration-300",
            controlsVisible ? "bottom-[5.75rem] @md:bottom-[4.75rem]" : "bottom-4",
          )}
          aria-live="polite"
        >
          {captionsOn && caption && !showEndScreen ? (
            <p className="max-w-[94%] rounded-md bg-black/80 px-3 py-1.5 text-center font-serif text-sm leading-snug text-white shadow-lg @md:text-base">
              {caption}
            </p>
          ) : null}
        </div>

        {flash ? (
          <div
            key={flash.id}
            className="player-flash pointer-events-none absolute left-1/2 top-1/2 z-[35] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1"
            aria-hidden="true"
          >
            <span className="grid h-14 w-14 place-items-center rounded-full bg-black/60 text-2xl text-white">
              {flash.icon}
            </span>
            {flash.text ? (
              <span className="rounded-md bg-black/60 px-2 py-0.5 text-xs font-medium text-white">{flash.text}</span>
            ) : null}
          </div>
        ) : null}

        <PlayerControls
          visible={controlsVisible}
          moves={moves}
          chapters={line.chapters}
          orientation={orientation}
          ply={ply}
          fraction={playback.fraction}
          isPlaying={isPlaying}
          secondsPerMove={seconds}
          onToggle={playback.toggle}
          onPrev={playback.prev}
          onNext={playback.next}
          onSeek={playback.seek}
          onScrubChange={changeScrubbing}
          captionsOn={captionsOn}
          onCaptions={toggleCaptions}
          rate={rate}
          onRate={onRate}
          lines={lines}
          lineId={line.id}
          onLine={onLine}
          openMenu={openMenu}
          onOpenMenu={setOpenMenu}
          flipped={flipped}
          onFlip={onFlip}
          fullscreenSupported={fullscreen.supported}
          isFullscreen={fullscreen.isFullscreen}
          onFullscreen={fullscreen.toggle}
          onShortcuts={() => setShortcutsOpen(true)}
        />

        {shortcutsOpen ? <ShortcutsOverlay onClose={() => setShortcutsOpen(false)} /> : null}
      </div>
    </div>
  );
}
