import { cx } from "../../lib/cx.ts";
import type { Side } from "../../types.ts";

/** A white or black disc, the color an opening is played by. Decorative: always pair it with a word. */
export function SideDot({ side, className }: { side: Side; className?: string }) {
  return (
    <span
      className={cx(
        "inline-block h-2.5 w-2.5 shrink-0 rounded-full border",
        side === "white" ? "border-ink/40 bg-[#f4efe6]" : "border-ink/40 bg-[#1a1612] dark:border-ink/50",
        className,
      )}
      aria-hidden="true"
    />
  );
}
