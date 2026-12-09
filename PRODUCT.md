# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Mostly beginners: new players learning their first openings. They arrive knowing how the pieces move but not why a line is played, and they need to pick a few openings, see them play out, and drill them until they stick. Intermediate and advanced lines exist in the library, but the default reader is someone who has not built a repertoire yet.

## Product Purpose

Chess Openings Cheat Sheet is a pocket repertoire of 25 classical openings. A study session should leave the player able to:

- **remember the moves**: practice mode has them play their side while the app answers with the book move;
- **understand the ideas**: each opening carries a summary, key ideas, a key position, per-move notes and its common traps, so the move order has reasons behind it;
- **choose a repertoire**: the library compares openings by side, style, difficulty and share of master games;
- **take a printed sheet** to the club or a tournament: the Sheet view prints the openings they picked.

## Positioning

A study tool built around watching, then doing, for one small curated book rather than a database. Each line plays like a short video with captions and chapter markers, then turns into a drill from the player's own side, and the same openings fold into a cheat sheet that prints. It needs no account and no engine.

## Operating Context

- Study at a desk or on a laptop: watch the demo, read captions, practise, check the score.
- Browse and filter the library to decide what to play.
- Print or save a PDF of the Sheet view and carry it on paper.
- Light and dark themes; the app remembers the last opening, speed, captions, autoplay choice, scores and print picks between visits.

## Capabilities and Constraints

- Routes: `/` lands on My Repertoire once it has an opening, otherwise the Library; `/library` (Cards view, `?view=sheet` for the Sheet view), `/repertoire`, `/opening/:id` opening page with demo player and practice mode.
- Fixed, user-confirmed constraints:
  - **No account, no server.** Everything is client-side and stored in `localStorage`.
  - **Printing must work.** The Sheet view prints cleanly to paper and PDF.
  - **Keyboard-first player.** The demo player keeps its full shortcut set and accessible controls.
  - **Free, no ads.** No monetisation, upsell or tracking.
- The opening book is static, hand-written data; every line is checked for legality by chess.js in tests.
- Terminology in use: opening, line, main line, variation, episode, chapter, key position, trap, ECO code, ply, book move, practice score, family (1.e4 / 1.d4 / Flank), category (open, semi-open, closed, Indian, flank), style (aggressive, positional, solid), difficulty (beginner, intermediate, advanced).

## Brand Commitments

- Name: "Chess Openings Cheat Sheet" (header shows "Chess Openings" with "Cheat sheet" beneath, and a knight mark).
- Voice in the existing copy: plain, short, instructional sentences that explain why a move is played.

## Evidence on Hand

- 25 openings with summaries, ideas, traps, annotations and arrows in `src/data/openings.ts`.
- Master-game usage shares from a static snapshot of the Lichess masters database in `src/data/usage.ts`.
- No testimonials, user counts, ratings-improvement claims or endorsements exist; future work must not invent them.

## Product Principles

1. **Teach the why with the what.** Moves always come with the idea behind them; a beginner should never see a move order without a reason.
2. **Watch, then do.** The path from seeing a line to playing it yourself stays short and obvious.
3. **Small and curated over exhaustive.** A beginner needs a few good openings, chosen with confidence, not a database.
4. **Paper is a first-class output.** Anything on the cheat sheet must survive printing.
5. **Nothing between the player and the board.** No sign-up, no ads, no tracking.

## Accessibility & Inclusion

- The demo player must stay fully operable from the keyboard, with its shortcut list.
- Motion respects `prefers-reduced-motion` (already implemented in `src/index.css` and `useReducedMotion`).
- Difficulty is color-coded, so it should never rely on color alone.
