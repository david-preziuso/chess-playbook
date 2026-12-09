import type { ReactNode } from "react";
import { cx } from "../../lib/cx.ts";

/** A small rounded label. Neutral by default; pass a tone class for a colored one. */
export function Pill({ children, className, title }: { children: ReactNode; className?: string; title?: string }) {
  return (
    <span
      title={title}
      className={cx(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium leading-4",
        className ?? "bg-panel-2 text-ink-2",
      )}
    >
      {children}
    </span>
  );
}
