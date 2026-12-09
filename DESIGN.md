---
name: Chess Openings Cheat Sheet
description: A pocket repertoire of classical openings, lit like a chess club after hours.
colors:
  club-night: "#12140f"
  felt-panel: "#1a1d16"
  felt-panel-raised: "#22261d"
  felt-panel-hover: "#2b3025"
  chalk-ink: "#f3eee6"
  chalk-ink-2: "#d9d2c7"
  smoke-muted: "#aca294"
  baize-line: "#31362a"
  baize-line-strong: "#4a5240"
  brass: "#e2b15a"
  on-brass: "#1c1408"
  focus: "#e8c171"
  good: "#9fd08a"
  danger: "#f0a198"
  beginner: "#8fceab"
  intermediate: "#7cc4d8"
  advanced: "#eea3b4"
  parchment-bg: "#f3ecdf"
  parchment-panel: "#fffaf3"
  parchment-panel-raised: "#f6efe3"
  parchment-panel-hover: "#ece2d2"
  walnut-ink: "#241c16"
  walnut-ink-2: "#43382e"
  parchment-muted: "#655b50"
  parchment-line: "#e4d5c2"
  parchment-line-strong: "#c7b399"
  brass-light: "#8d4b1f"
  focus-light: "#b8661f"
  good-light: "#1d6b45"
  danger-light: "#9a3b32"
  beginner-light: "#1d6b45"
  intermediate-light: "#1d6479"
  advanced-light: "#983852"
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
  filter-chip-set:
    backgroundColor: "{colors.brass}"
    textColor: "{colors.chalk-ink}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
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
    padding: "16px"
  panel:
    backgroundColor: "{colors.felt-panel}"
    rounded: "{rounded.xl}"
    padding: "16px"
---

# Design System: Chess Openings Cheat Sheet

## Overview

**Creative North Star: "The Club Room"**

The app feels like a chess club after hours: dark felt, a lamp throwing warm light across one corner, a walnut board, brass fittings, and a book of openings open on the table. Dark is the default theme; a parchment light theme exists for daytime and for paper. The canvas is a plain tone: the lamp is the accent itself, so it only lights what you can act on.

Density is moderate and studious. Cards pack a board, one line of notation, the idea and a popularity label into a fixed four-band layout, but every element has room to breathe. Serif titles carry the voice of the opening book; a clean geometric sans does the work; monospace is reserved for anything that is chess notation or a number. The accent is rare: it marks what is selected, what is primary, and what is the brand — never decoration.

The board itself is the hero of every opening page, in classic tournament wood colors set in a dark walnut frame. The demo player overlays it with its own fixed dark controls, like a video player, so it looks identical in both themes.

**Key Characteristics:**
- Dark felt surfaces with warm chalk-white ink; parchment and walnut in light mode.
- Fraunces serif for names and section titles; Outfit for everything else; IBM Plex Mono for notation, ECO codes and counts.
- Brass as the single accent, used for selection, primary actions and the brand mark.
- Three difficulty colors (green, teal-blue, rose), none near the accent, shown only as small labeled pills.
- Pills and soft 16px cards with hairline borders; almost no shadow.
- A printable mode that strips the room away and leaves black ink on white paper.

## Colors

A warm, low-saturation palette of felt, parchment and walnut, with one brass accent and three difficulty hues. Every color is a CSS variable in `src/index.css`, redefined under `.dark` and again under `@media print`; components use the Tailwind names (`bg-canvas`, `bg-panel`, `bg-panel-2`, `text-ink`, `text-muted`, `border-line`, `bg-brass`, `text-on-brass`, `text-beginner`…), never hex.

### Primary
- **Brass** (dark: `brass`, light: `brass-light`): interactive and active states only. Primary buttons (Print, Practice), a set filter chip (brass border on a brass-soft fill), the selected view toggle segment, the active header link and section-nav underline, the active sidebar row, a starred opening, the sort arrow of the sorted column. Its soft form (`--accent-soft`, 14% dark / 10% light) fills set chips, the selected segment and the active sidebar row.
- **Focus** (`focus`, `focus-light`): every focus ring (2px outline, 2px offset; cards get a 2px ring on the whole card).
- **On Brass** (`on-brass`): text on a brass fill.

