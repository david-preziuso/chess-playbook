import { cleanPicks } from "./printPicks.ts";
import { cleanProgress, cleanRepertoire, toggleId, withLinePracticed, type ProgressMap } from "./repertoire.ts";

export interface PracticeScore {
  correct: number;
  total: number;
  bestCorrect: number;
  bestTotal: number;
  attempts: number;
}

export type ScoreMap = Record<string, PracticeScore>;

const THEME_KEY = "cocs-theme";
const LAST_KEY = "cocs-last-opening";
const SCORES_KEY = "cocs-practice-scores";
const RATE_KEY = "cocs-demo-rate";
const CAPTIONS_KEY = "cocs-demo-captions";
const AUTOPLAY_NEXT_KEY = "cocs-autoplay-next";
const PRINT_PICKS_KEY = "cocs-print-picks";
const START_HIDDEN_KEY = "cocs-start-hidden";

export type ThemeName = "dark" | "light";

const listeners = new Set<() => void>();

function canStore(): boolean {
  return typeof localStorage !== "undefined";
}

export function subscribeScores(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emitScores(): void {
  for (const listener of listeners) listener();
}

export function readTheme(): ThemeName {
  if (!canStore()) return "dark";
  return localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
}

export function writeTheme(theme: ThemeName): void {
  if (!canStore()) return;
  localStorage.setItem(THEME_KEY, theme);
}

export function readLastOpening(): string | null {
  if (!canStore()) return null;
  return localStorage.getItem(LAST_KEY);
}

export function writeLastOpening(id: string): void {
  if (!canStore()) return;
  localStorage.setItem(LAST_KEY, id);
}

/** Demo playback rates, as on a video player. 1x is BASE_SECONDS_PER_MOVE per move. */
export const SPEED_RATES = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;
export type SpeedRate = (typeof SPEED_RATES)[number];
export const BASE_SECONDS_PER_MOVE = 1.5;

export function secondsPerMove(rate: number): number {
  return BASE_SECONDS_PER_MOVE / rate;
}

function isRate(value: number): value is SpeedRate {
  return (SPEED_RATES as readonly number[]).includes(value);
}

export function readRate(): SpeedRate {
  if (!canStore()) return 1;
  const value = Number(localStorage.getItem(RATE_KEY));
  return isRate(value) ? value : 1;
}

export function writeRate(rate: SpeedRate): void {
  if (!canStore()) return;
  localStorage.setItem(RATE_KEY, String(rate));
}

export function readCaptions(): boolean {
  if (!canStore()) return true;
  return localStorage.getItem(CAPTIONS_KEY) !== "off";
}

export function writeCaptions(on: boolean): void {
  if (!canStore()) return;
  localStorage.setItem(CAPTIONS_KEY, on ? "on" : "off");
}

export function readStartHidden(): boolean {
  if (!canStore()) return false;
  return localStorage.getItem(START_HIDDEN_KEY) === "on";
}

export function writeStartHidden(hidden: boolean): void {
  if (!canStore()) return;
  if (hidden) localStorage.setItem(START_HIDDEN_KEY, "on");
  else localStorage.removeItem(START_HIDDEN_KEY);
}

export function readAutoplayNext(): boolean {
  if (!canStore()) return true;
  return localStorage.getItem(AUTOPLAY_NEXT_KEY) !== "off";
}

export function writeAutoplayNext(on: boolean): void {
  if (!canStore()) return;
  localStorage.setItem(AUTOPLAY_NEXT_KEY, on ? "on" : "off");
}

/** Opening ids picked for printing: only ids in `knownIds`, in their order, without duplicates. */
export function readPrintPicks(knownIds: readonly string[]): string[] {
  if (!canStore()) return [];
  try {
    return cleanPicks(JSON.parse(localStorage.getItem(PRINT_PICKS_KEY) ?? "[]"), knownIds);
  } catch {
    return [];
  }
}

export function writePrintPicks(ids: readonly string[]): void {
  if (!canStore()) return;
  localStorage.setItem(PRINT_PICKS_KEY, JSON.stringify(ids));
}

export function scoreKey(openingId: string, lineName: string): string {
  return `${openingId}::${lineName}`;
}

function isScore(value: unknown): value is PracticeScore {
  if (!value || typeof value !== "object") return false;
  const score = value as Record<string, unknown>;
  return (
    typeof score.correct === "number" &&
    typeof score.total === "number" &&
    typeof score.bestCorrect === "number" &&
    typeof score.bestTotal === "number" &&
    typeof score.attempts === "number"
  );
}

export function readScores(): ScoreMap {
  if (!canStore()) return {};
  try {
    const raw = localStorage.getItem(SCORES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    const scores: ScoreMap = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (isScore(value)) scores[key] = value;
    }
    return scores;
  } catch {
    return {};
  }
}

function writeScores(scores: ScoreMap): void {
  if (!canStore()) return;
  localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  emitScores();
}

function isBetter(correct: number, total: number, bestCorrect: number, bestTotal: number): boolean {
  if (total <= 0) return false;
  if (bestTotal <= 0) return true;
  const next = correct / total;
  const previous = bestCorrect / bestTotal;
  return next > previous || (next === previous && correct > bestCorrect);
}

export function recordScore(key: string, correct: number, total: number): PracticeScore {
  const scores = readScores();
  const previous = scores[key];
  const next: PracticeScore = previous
    ? {
        correct,
        total,
        attempts: previous.attempts + 1,
        bestCorrect: previous.bestCorrect,
        bestTotal: previous.bestTotal,
      }
    : { correct, total, attempts: 1, bestCorrect: correct, bestTotal: total };
  if (!previous || isBetter(correct, total, previous.bestCorrect, previous.bestTotal)) {
    next.bestCorrect = correct;
    next.bestTotal = total;
  }
  scores[key] = next;
  writeScores(scores);
  return next;
}

export interface BestScore {
  correct: number;
  total: number;
}

export function bestForOpening(scores: ScoreMap, id: string): BestScore | null {
  const prefix = `${id}::`;
  let best: { correct: number; total: number; ratio: number } | null = null;
  for (const [key, score] of Object.entries(scores)) {
    if (!key.startsWith(prefix) || score.bestTotal <= 0) continue;
    const ratio = score.bestCorrect / score.bestTotal;
    if (!best || ratio > best.ratio || (ratio === best.ratio && score.bestCorrect > best.correct)) {
      best = { correct: score.bestCorrect, total: score.bestTotal, ratio };
    }
  }
  return best ? { correct: best.correct, total: best.total } : null;
}

// Repertoire and practice progress. Every access is wrapped: a full or blocked
// localStorage must never break the page, it only means nothing is remembered.

const REPERTOIRE_KEY = "cocs-repertoire";
const PROGRESS_KEY = "cocs-progress";

function readJson(key: string): unknown {
  if (!canStore()) return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as unknown) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  if (!canStore()) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is full or blocked: keep going without saving.
  }
}

