import { getOpening } from "../data/openings.ts";
import {
  PEAK_USAGE_ID,
  describeLines,
  formatApproxCount,
  formatApproxShare,
  formatSlice,
  popularityTier,
  usageBar,
  usageNote,
  usageOf,
  usageShare,
} from "../lib/usage.ts";
import { InfoTip } from "./InfoTip.tsx";

const PEAK_NAME = getOpening(PEAK_USAGE_ID)?.name ?? "most played opening";

/** The opening page's panel on how often masters play the opening. */
export function UsageStat({ openingId }: { openingId: string }) {
  const usage = usageOf(openingId);
  const share = formatApproxShare(usage);
  const width = `${usageBar(usage)}%`;
  const note = usageNote(usage, PEAK_NAME);

  return (
      <section className="rounded-2xl border border-line bg-panel p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="flex items-center gap-2 font-serif text-xl">
            How often it is played
            <InfoTip label="Where this number comes from" text={note} align="right" />
          </h2>
          <p className="text-right">
            <span className="block font-mono text-lg text-ink">{share}</span>
            <span className="text-xs text-muted">{popularityTier(usageShare(usage))}</span>
          </p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
          <div className="h-full min-w-[3px] rounded-full bg-ink-2" style={{ width }} />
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

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-panel-2 px-2 py-2">
      <dt className="label">{label}</dt>
      <dd className="mt-0.5 font-mono text-sm text-ink">{value}</dd>
    </div>
  );
}