### Secondary
- **Difficulty — Beginner / Intermediate / Advanced** (`beginner`, `intermediate`, `advanced` and their `-light` pairs): green, teal-blue and muted rose, each with a solid and a soft (10–13%) form. They appear only as the difficulty pill (soft fill, solid text) or, where a pill won't fit (the Sheet table's name cell on phones, the printed sheet), as the colored difficulty word. Every pill passes WCAG AA in both themes.
- **Good** (`good`): practice scores and correct answers.
- **Danger** (`danger`): the Traps and pitfalls panel (30% border, soft fill, danger heading) and wrong-move feedback.

### Neutral
- **Club Night** (`club-night`) / **Parchment** (`parchment-bg`): the page canvas.
- **Felt Panel** (`felt-panel`) / **Parchment Panel** (`parchment-panel`): cards, panels, inputs, segmented-control tracks.
- **Felt Panel Raised** (`felt-panel-raised`) / (`parchment-panel-raised`), Tailwind `panel-2`: neutral pills, inset fills.
- **Felt Panel Hover** (`felt-panel-hover`) / (`parchment-panel-hover`), Tailwind `panel-3`: the highlighted option in a dropdown, empty progress segments.
- **Chalk Ink** (`chalk-ink`) / **Walnut Ink** (`walnut-ink`), Tailwind `ink`: headings and primary text. **Ink 2** (`chalk-ink-2` / `walnut-ink-2`, Tailwind `ink-2`): body text on cards, secondary text.
- **Smoke** (`smoke-muted`) / (`parchment-muted`): meta text, labels, counts, placeholders.
- **Baize Line** (`baize-line`) / (`parchment-line`): every hairline border and divider. **Line strong** (`line-strong`): hover borders.

### Board and player (fixed in both themes)
- **Board squares** (`board-light-square`, `board-dark-square`) inside a **walnut frame** (`board-frame`). Last move: gold `rgba(214,168,60, .55 / .9)` on from/to squares (the mini board uses solid `#dcc04e` / `#f0d544` with an inset outline on the destination). Hint and drop target: green `rgba(56,148,84, …)`.
- **Player** colors (`player-scrim-surface`, `player-marker`, plus brass `#e2b15a`/`#e8bf70`) never change with the theme because the controls always sit on a black gradient scrim.

### Named Rules
**The One Lamp Rule.** Brass marks what is selected, active, focused or primary, and nothing else: not the logo, not bars, not headings, not a difficulty. If two brass things on a screen are not both "selected" or "primary", one of them is wrong.

**The Named Token Rule.** Never write a hex in a component for a themed color; use the Tailwind name so dark, light and print all follow. The only hex values in components are the board, the player and the white/black side discs.

**The Word With the Color Rule.** Difficulty color always appears as its word (the pill, or the colored word). Color alone never carries the meaning, and difficulty is shown once per opening.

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
- **Card body** (Outfit, 0.875rem / 13px bullets, leading-snug, `ink-2`): "The idea:" (in 600 ink) and the key-idea bullets on cards, each clamped to two lines.
- **Label** (`.label` in `src/index.css`: Outfit 500, 11px, uppercase, tracking 0.14em, muted): the one uppercase style. Eyebrows ("1.E4 · OPEN GAMES"), category headings, table headers, the "Cheat sheet" subtitle. Never brass.
- **Notation** (IBM Plex Mono, 11–12px, tabular figures in the player): chess moves and ECO codes. Counts in the section nav and the practice score also use it.

### Named Rules
**The Scoresheet Rule.** Moves and ECO codes are set in Plex Mono. Prose and UI text never are.

**The One Book Title Rule.** Fraunces is for names and section titles only; never for body copy, buttons or labels.

## Layout

- **Container:** `max-w-6xl` (72rem) centered with 16px side padding; the sticky header uses the same width.
- **Library:** a toolbar (search, filter chips, Clear all; then the count and the Cards/Sheet toggle), the slim beginner-picks banner, then a sticky section nav (`top-[60px]`, 48px tall, backdrop-blurred canvas) and the family sections ("1.e4", "1.d4", "Flank") with category sub-headings. Cards sit in 3 columns on desktop, 2 on tablets, 1 on phones; the Sheet view is a table whose header row sticks under the section nav (`top-[108px]`).
- **My Repertoire:** a page title, then two columns, As White and As Black (stacked on phones), of repertoire items.
- **Opening page:** a left sidebar (filters panel + the grouped opening list) beside the article. The article's main grid is `minmax(0,1fr)` + `minmax(280px,360px)`: board column (board capped at 480px) and an aside with the line picker, Moves, Key ideas and Traps.
- **Rhythm:** a 4px base. Card padding 12px, panel padding 16px, gaps of 6–8px inside controls, 16–24px between blocks (`space-y-4`, `space-y-6`, `gap-6`).
- **Responsive (down to 360px):** below `md` the filter chips scroll sideways in one row and the section nav stays sticky; the Sheet table drops columns (Style and Main line below `lg`, Color below `md`, ECO and Difficulty below `sm`, which move under the name); below 460px the header shows the logo without the title. The player uses container queries (`@sm`, `@md`) to drop the readout and shortcut button on narrow boards.
- **Print:** the Sheet view prints the cheat cards (`SheetView`), never the table. 10mm page margins, ~6 openings per page, `.cheat-card` never splits across pages; header, toolbar and section nav disappear (`.no-print`), unpicked cards get `print:hidden`.

