import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { categoryById } from "../data/categories.ts";
import { openings, studyLines } from "../data/openings.ts";
import { useDemoPlayback } from "../hooks/useDemoPlayback.ts";
import { usePractice } from "../hooks/usePractice.ts";
import { useReducedMotion } from "../hooks/useReducedMotion.ts";
import { usePracticeScores } from "../hooks/useScores.ts";
import { useRepertoire } from "../hooks/useRepertoire.ts";
import { RepertoireStar } from "./ui/RepertoireStar.tsx";
import { cx } from "../lib/cx.ts";
import { positionAt } from "../lib/line.ts";
import { opposite, titleCase } from "../lib/notation.ts";
import { bestForOpening, readRate, secondsPerMove, writeLastOpening, writeRate, type SpeedRate } from "../lib/storage.ts";
import type { Opening } from "../types.ts";
import { Board } from "./Board.tsx";
import { DifficultyPill } from "./ui/DifficultyPill.tsx";
import { MoveList } from "./MoveList.tsx";
import { DemoPlayer } from "./player/DemoPlayer.tsx";
import { PracticeMode } from "./PracticeMode.tsx";
import { UsageStat } from "./UsageStat.tsx";

interface AutoplayState {
  autoplay?: boolean;
  /** True when the end screen's countdown opened this page, rather than the user. */
  byCountdown?: boolean;
}

function nextOpeningAfter(opening: Opening): Opening | null {
  const index = openings.findIndex((item) => item.id === opening.id);
  if (index < 0 || openings.length < 2) return null;
  return openings[(index + 1) % openings.length] ?? null;
}

/** What `?mode=practice&line=<id>` asks for, as from the Repertoire page's Practice button. */
function requestedStart(params: URLSearchParams, lineIds: readonly string[]) {
  const line = params.get("line");
  return {
    mode: params.get("mode") === "practice" ? ("practice" as const) : ("demo" as const),
    lineId: line && lineIds.includes(line) ? line : "main",
  };
}

