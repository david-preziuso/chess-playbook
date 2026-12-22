# Chess Openings Cheat Sheet

A single-page repertoire of classical chess openings. Pick a line, watch it play on the board, then sit on your side and play the book moves. Everything lives in the browser: no account, no server.

[Open the library](https://david-preziuso.github.io/chess-playbook/) · [Practice the Italian Game](https://david-preziuso.github.io/chess-playbook/opening/italian-game?mode=practice)

1. Watch a line with move-by-move explanations.
2. Practice from either a main line or a named variation.
3. Star openings and revisit the ones you need to practice.
4. Print a compact reference sheet for your repertoire.

Try **4.b4** after **1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5** in the Italian Game. Practice recognizes the Evans Gambit and lets you start it from move one. You can also retry the current move. A detour counts as a missed first attempt on the selected line. Recognition requires the same move order within the opening.

## Setup

```bash
npm install
npm run dev
```

Live at **https://david-preziuso.github.io/chess-playbook/**. Every push to `main` runs the tests, builds with `BASE_PATH=/chess-playbook/`, and deploys to GitHub Pages (`.github/workflows/pages.yml`).

The dev server starts on port **4731**. `npm test` checks that every main line and variation is legal. `npm run build` typechecks and builds the static app.

<details>
<summary>Full feature guide and keyboard shortcuts</summary>


- **My Repertoire** (`/repertoire`): star openings anywhere (cards, Sheet rows, the opening page) and they gather here in As White and As Black columns, each with how many of its lines you've practiced, when you last practiced, and a **Practice** button that opens practice mode on the next line to do. A line counts as practiced once you finish it with every move right the first time. Once the repertoire has an opening, the app opens on it.
- **Library** (`/library`) of 25 openings, grouped by first move (each family heading says in plain words what the first move is): 1.e4 open games, 1.e4 semi-open games, 1.d4 closed games, Indian defenses, and flank openings. Search by name, ECO code, or moves, and filter by color, style, and difficulty with dropdown chips. Filters, search, view and sort are in the URL (`?q=&color=&style=&difficulty=&view=&sort=`), so any view can be linked. A sticky section nav marks the 1.e4 / 1.d4 / Flank section you're reading and jumps between them. A slim banner offers two easy openings per color to new players; dismiss it and a **Beginner picks** link brings it back.
  - **Cards** (the default): a board of the key position that replays the moves on hover, the main line on one row with the move that defines the opening in bold, the idea and two key ideas, how often masters play it (Very common, Common, Occasional or Rare, from the Lichess masters database; the exact share is in the tooltip), and the lines you've practiced.
  - **Sheet** (`?view=sheet`): a dense table of name, ECO, color, style, difficulty, main line and popularity, sortable by any of them. Tick **Print** on the openings you play to print only those, or print the whole filtered sheet. The printout is the cheat sheet: compact cards with the key position, the first six moves, two key ideas and the main trap, about six openings per page on a light background.
- **Opening page** with the ECO code, who the line is for, a short summary, key ideas, and the common traps.
- **Demo player**: the board plays the line like a video. A control bar over the bottom of the board has play/pause, previous and next move, the move and clock readout, captions (the per-move notes as subtitles), speed (0.5x to 2x, 1x is 1.5 s a move), an Episodes menu for the main line and its variations, flip, full screen, and a shortcuts list. The timeline fills smoothly, marks every ply and the gold chapters of the line, previews the position under the pointer, and snaps to the nearest move when you click or drag. The controls fade while playing and come back on mouse move, focus or tap. At the end you can replay, practise the line, or let the next opening start after a five-second countdown (cancellable; turn it off and the choice is remembered). Shortcuts: Space/K, ←/→ or J/L, Home/End, 0–9, F, C, Shift+< / Shift+>, and ? for the list.
- **Practice** (the Watch / Practice toggle under the board, or the "Now you try" button): you play your side by dragging a piece or tapping it and then its square, and the app answers with the book move. A wrong move shakes the board. Hint shows the right move. The score is correct-on-the-first-try over the moves you had to find.
- The board starts from the side the opening is for. Flip it whenever you want. The last opening you opened, the demo speed, captions on or off, the autoplay-next choice, the theme, practice scores, your repertoire and practice progress, the openings picked for printing, and whether you dismissed the beginner picks stay in `localStorage`.

Routes: `/` (My Repertoire if it has an opening, otherwise the Library), `/library` (add `?view=sheet` for the Sheet view), `/repertoire`, `/opening/:id` (add `?mode=practice&line=variation-0` to open practice on a line). The old `/cheatsheet` link redirects to the Sheet view, and `/?view=sheet` still works.

</details>

## Add an opening

Edit `src/data/openings.ts` and add an object to the `openings` array.

```ts
opening({
  id: "vienna-game",          // unique kebab-case slug, used in the URL
  name: "Vienna Game",
  eco: "C29",                 // ECO code, like C50 or E97
  side: "white",              // who you practice as: "white" or "black"
  category: "open",           // open | semi-open | closed | indian | flank
  style: "aggressive",        // aggressive | positional | solid
  difficulty: "intermediate", // beginner | intermediate | advanced
  moves: san("e4 e5 Nc3 Nf6 f4 d5"),
  keyPositionPly: 6,          // the position the mini boards show; must be within moves
  summary: "Two or three sentences on the character of the line.",
  keyIdeas: ["White's plan.", "Black's plan.", "The pawn break that matters."],
  traps: [{ name: "A real pitfall", description: "What goes wrong, and the remedy." }],
  variations: [
    {
      name: "A named branch",
      moves: san("e4 e5 Nc3 Nf6 g3 d5"),
      annotations: { 4: "3.g3 — why this move, in one sentence." },
      chapters: [chapter(5, "Fianchetto")],
    },
  ],
  annotations: { 2: "2.Nc3 — why this move, in one sentence." },
  arrows: { 2: [arrow("c3", "d5")] },
  chapters: [chapter(6, "Key position")], // gold timeline markers, keyed by ply
})
```

`moves` is standard algebraic notation from the starting position (`O-O`, `Nbd7`, `Qxd8+`). `annotations` and `arrows` are keyed by the **0-based index** of the move they belong to: `0` is White's first move, `1` is Black's reply. Arrows are `[from, to]` squares and show a plan, not just the move that was played. `chapters` are different: each is keyed by **ply**, the position after that many moves (1 to the line's length), and shows as a gold marker on the demo timeline. Give the main line a `"Key position"` chapter at `keyPositionPly`.

Run `npm test`. The suite loads every main line and variation through chess.js and fails if a move is illegal, or if an annotation, arrow or chapter points past the end of its line. The app also logs those errors in the console when it starts.

## Stack

Vite, React, TypeScript, Tailwind CSS, [chess.js](https://github.com/jhlywa/chess.js) for move legality, and [react-chessboard](https://github.com/Clariity/react-chessboard) for the board.