## Elevation & Depth

Depth comes from tone, not shadow. The canvas is the darkest layer, panels one step lighter, raised/hover fills one step lighter again, all separated by 1px hairlines. Shadows appear only where an object physically sits above the table.

### Shadow Vocabulary
- **Card rest** (`shadow-sm`): opening cards, barely there.
- **Board** (`shadow-lg` at black/25): the walnut board frame.
- **Floating** (`shadow-lg`/`shadow-xl` on black): player menus, popovers, the shortcuts overlay, the play button.
- **Lift on hover:** cards translate up 2px (`-translate-y-0.5`), their border turns `line-strong` and the shadow grows to `shadow-md`.

### Named Rules
**The Felt Table Rule.** Surfaces are flat and tonal. A shadow means "this is an object on the table" (board, popover), never "this is important".

## Shapes

Round, soft and unfussy. Every interactive control is a full pill: buttons, search, filter chips, tags. The view toggle is the exception: an 8px segmented control, so it doesn't read as one of the section links. Containers use 16px corners (cards, panels, the traps box), 12px for the line select, compact filter tracks and the caption box, 8px for sidebar rows, 6px for the board frame. Borders are 1px hairlines in the line color.

## Components

**Quiet and tactile.** Pill controls, thin lines, the accent only on what's selected. Controls invite a click without shouting.

### Buttons
- **Shape:** full pill (9999px).
- **Primary:** brass fill, on-brass text, 14px × 6px, 0.875rem Outfit 500, optional 14px leading icon. Used sparingly (Print, Practice).
- **Outline:** panel fill, 1px line border, ink text; border turns `line-strong` on hover. The opening page's "Add to repertoire" is one; starred, it turns brass.
- **Text link:** muted or ink, 0.875rem, underlined ("Clear all", "Beginner picks", "Continue with…").
- **Icon star** (`RepertoireStar`): a 32px round button with `aria-pressed`; muted outline star, brass filled star when starred.
- **Focus:** global 2px outline in `focus`, 2px offset, in the base layer so a component can replace it.

