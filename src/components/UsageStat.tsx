import { getOpening } from "../data/openings.ts";
import {
  PEAK_USAGE_ID,
  describeLines,
  formatApproxCount,
  formatApproxShare,
  formatSlice,
  usageBar,
  usageNote,
  usageOf,
} from "../lib/usage.ts";
import { InfoTip } from "./InfoTip.tsx";

const PEAK_NAME = getOpening(PEAK_USAGE_ID)?.name ?? "most played opening";

export function UsageStat({ openingId, variant = "card" }: { openingId: string; variant?: "card" | "detail" }) {
  const usage = usageOf(openingId);
  const share = formatApproxShare(usage);
  const width = `${usageBar(usage)}%`;
  const note = usageNote(usage, PEAK_NAME);

  if (variant === "detail") {
    return (
      <section className="rounded-2xl border border-line bg-panel p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="flex items-center gap-2 font-serif text-xl">
            How often it is played
            <InfoTip label="Where this number comes from" text={note} align="left" />
          </h2>
          <p className="font-mono text-lg text-brass">{share}</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
          <div className="h-full min-w-[3px] rounded-full bg-brass" style={{ width }} />
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink">
          Roughly {share.replace("≈", "")} of master games reach this opening,{" "}
          {usage.lines.length > 1 ? "counting the positions after " : "the position after "}
          {describeLines(usage)}. That is about {formatApproxCount(usage.games)} games.
        </p>
        <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
          <Result label="White wins" value={formatSlice(usage.white, usage.games)} />
          <Result label="Draws" value={formatSlice(usage.draws, usage.games)} />
          <Result label="Black wins" value={formatSlice(usage.black, usage.games)} />
        </dl>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Approximate, from the Lichess masters database. The bar is relative to the most played opening on this sheet.
        </p>
      </section>
    );
  }

  return (
    <span className="block">
      <span className="flex items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1.5 text-muted">
          Master games, approx.
          <InfoTip label="Where the master games figure comes from" text={note} align="left" />
        </span>
        <span className="font-mono text-ink">{share}</span>
      </span>
      <span className="mt-1 block h-1 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
        <span className="block h-full min-w-[3px] rounded-full bg-brass" style={{ width }} />
      </span>
    </span>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-panel-2 px-2 py-2">
      <dt className="text-[11px] uppercase tracking-[0.14em] text-muted">{label}</dt>
      <dd className="mt-0.5 font-mono text-sm text-ink">{value}</dd>
    </div>
  );
}
