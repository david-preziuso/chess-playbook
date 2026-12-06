import { useCallback, useEffect, useState } from "react";
import { openings } from "../data/openings.ts";
import { readPrintPicks, writePrintPicks } from "../lib/storage.ts";

const KNOWN_IDS = openings.map((opening) => opening.id);

/** The openings picked for the printed sheet, remembered between visits. `toggle` and `clear` keep one identity. */
export function usePrintPicks() {
  const [picks, setPicks] = useState<ReadonlySet<string>>(() => new Set(readPrintPicks(KNOWN_IDS)));

  useEffect(() => writePrintPicks([...picks]), [picks]);

  const toggle = useCallback((id: string) => {
    setPicks((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const clear = useCallback(() => setPicks(new Set()), []);

  return { picks, toggle, clear };
}
