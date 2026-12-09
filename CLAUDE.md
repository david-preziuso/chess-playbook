# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A client-only React app (Vite, TypeScript, Tailwind v4) for studying 25 chess openings: a filterable library with a Cards view and a sortable Sheet table that prints as a cheat sheet, a My Repertoire page of starred openings with practice progress, a per-opening page with a video-style demo player, and a practice mode. There is no backend. Everything the app remembers is in `localStorage`. Routes: `/` (redirects to `/repertoire` when the repertoire has an opening, else to `/library`, keeping its query string), `/library` (`?view=sheet` selects the Sheet view), `/repertoire`, `/opening/:id` (`?mode=practice&line=<lineId>` opens practice on a line). `/cheatsheet` only redirects to `/library?view=sheet`.

## Commands

```bash
npm run dev          # Vite dev server, port 4731 by default (vite.config.ts)
npm test             # vitest run: all src/**/*.test.{ts,tsx}
npm run build        # tsc -b typecheck, then vite build
npm run lint         # oxlint (.oxlintrc.json)
npx vitest run src/openings.test.ts           # one test file
npx vitest run -t "keeps every chapter"       # tests whose name matches
```

- **Node 22.22+ is required for the tests.** `jsdom` needs it, and `src/hooks/useDemoPlayback.test.tsx` runs under jsdom. On Node 20, vitest reports an `ERR_REQUIRE_ESM` worker error for that file. The machine's default `/usr/local/bin/node` is 20.17; a Node 22 is under `~/.nvm/versions/node/`.
- **Missing native bindings:** if `npm ci` leaves out the macOS bindings for rolldown, `@tailwindcss/oxide` or `lightningcss` ("Cannot find native binding"), install those packages with `npm install --no-save` at the versions in `package-lock.json`.
- **Deploy:** pushing to `main` deploys to GitHub Pages at `/chess-playbook/` (`.github/workflows/pages.yml`). The build reads `BASE_PATH` into Vite's `base`, and the router takes its `basename` from `import.meta.env.BASE_URL`, so keep links as router links or `BASE_URL`-relative, never hard-coded `/...` paths. `404.html` is a copy of `index.html` so deep links load the app.
- **Git remotes:** push to the `github` remote. `origin` points to `origin.cursor.com` and asks for credentials.

## Architecture

**The opening book is static data.** `src/data/openings.ts` holds every `Opening` (types in `src/types.ts`). Moves are SAN strings from the starting position, built with `san("e4 e5 ...")`. The two kinds of keys are easy to mix up:
- `annotations` and `arrows` are keyed by **0-based move index**: 0 is White's first move.
- `chapters` and `keyPositionPly` are keyed by **ply**, the position after that many moves (1 to the line's length).

`studyLines(opening)` turns the main line plus its variations into one list of lines (`id` `"main"` or `"variation-N"`). The demo player's Episodes menu and practice mode both read lines this way. The README's "Add an opening" section shows the full shape of an entry.

**Validation runs twice.** `validateOpenings` in `src/lib/line.ts` replays every line through chess.js and checks that annotations, arrows, chapters and `keyPositionPly` fall inside their line. `src/main.tsx` logs its errors to the console at startup, and `src/openings.test.ts` turns the same rules into failing tests. The tests also require:
- unique kebab-case ids, ECO codes like `C50`, and castling written with the letter O
- one or two variations per opening, and at most two traps
- a `"Key position"` chapter on the main line
- an entry in `src/data/usage.ts` for every opening id

That usage file is a static snapshot of the Lichess masters database. Its white, draw and black counts must add up to `games`. An opening can count several move orders (`lines`); its lines must be the same length and end in different positions, so their sums count no game twice.

**Positions are recomputed from moves, not stored.** `src/lib/line.ts` builds board positions by replaying SAN with chess.js: `positionAt` returns the FEN and last move, `peekMove` the next book move, and `gradeMove` is what practice mode uses to judge an attempt. Components pass a `moves` array and a ply around; there is no FEN state to keep in sync.

**Demo playback** (`src/hooks/useDemoPlayback.ts`) is a pure `playbackReducer` over `{ ply, progress, isPlaying, ended }`, driven by a single `requestAnimationFrame` loop. Because the board and the timeline both read that one state, they can't disagree. Seeks snap to whole plies. Speed is a rate on a base of 1.5 s per move (`SPEED_RATES` and `secondsPerMove` in `src/lib/storage.ts`). `OpeningDetail.tsx` owns the playback and practice state and passes it into the components under `src/components/player/` and `PracticeMode.tsx`. Those components only display it.

**State outside a component:**
- `src/lib/storage.ts` is the only code that touches `localStorage`: theme, last opening, demo speed, captions, autoplay-next, practice scores, the repertoire (`cocs-repertoire`), practice progress (`cocs-progress`), the openings picked for printing and the dismissed beginner picks, all under `cocs-*` keys. Every read checks its value and falls back to a default; the repertoire and progress also wrap every access in try/catch.
- Practice scores are keyed `${openingId}::${lineName}`. Practice progress is `{ [openingId]: { [lineId]: ISO time } }`, with line ids from `studyLines`; `usePractice` records a line there only when it was finished with every move right first time. The pure helpers (cleaning, counts, the next line to practice, relative dates) are in `src/lib/repertoire.ts`. Small listener sets let `useScores`, `useRepertoire` and `useProgress` subscribe to changes.
- On the Library page the URL is the source of truth for filters, view and sort (`useLibraryParams`, parsing in `src/lib/filterParams.ts`). It mirrors the filters into `FiltersContext`, which wraps the whole router so the opening page's sidebar shows the same list; the header's Library link writes the context's filters back into the URL. `useFilteredOpenings` applies filters and groups by category and first-move family.
- The Cards view renders through `FamilySections`, which owns the family sections the `SectionNav` targets; the Sheet view's `SheetTable` gives each family a `<tbody>` with the same id (unsorted only). On paper the Sheet view prints `SheetView`'s cheat cards instead of the table. `printSelection` (`src/lib/printPicks.ts`) decides what prints: only the picked openings if any visible one is picked, otherwise everything visible. Cards, groups and families that don't print get Tailwind's `print:hidden`; fixed page chrome (header, toolbar, section nav) uses the `.no-print` class from `src/index.css`.
- Shared UI pieces live in `src/components/ui/`: `Pill`, `DifficultyPill`, `SidePill`, `SideDot`, `PopularityLabel`, `FilterChip`, `SearchInput`, `ViewToggle`, `RepertoireStar`, `PracticeProgress`.

**Styling:** Tailwind v4 with no config file. `src/index.css` maps theme variables (surface layers `--surface`/`-2`/`-3`, text `--ink`/`--ink-2`/`--muted`, `--line`/`--line-strong`, `--accent`, `--focus`, the difficulty colors) to Tailwind color names such as `bg-canvas`, `bg-panel-3`, `text-ink-2`, `border-line-strong`, `bg-brass`, `ring-focus` and `text-beginner`. Dark mode works by toggling the `.dark` class on `<html>` (`useTheme`), which redefines those variables, so use the named colors rather than hex values. The accent (brass) is for interactive and active states only, and difficulty is shown only as its pill (see DESIGN.md). `.label` is the one uppercase label style. The same file has the print styles for the Sheet view.
