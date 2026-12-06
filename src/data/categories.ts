import type { CategoryId } from "../types.ts";

export type FamilyId = "e4" | "d4" | "flank";

export interface Family {
  id: FamilyId;
  title: string;
  /** What the first move means, in words a beginner can follow. */
  blurb: string;
}

export const FAMILIES: readonly Family[] = [
  { id: "e4", title: "1.e4", blurb: "White opens by moving the king’s pawn two squares." },
  { id: "d4", title: "1.d4", blurb: "White opens by moving the queen’s pawn two squares." },
  {
    id: "flank",
    title: "Flank",
    blurb: "White opens from the side, usually with c4 or Nf3, and fights for the center from a distance.",
  },
];

export function familySectionId(family: FamilyId): string {
  return `section-${family}`;
}

export interface Category {
  id: CategoryId;
  title: string;
  blurb: string;
}

export const CATEGORY_FAMILY: Record<CategoryId, FamilyId> = {
  open: "e4",
  "semi-open": "e4",
  closed: "d4",
  indian: "d4",
  flank: "flank",
};

export const CATEGORIES: readonly Category[] = [
  {
    id: "open",
    title: "1.e4 · Open games",
    blurb: "Both pawns step to the fourth rank. The pieces come out swinging.",
  },
  {
    id: "semi-open",
    title: "1.e4 · Semi-open games",
    blurb: "Black declines 1...e5 and picks a fight on other squares.",
  },
  {
    id: "closed",
    title: "1.d4 · Closed games",
    blurb: "Queen's pawn structures, from the gambit to the London and the Dutch.",
  },
  {
    id: "indian",
    title: "1.d4 · Indian defenses",
    blurb: "Hypermodern answers: a fianchetto, or a pin on the c3-knight.",
  },
  {
    id: "flank",
    title: "Flank openings",
    blurb: "White starts with 1.c4 or 1.Nf3 and strikes the center from the side.",
  },
];

export function categoryById(id: CategoryId): Category {
  const found = CATEGORIES.find((category) => category.id === id);
  if (!found) {
    return { id, title: id, blurb: "" };
  }
  return found;
}

/** A category title without its first-move prefix ("1.e4 · Open games" → "Open games"), for use under a family heading. */
export function shortCategoryTitle(title: string): string {
  return title.replace(/^1\.[a-h][1-8] · /, "");
}
