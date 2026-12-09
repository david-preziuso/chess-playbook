import { titleCase } from "../../lib/notation.ts";
import type { Side } from "../../types.ts";
import { Pill } from "./Pill.tsx";
import { SideDot } from "./SideDot.tsx";

export function SidePill({ side }: { side: Side }) {
  return (
    <Pill title={`Played by ${titleCase(side)}`}>
      <SideDot side={side} />
      {titleCase(side)}
    </Pill>
  );
}
