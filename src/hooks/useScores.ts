import { useEffect, useState } from "react";
import { readScores, subscribeScores, type ScoreMap } from "../lib/storage.ts";

export function usePracticeScores(): ScoreMap {
  const [scores, setScores] = useState<ScoreMap>(() => readScores());
  useEffect(() => subscribeScores(() => setScores(readScores())), []);
  return scores;
}
