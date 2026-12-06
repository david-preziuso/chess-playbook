---
name: Chess Openings Cheat Sheet
description: A pocket repertoire of classical openings, lit like a chess club after hours.
colors:
  club-night: "#12140f"
  felt-panel: "#1c2018"
  felt-panel-raised: "#262b20"
  chalk-ink: "#f3eee6"
  smoke-muted: "#b7ad9f"
  baize-line: "#34392d"
  brass: "#e2b15a"
  on-brass: "#1c1408"
  good: "#b7d7a4"
  danger: "#f0a198"
  beginner: "#8fceab"
  intermediate: "#e2b15a"
  advanced: "#f0a3c0"
  parchment-bg: "#f3ecdf"
  parchment-panel: "#fffaf3"
  parchment-panel-raised: "#f4ecdf"
  walnut-ink: "#241c16"
  parchment-muted: "#6d6358"
  parchment-line: "#e4d5c2"
  brass-light: "#8d4b1f"
  good-light: "#1d6b45"
  danger-light: "#9a3b32"
  beginner-light: "#1d6b45"
  intermediate-light: "#8a5a12"
  advanced-light: "#8d3d62"
  board-light-square: "#f0d9b5"
  board-dark-square: "#b58863"
  board-frame: "#3d2b1f"
  player-scrim-surface: "#15130f"
  player-marker: "#f3d27a"
typography:
  display:
    fontFamily: "Fraunces, Iowan Old Style, Palatino, serif"
    fontSize: "3rem"
    fontWeight: 520
    lineHeight: 1.25
  headline:
    fontFamily: "Fraunces, Iowan Old Style, Palatino, serif"
    fontSize: "1.5rem"
    fontWeight: 520
    lineHeight: 1.25
  title:
    fontFamily: "Fraunces, Iowan Old Style, Palatino, serif"
    fontSize: "1.25rem"
    fontWeight: 520
    lineHeight: 1.25
  body:
    fontFamily: "Outfit, Avenir Next, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  body-lead:
    fontFamily: "Outfit, Avenir Next, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Outfit, Avenir Next, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    letterSpacing: "0.18em"
  notation:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.on-brass}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  button-outline:
    backgroundColor: "{colors.felt-panel}"
    textColor: "{colors.chalk-ink}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  segment-selected:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.on-brass}"
    rounded: "{rounded.full}"
    padding: "4px 6px"
  input-search:
    backgroundColor: "{colors.felt-panel}"
    textColor: "{colors.chalk-ink}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  chip-tag:
    textColor: "{colors.smoke-muted}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  card-opening:
    backgroundColor: "{colors.felt-panel}"
    rounded: "{rounded.xl}"
    padding: "12px"
  panel:
    backgroundColor: "{colors.felt-panel}"
    rounded: "{rounded.xl}"
    padding: "16px"
---

# Design System: Chess Openings Cheat Sheet

## Overview

**Creative North Star: "The Club Room"**

The app feels like a chess club after hours: dark felt, a lamp throwing warm light across one corner, a walnut board, brass fittings, and a book of openings open on the table. Dark is the default theme; a parchment light theme exists for daytime and for paper. A faint brass glow bleeds in from the top-left of every page (a 900×420px radial gradient at 22% accent) — the lamp.

Density is moderate and studious. Cards pack a mini board, notation, tags and a usage bar into a small footprint, but every element has room to breathe. Serif titles carry the voice of the opening book; a clean geometric sans does the work; monospace is reserved for anything that is chess notation or a number. The accent is rare: it marks what is selected, what is primary, and what is the brand — never decoration.

The board itself is the hero of every opening page, in classic tournament wood colors set in a dark walnut frame. The demo player overlays it with its own fixed dark controls, like a video player, so it looks identical in both themes.

**Key Characteristics:**
- Dark felt surfaces with warm chalk-white ink; parchment and walnut in light mode.
- Fraunces serif for names and section titles; Outfit for everything else; IBM Plex Mono for notation, ECO codes and counts.
- Brass as the single accent, used for selection, primary actions and the brand mark.
- Three difficulty colors (green, amber, rose) that always travel with a word.
- Pills and soft 16px cards with hairline borders; almost no shadow.
- A printable mode that strips the room away and leaves black ink on white paper.