export function OpeningDetail({ opening }: { opening: Opening }) {
  const lines = useMemo(() => studyLines(opening), [opening]);
  const [params, setParams] = useSearchParams();
  const start = requestedStart(params, lines.map((item) => item.id));
  const [lineId, setLineId] = useState(start.lineId);
  const [mode, setMode] = useState<"demo" | "practice">(start.mode);
  const repertoire = useRepertoire();
  const [flipped, setFlipped] = useState(false);
  const [rate, setRate] = useState<SpeedRate>(readRate);
  const reducedMotion = useReducedMotion();
  const navigate = useNavigate();
  const location = useLocation();
  // An opening the countdown moved on to is not one the user picked: it doesn't become
  // "Continue with…" in the library, and its own end screen doesn't count down again.
  const arrivedByCountdown = (location.state as AutoplayState | null)?.byCountdown === true;
  const [autoArrival, setAutoArrival] = useState(arrivedByCountdown);
  const [seenOpening, setSeenOpening] = useState(opening.id);
  if (seenOpening !== opening.id) {
    setSeenOpening(opening.id);
    setAutoArrival(arrivedByCountdown);
    setLineId(start.lineId);
    setMode(start.mode);
    setFlipped(false);
  }

  // The request is read once; drop it from the URL so a reload after switching modes doesn't jump back.
  const startRequested = params.has("mode") || params.has("line");
  useEffect(() => {
    if (!startRequested) return;
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.delete("mode");
        next.delete("line");
        return next;
      },
      { replace: true, state: location.state },
    );
  }, [startRequested, setParams, location.state]);
  const line = lines.find((item) => item.id === lineId) ??
    lines[0] ?? {
      id: "main",
      name: "Main line",
      moves: opening.moves,
      annotations: opening.annotations,
      arrows: opening.arrows,
    };
  const playback = useDemoPlayback({
    length: line.moves.length,
    secondsPerMove: secondsPerMove(rate),
    enabled: mode === "demo",
    resetKey: `${opening.id}::${line.id}`,
  });
  const practice = usePractice(opening.id, line.id, line.name, line.moves, opening.side, mode === "practice", lines);
  const scores = usePracticeScores();
  const best = bestForOpening(scores, opening.id);
  const category = categoryById(opening.category);
  const ply = mode === "demo" ? playback.ply : practice.ply;
  // Only the practice board reads this; the demo player derives its own position.
  const position = useMemo(() => positionAt(line.moves, ply), [line.moves, ply]);
  const markIndex = ply - 1;
  const annotation = markIndex >= 0 ? line.annotations?.[markIndex] : undefined;
  const arrows = markIndex >= 0 ? line.arrows?.[markIndex] : undefined;
  const orientation = flipped ? opposite(opening.side) : opening.side;
  const nextOpening = nextOpeningAfter(opening);

  const changeRate = useCallback((next: SpeedRate) => {
    setRate(next);
    writeRate(next);
  }, [setRate]);

  const goToNextOpening = useCallback(
    (byUser: boolean) => {
      if (!nextOpening) return;
      navigate(`/opening/${nextOpening.id}`, {
        state: { autoplay: true, byCountdown: !byUser } satisfies AutoplayState,
      });
    },
    [navigate, nextOpening],
  );

  // Arriving from the end screen's "Next" starts the new opening's demo at once.
  const autoplayRequested = (location.state as AutoplayState | null)?.autoplay === true;
  const { play } = playback;
  useEffect(() => {
    if (!autoplayRequested) return;
    play();
    navigate(location.pathname, { replace: true, state: null });
  }, [autoplayRequested, play, navigate, location.pathname]);

  useEffect(() => {
    if (!autoArrival) writeLastOpening(opening.id);
  }, [opening.id, autoArrival]);

  useEffect(() => {
    document.title = `${opening.name} · Chess Openings Cheat Sheet`;
    window.scrollTo(0, 0);
  }, [opening.id, opening.name]);

  return (
    <article className="space-y-6">
      <header className="max-w-3xl">
        <p className="label">{category.title}</p>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">{opening.name}</h1>
          <RepertoireStar
            variant="button"
            name={opening.name}
            starred={repertoire.has(opening.id)}
            onToggle={() => repertoire.toggle(opening.id)}
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <DifficultyPill difficulty={opening.difficulty} className="self-center" />
          <Meta>For {titleCase(opening.side)}</Meta>
          <Meta>{titleCase(opening.style)}</Meta>
          {best ? (
            <Meta>
              Best practice {best.correct}/{best.total}
            </Meta>
          ) : null}
          <span
            className="self-center px-1 font-mono text-xs text-muted"
            title="ECO code: this opening’s catalogue number in the Encyclopaedia of Chess Openings"
          >
            ECO {opening.eco}
          </span>
        </div>
        <p className="mt-4 text-base leading-relaxed text-ink/90">{opening.summary}</p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)]">
        <section className="space-y-4">
          <div className="mx-auto w-full max-w-[480px]">
            {mode === "demo" ? (
              <DemoPlayer
                key={opening.id}
                boardId={`demo-${opening.id}`}
                label={opening.name}
                line={line}
                lines={lines}
                onLine={setLineId}
                playback={playback}
                rate={rate}
                onRate={changeRate}
                orientation={orientation}
                flipped={flipped}
                onFlip={() => setFlipped((current) => !current)}
                nextOpeningName={nextOpening?.name ?? null}
                onNextOpening={goToNextOpening}
                countdownToNext={!autoArrival}
                onPractice={() => setMode("practice")}
                reducedMotion={reducedMotion}
              />
            ) : (
              <Board
                fen={position.fen}
                orientation={orientation}
                boardId={`demo-${opening.id}`}
                lastMove={position.last}
                arrows={arrows}
                hint={practice.hint ? practice.hint : null}
                interactive={practice.waitingForUser}
                onMove={practice.onDrop}
                animate={!reducedMotion}
                animationMs={reducedMotion ? 0 : 220}
                feedbackKey={practice.wrongTick}
                label={`${opening.name} board`}
              />
            )}
          </div>
          {mode === "practice" ? (
            <div className="min-h-16 rounded-xl border border-line bg-panel px-4 py-3" aria-live="polite">
              {ply === 0 ? (
                <p className="text-sm leading-relaxed text-muted">
                  You play {titleCase(opening.side)}. Drag a piece, or tap it and then tap its square, to play each move of the line.
                </p>
              ) : (
                <p className="font-serif text-lg leading-snug text-ink">
                  {annotation ?? "The line continues without a note on this move."}
                </p>
              )}
            </div>
          ) : null}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="grid grid-cols-2 rounded-full border border-line bg-panel p-1" role="group" aria-label="Mode">
              <ModeButton selected={mode === "demo"} onClick={() => setMode("demo")}>
                Watch
              </ModeButton>
              <ModeButton selected={mode === "practice"} onClick={() => setMode("practice")}>
                Practice
              </ModeButton>
            </div>
            {mode === "practice" ? (
              <button
                type="button"
                onClick={() => setFlipped((current) => !current)}
                aria-pressed={flipped}
                className="rounded-full border border-line bg-panel px-3 py-1.5 text-sm font-medium text-ink hover:border-brass"
              >
                Flip board
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setMode("practice")}
                className="inline-flex items-center gap-1.5 rounded-full border border-brass px-3.5 py-1.5 text-sm font-medium text-ink hover:bg-brass-soft"
              >
                Now you try: play {titleCase(opening.side)}’s moves
                <span aria-hidden="true">→</span>
              </button>
            )}
          </div>
          {mode === "demo" ? (
            <p className="text-xs text-muted pointer-coarse:hidden">
              Click the board to play or pause · press <kbd className="font-mono">?</kbd> for shortcuts
            </p>
          ) : null}
          {mode === "practice" ? (
            <PracticeMode
              side={opening.side}
              ply={practice.ply}
              waiting={practice.waitingForUser}
              done={practice.done}
              note={practice.note}
              alternative={practice.alternative}
              onSwitch={setLineId}
              correct={practice.correct}
              total={practice.total}
              saved={practice.saved}
              hintVisible={practice.hint?.ply === practice.ply}
              onHint={practice.requestHint}
              onRestart={practice.restart}
            />
          ) : null}
        </section>

        <aside className="space-y-5">
          <label className="label block">
            Line
            <select
              value={line.id}
              onChange={(event) => setLineId(event.target.value)}
              className="mt-1.5 w-full rounded-xl border border-line bg-panel px-3 py-2 font-sans text-sm normal-case tracking-normal text-ink"
            >
              {lines.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <div className="rounded-2xl border border-line bg-panel p-4">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 className="font-serif text-xl">Moves</h2>
              <span className="font-mono text-xs text-muted">
                {ply}/{line.moves.length}
              </span>
            </div>
            <MoveList
              moves={line.moves}
              ply={ply}
              revealed={mode === "demo" ? line.moves.length : ply}
              interactive={mode === "demo"}
              onSelect={playback.seek}
            />
            {mode === "demo" ? (
              <p className="mt-3 text-xs text-muted">Click a move to jump to that position.</p>
            ) : (
              <p className="mt-3 text-xs text-muted">Moves appear here as they are played.</p>
            )}
          </div>
          <section>
            <h2 className="font-serif text-xl">Key ideas</h2>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-ink">
              {opening.keyIdeas.map((idea) => (
                <li key={idea} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" aria-hidden="true" />
                  <span>{idea}</span>
                </li>
              ))}
            </ul>
          </section>
          {opening.traps && opening.traps.length > 0 ? (
            <section className="rounded-2xl border border-danger/30 bg-danger-soft p-4">
              <h2 className="font-serif text-xl text-danger">Traps and pitfalls</h2>
              <ul className="mt-2 space-y-3">
                {opening.traps.map((trap) => (
                  <li key={trap.name}>
                    <p className="text-sm font-medium text-ink">{trap.name}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink/90">{trap.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <UsageStat openingId={opening.id} />
        </aside>
      </div>
    </article>
  );
}

function Meta({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-panel px-2.5 py-1 text-xs text-muted">{children}</span>
  );
}

function ModeButton({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cx(
        "rounded-full px-4 py-1.5 text-sm font-medium",
        selected ? "bg-brass text-on-brass" : "text-muted hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}