### Filter chips (`FilterChip`)
- **Unset:** a neutral pill (panel fill, line border, `ink-2` text) with the filter's name and a caret.
- **Set:** brass border on a brass-soft fill, ink text showing the value ("Black" with its disc), and a × that clears it.
- **Menu:** a listbox in a 184px popover fixed to the viewport (so a scrolling chip row can't clip it). Arrow keys, Home/End, Enter or Space choose; Escape closes; focus returns to the chip.

### View toggle (`ViewToggle`)
An 8px segmented control (panel fill, line border); the selected segment is brass text on a brass-soft fill, with `aria-pressed`.

### Section nav (`SectionNav`)
Text links with the section's count in mono. The section being read (IntersectionObserver, or the last one at the page bottom) is ink with a 2px brass underline and `aria-current`. A click scrolls smoothly (instantly with reduced motion).

### Pills
- **Neutral** (`Pill`, `SidePill`): `panel-2` fill, `ink-2` text, 11px, 500. The side pill leads with a white or black disc.
- **Difficulty** (`DifficultyPill`): soft fill and solid text in the difficulty color.
- **Popularity** (`PopularityLabel`): not a pill but a muted label with four small steps: Very common (4% or more of master games), Common (1.5%), Occasional (0.6%), Rare. The exact share is in the tooltip and for screen readers.

### Cards / Containers
- **Opening card:** panel fill, 16px corners, 1px line border, 16px padding, `shadow-sm`. Four bands on a subgrid of the section grid, so cards in a row share their band heights: (1) the mini board at 45% of the card with coordinates, beside the ECO, the star, the serif name and the side, style and difficulty pills; (2) the main line on one mono row, ellipsized, with the defining move (`keyPositionPly - 1`) in bold and the whole line in the tooltip; (3) "The idea:" plus the summary's first sentence and two key ideas; (4) a hairline, then the popularity label and lines practiced. The whole card is the link (stretched `::after`); hover lifts it and replays the mini board's moves; keyboard focus rings the whole card.
- **Sheet table:** a dense table with a sticky header row of `.label` sort buttons (`aria-sort`). Columns: Print, star, Name, ECO, Color, Style, Difficulty, Main line, Popularity. Unsorted, a serif family heading row heads each section.
- **Repertoire item:** a panel with a 112px mini board, the serif name, ECO and difficulty pill, a segmented progress bar in `good` ("2 / 3 lines practiced"), "Last practiced …", and a Practice primary button.
- **Panel:** panel fill, 16px corners, 1px line border, 16px padding (Moves, filters panel).
- **Traps panel:** danger-soft fill with a 30% danger border; serif heading in danger.

### Inputs / Fields
- **Search:** a wide pill, panel fill, 1px line border, 16px search icon in muted; border turns brass on focus-within. Placeholder "Search by name, ECO, or move…" in muted, never cut off. Typing is debounced by 150ms before it reaches the URL.
- **Select:** 12px corners, panel fill, line border, 0.875rem.

### Navigation
- **Header:** sticky, 60px, canvas at 85% with backdrop blur, bottom hairline. A 36px ink tile with the ♞ glyph, then "Chess Openings" in Fraunces with "CHEAT SHEET" as a `.label` beneath. Right side: "My Repertoire" (with a count) and "Library" text links (the active one brass with a 2px brass underline on the header's bottom edge), and a round theme toggle (36px, panel fill, line border).
- **Sidebar rows:** 8px corners; active row gets a brass border and brass-soft fill with `aria-current="page"`; others hover to the raised panel fill.

### Demo player (signature)
A video-style player over the board: a black gradient scrim rising from the bottom (black/90 → transparent over 144px), white controls, a brass timeline with ply ticks and gold chapter markers (`player-marker`), a hover preview of the position, a big brass round play button, captions as subtitles, and an end screen with replay / practise / next-opening countdown ring. Controls fade while playing (`player-fade` 250ms) and menus pop in (`player-pop` 160ms, 6px rise).

### Beginner picks banner
A slim banner (12px corners, line border, panel fill): "New to openings? Try one as White and one as Black:" and the two most played beginner openings per color as chips, with a × to dismiss. Once dismissed, a "Beginner picks" link in the toolbar brings it back. Shown with no filters active; never printed.

### Practice board
In practice the board accepts drag or tap-to-move. A tapped piece gets a 4px inset gold outline (`rgba(214,168,60,0.95)`) until the move is played or the piece is tapped again.

### Mini board
A tiny key-position board with its own square colors, used on cards and the sheet. On hover it replays the line, each piece easing over 300ms (`cubic-bezier(0.2, 0.7, 0.3, 1)`).

## Do's and Don'ts

### Do:
- **Do** use the Tailwind color names (`bg-panel`, `text-ink`, `border-line`, `bg-brass`) so dark, light and print themes all follow.
- **Do** set moves, ECO codes, counts, percentages and times in IBM Plex Mono.
- **Do** show difficulty once per opening, as its pill (or its colored word where a pill won't fit).
- **Do** make every new control a pill with a 1px line border, and select it with brass.
- **Do** build from the shared pieces in `src/components/ui/` (Pill, DifficultyPill, SidePill, PopularityLabel, FilterChip, ViewToggle, RepertoireStar, PracticeProgress) rather than one-off markup.
- **Do** check anything on the Sheet view in print preview: white background, no chrome, cards that don't split.
- **Do** give every animation a `prefers-reduced-motion` fallback, as the shake, flash, fade, pop and mini-board transitions already have.

### Don't:
- **Don't** use brass for decoration, bars, headings, the logo or a difficulty; it marks selection, focus and primary action only.
- **Don't** use Fraunces for body copy, buttons or labels.
- **Don't** add shadows to show importance; depth is tonal, and shadows are for objects on the table.
- **Don't** theme the board or the player overlay; their colors are fixed in both themes.
- **Don't** hard-code hex values in components for themed colors.
