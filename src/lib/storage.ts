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
const SPEED_KEY = "cocs-demo-speed";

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

export function readSpeed(): number {
  if (!canStore()) return 1;
  const value = Number(localStorage.getItem(SPEED_KEY));
  if (!Number.isFinite(value)) return 1;
  return Math.min(3, Math.max(0.5, value));
}

export function writeSpeed(seconds: number): void {
  if (!canStore()) return;
  localStorage.setItem(SPEED_KEY, String(seconds));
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

export function bestForOpening(
  scores: ScoreMap,
  id: string,
): { correct: number; total: number } | null {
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