## Colors

A warm, low-saturation palette of felt, parchment and walnut, with one brass accent and three difficulty hues. Every color is a CSS variable in `src/index.css`, redefined under `.dark` and again under `@media print`; components use the Tailwind names (`bg-canvas`, `bg-panel`, `bg-panel-2`, `text-ink`, `text-muted`, `border-line`, `bg-brass`, `text-on-brass`, `text-beginner`…), never hex.

### Primary
- **Brass** (dark: `brass`, light: `brass-light`): the brand mark tile, primary buttons (Print), the selected segment in every segmented control, the active sidebar row's border, focus rings (2px outline, 2px offset), eyebrow labels, key-idea bullets, and the hover color of card titles. Its soft form (`--accent-soft`, 16% dark / 12% light) fills active chips and the active sidebar row.
- **On Brass** (`on-brass`): text on a brass fill.

### Secondary
- **Difficulty — Beginner / Intermediate / Advanced** (`beginner`, `intermediate`, `advanced` and their `-light` pairs): each has a solid and a soft (14–16%) form. They color the left edge of opening cards (4px), the difficulty chip, the dot before a difficulty word, and the selected difficulty segment (soft fill + text + 1px ring in the same color). Intermediate deliberately shares the brass hue in dark mode.
- **Good** (`good`): practice scores and correct answers.
- **Danger** (`danger`): the Traps and pitfalls panel (30% border, soft fill, danger heading) and wrong-move feedback.

### Neutral
- **Club Night** (`club-night`) / **Parchment** (`parchment-bg`): the page canvas.
- **Felt Panel** (`felt-panel`) / **Parchment Panel** (`parchment-panel`): cards, panels, inputs, segmented-control tracks.
- **Felt Panel Raised** (`felt-panel-raised`) / (`parchment-panel-raised`): hover fill for rows and segments.
- **Chalk Ink** (`chalk-ink`) / **Walnut Ink** (`walnut-ink`): all body and heading text; secondary text uses ink at 80–90% opacity.
- **Smoke** (`smoke-muted`) / (`parchment-muted`): meta text, labels, counts, placeholders.
- **Baize Line** (`baize-line`) / (`parchment-line`): every hairline border and divider.

### Board and player (fixed in both themes)
- **Board squares** (`board-light-square`, `board-dark-square`) inside a **walnut frame** (`board-frame`). Last move: gold `rgba(214,168,60, .55 / .9)` on from/to squares. Hint and drop target: green `rgba(56,148,84, …)`.
- **Player** colors (`player-scrim-surface`, `player-marker`, plus brass `#e2b15a`/`#e8bf70`) never change with the theme because the controls always sit on a black gradient scrim.

### Named Rules
**The One Lamp Rule.** Brass marks selection, primary action or the brand, and nothing else. If two brass things on a screen are not both "selected" or "primary", one of them is wrong.

**The Named Token Rule.** Never write a hex in a component for a themed color; use the Tailwind name so dark, light and print all follow. The only hex values in components are the board, the player and the white/black side discs.

**The Word With the Color Rule.** Difficulty color always appears next to its word (chip, legend, dot + label). Color alone never carries the meaning.

## Typography

**Display Font:** Fraunces (with Iowan Old Style, Palatino, serif), loaded at 520 and 640
**Body Font:** Outfit (with Avenir Next, Segoe UI, sans-serif), 400 / 500 / 600
**Label/Mono Font:** IBM Plex Mono (with ui-monospace), 400 / 500

**Character:** Fraunces gives each opening a name worth printing in a book; Outfit stays out of the way; Plex Mono makes notation read like a scoresheet.