const repertoireListeners = new Set<() => void>();
const progressListeners = new Set<() => void>();

export function subscribeRepertoire(listener: () => void): () => void {
  repertoireListeners.add(listener);
  return () => repertoireListeners.delete(listener);
}

export function subscribeProgress(listener: () => void): () => void {
  progressListeners.add(listener);
  return () => progressListeners.delete(listener);
}

/** Opening ids in the repertoire, in the order they were added. */
export function readRepertoire(knownIds: readonly string[]): string[] {
  return cleanRepertoire(readJson(REPERTOIRE_KEY), knownIds);
}

export function toggleRepertoire(id: string, knownIds: readonly string[]): string[] {
  const next = toggleId(readRepertoire(knownIds), id);
  writeJson(REPERTOIRE_KEY, next);
  for (const listener of repertoireListeners) listener();
  return next;
}

export function readProgress(knownLines: Readonly<Record<string, readonly string[]>>): ProgressMap {
  return cleanProgress(readJson(PROGRESS_KEY), knownLines);
}

/** Remember that a line was just finished without a mistake. */
export function recordLinePracticed(
  openingId: string,
  lineId: string,
  knownLines: Readonly<Record<string, readonly string[]>>,
  when: Date = new Date(),
): void {
  writeJson(PROGRESS_KEY, withLinePracticed(readProgress(knownLines), openingId, lineId, when));
  for (const listener of progressListeners) listener();
}
