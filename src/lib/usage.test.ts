import { describe, expect, it } from "vitest";
import { openings } from "../data/openings.ts";
import { popularityTier, usageOf, usageShare } from "./usage.ts";

describe("popularityTier", () => {
  it("puts shares on the right side of each threshold", () => {
    expect(popularityTier(0.04)).toBe("Very common");
    expect(popularityTier(0.0399)).toBe("Common");
    expect(popularityTier(0.015)).toBe("Common");
    expect(popularityTier(0.0149)).toBe("Occasional");
    expect(popularityTier(0.006)).toBe("Occasional");
    expect(popularityTier(0.0059)).toBe("Rare");
    expect(popularityTier(0)).toBe("Rare");
  });

  it("labels the library's openings with every tier", () => {
    const tiers = new Set(openings.map((opening) => popularityTier(usageShare(usageOf(opening.id)))));
    expect([...tiers].sort()).toEqual(["Common", "Occasional", "Rare", "Very common"]);
  });
});