### Hierarchy
- **Display** (Fraunces, 2.25rem → 3rem at `sm`, leading-tight): the opening name on its page. One per page.
- **Headline** (Fraunces, 1.5rem): family headings in the Library ("1.e4").
- **Title** (Fraunces, 1.25rem, leading-tight): card names, panel headings (Moves, Key ideas, Traps and pitfalls), the caption line in the player area (1.125rem).
- **Body** (Outfit 400, 0.875rem, leading-relaxed): ideas, trap descriptions, help text. The opening summary uses 1rem at 90% ink, capped at `max-w-3xl`.
- **Small body** (Outfit, 0.75rem, leading-snug): the one-line summary lead on cards.
- **Label** (Outfit 500, 0.625–0.75rem, uppercase, tracking 0.14–0.18em): eyebrows ("1.E4 · OPEN GAMES"), filter group names, the "Cheat sheet" subtitle. Brass when it's an eyebrow, muted when it labels a control.
- **Notation** (IBM Plex Mono, 11px, tabular figures in the player): moves, ECO codes, counts ("25 of 25"), usage percentages, scores, timecodes.

### Named Rules
**The Scoresheet Rule.** Anything a player could write on a scoresheet — moves, ECO codes, counts, percentages, times — is set in Plex Mono. Prose never is.

**The One Book Title Rule.** Fraunces is for names and section titles only; never for body copy, buttons or labels.

## Layout

- **Container:** `max-w-6xl` (72rem) centered with 16px side padding; the sticky header uses the same width.
- **Library:** a sticky filter/view bar under the header (`top-[61px]`, backdrop-blurred canvas at 90%), then family sections ("1.e4", "1.d4", "Flank") with category sub-headings (uppercase label + one-line description). Cards sit in a 3-column grid on desktop; the Sheet view packs 4–5 compact cards per row.
- **Opening page:** a left sidebar (filters panel + the grouped opening list) beside the article. The article's main grid is `minmax(0,1fr)` + `minmax(280px,360px)`: board column (board capped at 480px) and an aside with the line picker, Moves, Key ideas and Traps.
- **Rhythm:** a 4px base. Card padding 12px, panel padding 16px, gaps of 6–8px inside controls, 16–24px between blocks (`space-y-4`, `space-y-6`, `gap-6`).
- **Responsive:** filter segments collapse behind a "Filters" pill below `md`; the player uses container queries (`@sm`, `@md`) to drop the readout and shortcut button on narrow boards.
- **Print:** 10mm page margins, ~6 openings per page, `.cheat-card` never splits across pages; header, filters and sticky bar disappear (`.no-print`), unpicked cards get `print:hidden`.

## Elevation & Depth

Depth comes from tone, not shadow. The canvas is the darkest layer, panels one step lighter, raised/hover fills one step lighter again, all separated by 1px hairlines. Shadows appear only where an object physically sits above the table.

### Shadow Vocabulary
- **Card rest** (`shadow-sm`): opening cards, barely there.
- **Board** (`shadow-lg` at black/25): the walnut board frame.
- **Floating** (`shadow-lg`/`shadow-xl` on black): player menus, popovers, the shortcuts overlay, the play button.
- **Lift on hover:** cards translate up 2px (`-translate-y-0.5`) and their border turns brass; no shadow growth.

### Named Rules
**The Felt Table Rule.** Surfaces are flat and tonal. A shadow means "this is an object on the table" (board, popover), never "this is important".

## Shapes

Round, soft and unfussy. Every interactive control is a full pill: buttons, segmented controls and their options, search, chips, tags. Containers use 16px corners (cards, panels, the traps box), 12px for the line select, compact filter tracks and the caption box, 8px for sidebar rows, 6px for the board frame. Borders are 1px hairlines in the line color; the one heavy stroke is the 4px difficulty edge on the left of each card.

## Components

**Quiet and tactile.** Pill controls, thin lines, the accent only on what's selected. Controls invite a click without shouting.

### Buttons
- **Shape:** full pill (9999px).
- **Primary:** brass fill, on-brass text, 14px × 6px, 0.875rem Outfit 500, optional 14px leading icon. Used sparingly (Print).
- **Outline:** panel fill, 1px line border, ink text; border turns brass on hover.
- **Text link:** brass, 0.75rem, 500, underline on hover ("Clear filters").
- **Focus:** global 2px brass outline, 2px offset.

