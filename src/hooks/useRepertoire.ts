import { useCallback, useEffect, useMemo, useState } from "react";
import { openings } from "../data/openings.ts";
import { lineIds, type ProgressMap } from "../lib/repertoire.ts";
import {
  readProgress,
  readRepertoire,
  recordLinePracticed,
  subscribeProgress,
  subscribeRepertoire,
  toggleRepertoire,
} from "../lib/storage.ts";

const KNOWN_IDS = openings.map((opening) => opening.id);
export const KNOWN_LINES: Readonly<Record<string, readonly string[]>> = Object.fromEntries(
  openings.map((opening) => [opening.id, lineIds(opening)]),
);

/** The starred openings, shared by every component that shows a star. */
export function useRepertoire() {
  const [ids, setIds] = useState<string[]>(() => readRepertoire(KNOWN_IDS));
  useEffect(() => subscribeRepertoire(() => setIds(readRepertoire(KNOWN_IDS))), []);
  const set = useMemo(() => new Set(ids), [ids]);
  const toggle = useCallback((id: string) => {
    toggleRepertoire(id, KNOWN_IDS);
  }, []);
  return { ids, has: (id: string) => set.has(id), toggle };
}

export function useProgress(): ProgressMap {
  const [progress, setProgress] = useState<ProgressMap>(() => readProgress(KNOWN_LINES));
  useEffect(() => subscribeProgress(() => setProgress(readProgress(KNOWN_LINES))), []);
  return progress;
}

export function markLinePracticed(openingId: string, lineId: string): void {
  recordLinePracticed(openingId, lineId, KNOWN_LINES);
}
