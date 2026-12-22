import { useCallback, useEffect, useMemo, useState } from "react";
import { gradeMove, peekMove } from "../lib/line.ts";
import { countUserMoves, formatPly, isUserPly } from "../lib/notation.ts";
import { recordScore, scoreKey, type PracticeScore } from "../lib/storage.ts";
import type { Side, StudyLine } from "../types.ts";
import { markLinePracticed } from "./useRepertoire.ts";

export interface PracticeHint {
  ply: number;
  from: string;
  to: string;
  san: string;
}

export function usePractice(
  openingId: string,
  lineId: string,
  lineName: string,
  moves: readonly string[],
  side: Side,
  enabled: boolean,
  lines: readonly StudyLine[] = [],
) {
  const [ply, setPly] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [misses, setMisses] = useState<ReadonlySet<number>>(() => new Set());
  const [hint, setHint] = useState<PracticeHint | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [alternative, setAlternative] = useState<StudyLine | null>(null);
  const [wrongTick, setWrongTick] = useState(0);
  const [saved, setSaved] = useState<PracticeScore | null>(null);
  const signature = `${openingId}::${lineName}::${moves.join(" ")}`;
  const [trackedLine, setTrackedLine] = useState(signature);
  const total = useMemo(() => countUserMoves(moves, side), [moves, side]);

  if (trackedLine !== signature) {
    setTrackedLine(signature);
    setPly(0);
    setCorrect(0);
    setMisses(new Set());
    setHint(null);
    setAlternative(null);
    setNote(null);
    setSaved(null);
  }

  const restart = useCallback(() => {
    setPly(0);
    setCorrect(0);
    setMisses(new Set());
    setHint(null);
    setAlternative(null);
    setNote(null);
    setSaved(null);
  }, []);

  /** The line is over: save the score, and count the line as practiced if every move was right first time. */
  const finish = useCallback(
    (finalCorrect: number) => {
      setSaved(recordScore(scoreKey(openingId, lineName), finalCorrect, total));
      if (total > 0 && finalCorrect === total) markLinePracticed(openingId, lineId);
    },
    [openingId, lineId, lineName, total],
  );

  const done = ply >= moves.length;
  const waitingForUser = !done && isUserPly(ply, side);

  useEffect(() => {
    if (!enabled || done || waitingForUser) return;
    const timer = window.setTimeout(() => {
      setPly((current) => current + 1);
      setHint(null);
      if (ply + 1 >= moves.length) finish(correct);
    }, 420);
    return () => window.clearTimeout(timer);
  }, [enabled, done, waitingForUser, ply, moves.length, correct, finish]);

  const onDrop = useCallback(
    (from: string, to: string) => {
      if (!enabled || !waitingForUser) return false;
      const grade = gradeMove(moves, ply, from, to);
      if (grade === "illegal") return false;
      if (grade === "wrong") {
        setMisses((current) => {
          const next = new Set(current);
          next.add(ply);
          return next;
        });
        const branch = lines.find((candidate) => {
          if (candidate.id === lineId || candidate.moves.length <= ply) return false;
          if (!moves.slice(0, ply).every((move, index) => candidate.moves[index] === move)) return false;
          const next = peekMove(candidate.moves, ply);
          return next?.from === from && next.to === to;
        });
        setAlternative(branch ?? null);
        if (branch) {
          setNote(`${formatPly(branch.moves, ply)} also appears in “${branch.name}”. Try again here or start that line.`);
        } else {
          setWrongTick((tick) => tick + 1);
          setNote("That’s not the move in this line. Try again, or use Hint.");
        }
        return false;
      }
      const firstTry = !misses.has(ply) && hint?.ply !== ply;
      const nextCorrect = firstTry ? correct + 1 : correct;
      if (firstTry) setCorrect(nextCorrect);
      setHint(null);
      setAlternative(null);
      setNote(null);
      const nextPly = ply + 1;
      setPly(nextPly);
      if (nextPly >= moves.length) finish(nextCorrect);
      return true;
    },
    [enabled, waitingForUser, moves, lines, lineId, ply, misses, hint, correct, finish],
  );

  const requestHint = useCallback(() => {
    if (!waitingForUser) return;
    const move = peekMove(moves, ply);
    if (!move) return;
    setAlternative(null);
    setHint({ ply, from: move.from, to: move.to, san: move.san });
    setNote(`Hint: ${formatPly(moves, ply)}`);
  }, [waitingForUser, moves, ply]);

  return {
    ply,
    correct,
    total,
    done,
    waitingForUser,
    note,
    hint,
    alternative,
    wrongTick,
    saved,
    onDrop,
    requestHint,
    restart,
  };
}