### Segmented controls
- **Style:** a pill track (panel fill, 1px line border, 2px inner padding) with an inline uppercase micro-label, holding pill options.
- **State:** selected = brass fill; difficulty options select to their soft color + 1px ring; the Color filter selects to a literal white or black disc. Unselected options hover to the raised panel fill. Every option is a real `button` with `aria-pressed`.

### Chips
- **Tag** (style, side; the ECO code on the opening page is plain muted mono after the tags): 1px line border, muted text, 0.6875–0.75rem, pill.
- **Difficulty:** soft fill, 50% border, solid text in the difficulty color, 500 weight.
- **Active filter:** brass-soft fill, brass/50 border, ink text, trailing × — removes itself on click.

### Cards / Containers
- **Opening card:** panel fill, 16px corners, 1px line border plus a 4px left edge in the difficulty color, 12px padding, `shadow-sm`. Top row: 108px mini board + ECO (muted mono, quiet on purpose: beginners don't need it), side disc, serif name, tags. Then the first moves in mono, one-line summary, and the master-usage bar pinned to the bottom. The whole card is the link (stretched `::after`); hover lifts 2px, turns the title and outer border brass, and replays the mini board's moves.
- **Panel:** panel fill, 16px corners, 1px line border, 16px padding (Moves, filters panel).
- **Traps panel:** danger-soft fill with a 30% danger border; serif heading in danger.

### Inputs / Fields
- **Search:** pill, panel fill, 1px line border, 14px search icon in muted; border turns brass on focus-within. Placeholder in muted at 80%.
- **Select:** 12px corners, panel fill, line border, 0.875rem.

### Navigation
- **Header:** sticky, canvas at 85% with backdrop blur, bottom hairline. A 36px brass tile with the ♞ glyph, then "Chess Openings" in Fraunces with "CHEAT SHEET" as a tracked label beneath. Right side: a "Library" pill link and a round theme toggle (36px, panel fill, line border, brass on hover).
- **Sidebar rows:** 8px corners; active row gets a brass border and brass-soft fill with `aria-current="page"`; others hover to the raised panel fill.

### Demo player (signature)
A video-style player over the board: a black gradient scrim rising from the bottom (black/90 → transparent over 144px), white controls, a brass timeline with ply ticks and gold chapter markers (`player-marker`), a hover preview of the position, a big brass round play button, captions as subtitles, and an end screen with replay / practise / next-opening countdown ring. Controls fade while playing (`player-fade` 250ms) and menus pop in (`player-pop` 160ms, 6px rise).

### Start here panel
The Library's first block for new players: one panel (16px corners, line border, panel fill) with a serif headline, one sentence on how to study, a quiet "Hide this" text button, and the beginner openings as sidebar-style rows under plain "As White" / "As Black" labels. Shown only in the Cards view with no filters active; never printed.

### Practice board
In practice the board accepts drag or tap-to-move. A tapped piece gets a 4px inset gold outline (`rgba(214,168,60,0.95)`) until the move is played or the piece is tapped again.

### Mini board
A tiny key-position board with its own square colors, used on cards and the sheet. On hover it replays the line, each piece easing over 300ms (`cubic-bezier(0.2, 0.7, 0.3, 1)`).

## Do's and Don'ts

### Do:
- **Do** use the Tailwind color names (`bg-panel`, `text-ink`, `border-line`, `bg-brass`) so dark, light and print themes all follow.
- **Do** set moves, ECO codes, counts, percentages and times in IBM Plex Mono.
- **Do** put a difficulty word next to every difficulty color (chip, dot + label, legend).
- **Do** make every new control a pill with a 1px line border, and select it with brass.
- **Do** check anything on the Sheet view in print preview: white background, no chrome, cards that don't split.
- **Do** give every animation a `prefers-reduced-motion` fallback, as the shake, flash, fade, pop and mini-board transitions already have.

### Don't:
- **Don't** use brass for decoration, large fills or body text; it marks selection, primary action and the brand only.
- **Don't** use Fraunces for body copy, buttons or labels.
- **Don't** add shadows to show importance; depth is tonal, and shadows are for objects on the table.
- **Don't** theme the board or the player overlay; their colors are fixed in both themes.
- **Don't** hard-code hex values in components for themed colors.
