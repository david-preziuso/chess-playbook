import { useCallback, useState } from "react";
import { openings } from "../data/openings.ts";
import { cleanPicks } from "../lib/printPicks.ts";
import { readPrintPicks, writePrintPicks } from "../lib/storage.ts";

const KNOWN_IDS = openings.map((opening) => opening.id);

/** The openings picked for the printed sheet, remembered between visits. */
export function usePrintPicks() {
  const [picks, setPicks] = useState<Set<string>>(() => new Set(cleanPicks(readPrintPicks(), KNOWN_IDS)));

  const update = useCallback((next: Set<string>) => {
    setPicks(next);
    writePrintPicks(KNOWN_IDS.filter((id) => next.has(id)));
  }, []);

  const toggle = useCallback(
    (id: string) => {
      const next = new Set(picks);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      update(next);
    },
    [picks, update],
  );

  const clear = useCallback(() => update(new Set()), [update]);

  return { picks, toggle, clear };
}
