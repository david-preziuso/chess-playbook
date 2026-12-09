import { formatApproxShare, popularityTier, usageOf, usageShare } from "../../lib/usage.ts";

/** How often masters play an opening, in words. The approximate share is in the tooltip and for screen readers. */
export function PopularityLabel({ openingId, className }: { openingId: string; className?: string }) {
  const usage = usageOf(openingId);
  const share = formatApproxShare(usage);
  const tier = popularityTier(usageShare(usage));
  return (
    <span
      className={className ?? "text-xs text-muted"}
      title={`${share} of master games (Lichess masters database)`}
    >
      <PopularityBars tier={tier} />
      {tier}
      <span className="sr-only"> with masters, about {share.replace("≈", "")} of games</span>
    </span>
  );
}

const LEVEL = { "Very common": 4, Common: 3, Occasional: 2, Rare: 1 } as const;

/** Four small steps, filled to the tier: a quick visual of the label next to it. */
function PopularityBars({ tier }: { tier: keyof typeof LEVEL }) {
  return (
    <svg viewBox="0 0 14 10" className="mr-1.5 inline-block h-2.5 w-3.5 align-[-1px]" aria-hidden="true">
      {[0, 1, 2, 3].map((index) => (
        <rect
          key={index}
          x={index * 3.6}
          y={7 - index * 2}
          width="2.4"
          height={3 + index * 2}
          rx="0.6"
          fill="currentColor"
          opacity={index < LEVEL[tier] ? 0.9 : 0.25}
        />
      ))}
    </svg>
  );
}
