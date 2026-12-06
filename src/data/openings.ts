/**
 * Opening book. Every move list is SAN from the starting position.
 * `annotations` and `arrows` are keyed by the 0-based index of the move
 * they describe: 0 is White's first move, 1 is Black's reply.
 * `chapters` are keyed by ply instead: the position after that many moves,
 * shown as gold markers on the demo timeline.
 */
import type { Chapter, Opening, Square } from "../types.ts";

function san(sequence: string): string[] {
  return sequence.trim().split(/\s+/);
}

function arrow(from: Square, to: Square): [Square, Square] {
  return [from, to];
}

function chapter(ply: number, label: string): Chapter {
  return { ply, label };
}

function opening(data: Opening): Opening {
  return data;
}

export const openings: readonly Opening[] = [
  opening({
    id: "italian-game",
    name: "Italian Game",
    eco: "C50",
    side: "white",
    category: "open",
    style: "positional",
    difficulty: "beginner",
    moves: san("e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 a6 O-O d6 Re1 Ba7 h3 O-O Nbd2"),
    keyPositionPly: 8,
    chapters: [chapter(5, "Bishop eyes f7"), chapter(8, "Key position"), chapter(14, "Bishop retreats to a7"), chapter(17, "Typical knight tour begins")],
    summary:
      "The Italian is the friendliest way into open games. White puts the bishop on c4, aims at f7, and only then decides whether to keep the position quiet or blow the center open. The main line here is the Giuoco Pianissimo: small moves, a safe king, and a prepared d4.",
    keyIdeas: [
      "White wants the bishop on the a2–g8 diagonal and a later d3–d4 break.",
      "White's c3 gives the bishop a retreat and stops ...Nd4.",
      "Black develops with ...Nf6, ...d6, and ...a6, then tucks the bishop to a7.",
      "The Nbd2–f1–g3 maneuver is White's typical knight tour before any pawn storm.",
    ],
    traps: [
      {
        name: "Fried Liver",
        short: "After 4.Ng5 d5 5.exd5, play 5...Na5. 5...Nxd5?! invites 6.Nxf7.",
        description:
          "In the Two Knights, 4.Ng5 d5 5.exd5 Nxd5?! 6.Nxf7 drags the king to e6. The sound answer is 5...Na5, not the capture on d5.",
      },
      {
        name: "Leaving f7 loose",
        short: "Bc4 and Ng5 both hit f7. Castle before pawn-hunting, and watch any knight on g5.",
        description:
          "Bc4 and Ng5 both stare at f7. Castle before you go pawn-hunting, and don't ignore a knight that lands on g5.",
      },
    ],
    variations: [
      {
        name: "Two Knights Defense",
        moves: san("e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6"),
        chapters: [chapter(7, "Knight hits f7"), chapter(10, "Knight leaves for a5"), chapter(20, "Black regains time")],
        annotations: {
          6: "4.Ng5 — attacks f7 at once. Black must know the theory, starting with 4...d5.",
          9: "5...Na5 — the sound reply. The knight attacks the bishop and steps off the Fried Liver.",
          19: "10...Bd6 — develops with tempo against the knight on e5.",
        },
        arrows: { 6: [arrow("g5", "f7")], 9: [arrow("a5", "c4")] },
      },
      {
        name: "Evans Gambit",
        moves: san("e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O d6 cxd4 Bb6"),
        chapters: [chapter(7, "The gambit pawn"), chapter(11, "White strikes in the center"), chapter(16, "Bishop settles on b6")],
        annotations: {
          6: "4.b4 — White gives a pawn for a head start in development and an open center.",
          13: "7...d6 — a solid defense. Black declines the second pawn and asks White to prove the initiative.",
        },
        arrows: { 6: [arrow("b4", "c5")] },
      },
    ],
    annotations: {
      0: "1.e4 — claims the center and opens a path for the queen and the light-squared bishop.",
      4: "3.Bc4 — the Italian bishop aims straight at f7, the weakest square around Black's king.",
      6: "4.c3 — prepares d4 and gives the bishop on c4 a retreat square.",
      8: "5.d3 — the Giuoco Pianissimo. White builds slowly instead of forcing the center open.",
      10: "6.O-O — king safety before any pawn break.",
      16: "9.Nbd2 — the knight is headed for f1 and g3, or it will support a later d4.",
    },
    arrows: {
      4: [arrow("c4", "f7")],
      8: [arrow("d2", "d4")],
      2: [arrow("f3", "e5")],
    },
  }),
  opening({
    id: "ruy-lopez",
    name: "Ruy Lopez",
    eco: "C97",
    side: "white",
    category: "open",
    style: "positional",
    difficulty: "intermediate",
    moves: san("e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3 Na5 Bc2 c5 d4 Qc7"),
    keyPositionPly: 10,
    chapters: [chapter(5, "The Spanish bishop"), chapter(10, "Key position"), chapter(16, "Both kings castled"), chapter(21, "White breaks with d4")],
    summary:
      "The Ruy Lopez is the great positional opening of 1.e4. White's bishop on b5 puts indirect pressure on the knight that defends e5, and the Closed line that follows is a full strategic battle. White prepares d4 with c3, Re1, and h3; Black expands with ...b5, ...Na5, and ...c5.",
    keyIdeas: [
      "The bishop on b5 ties Black to the defense of e5 without committing White to an early trade.",
      "Re1 stands behind the e-pawn so that d4 will not hang e4.",
      "White's h3 stops ...Bg4 from pinning the knight before the center opens.",
      "Black's counterplay is ...c5 and pressure along the half-open files, not a passive defense of e5.",
    ],
    traps: [
      {
        name: "Noah's Ark",
        short: "After an early d4, ...c5 and ...c4 can trap the b3-bishop. Keep c3 and a retreat to c2.",
        description:
          "If White opens with an early d4 and leaves the bishop on b3 without an escape, ...c5 and ...c4 can trap it. c3 and a timely retreat to c2 are how the main line avoids the trap.",
      },
      {
        name: "The Berlin endgame",
        short: "4.O-O Nxe4 can force an early queen trade. Go in only if you want that endgame.",
        description:
          "3...Nf6 4.O-O Nxe4 leads to a queen trade. Play it because you want the endgame, not because you stumbled into 8.Qxd8+.",
      },
    ],
    variations: [
      {
        name: "Berlin Defense",
        moves: san("e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8"),
        chapters: [chapter(8, "Black takes on e4"), chapter(15, "Berlin endgame")],
        annotations: {
          7: "4...Nxe4 — the Berlin. Black takes on e4 and is willing to trade queens.",
          14: "8.Qxd8+ — the Berlin endgame. It is drawish at the top and easy to misplay below it.",
        },
        arrows: { 7: [arrow("f6", "e4")], 8: [arrow("d4", "e5")] },
      },
      {
        name: "Exchange Variation",
        moves: san("e4 e5 Nf3 Nc6 Bb5 a6 Bxc6 dxc6 O-O f6 d4 exd4 Nxd4 c5 Ne2"),
        chapters: [chapter(7, "Bishop takes on c6"), chapter(10, "Black holds e5")],
        annotations: {
          6: "4.Bxc6 — White damages the queenside pawns on purpose and plays against the doubled c-pawns.",
          9: "5...f6 — holds e5, at the cost of a slightly stiff kingside.",
        },
        arrows: { 6: [arrow("c6", "c7")] },
      },
    ],
    annotations: {
      4: "3.Bb5 — pins the knight on c6 that defends e5, the defining move of the Ruy Lopez.",
      10: "6.Re1 — the rook stands behind the e-pawn, ready for the center to open.",
      16: "9.h3 — stops ...Bg4 from pinning the f3-knight before White plays d4.",
      20: "11.d4 — the strike c3 and Re1 were preparing. The center finally opens.",
    },
    arrows: {
      4: [arrow("b5", "c6")],
      20: [arrow("d4", "e5")],
      19: [arrow("c5", "d4")],
    },
  }),
  opening({
    id: "scotch-game",
    name: "Scotch Game",
    eco: "C45",
    side: "white",
    category: "open",
    style: "aggressive",
    difficulty: "intermediate",
    moves: san("e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Nf6 Nxc6 bxc6 e5 Qe7 Qe2 Nd5 c4 Ba6 b3"),
    keyPositionPly: 8,
    chapters: [chapter(7, "Knight recaptures on d4"), chapter(8, "Key position"), chapter(11, "Pawn pushes to e5"), chapter(16, "Bishop to a6")],
    summary:
      "The Scotch opens the center on move three. White trades on d4, then usually damages Black's queenside with Nxc6 in the Mieses variation. Black's queen comes to e7, pinning the advanced e-pawn, and the resulting position is open, concrete, and rich in small tactics.",
    keyIdeas: [
      "White's d4 on move three trades a pawn for fast piece play and an open d-file.",
      "Nxc6 leaves Black with doubled c-pawns and a half-open b-file as compensation.",
      "Qe7 pins the e5-pawn to the king, so Qe2 is the move that unpins it.",
      "...Ba6 pins c4 against the queen. Defend that pawn before you develop the b1-knight.",
    ],
    traps: [
      {
        name: "The pin on c4",
        short: "After 8.c4 Ba6 the c4-pawn is pinned to the queen on e2. Defend it with 9.b3.",
        description:
          "After 8.c4 Ba6, the c4-pawn is pinned to the queen on e2. 9.Nc3 loses the pawn. 9.b3, as in the main line, defends it.",
      },
      {
        name: "An early queen",
        short: "Meet 4...Qh4 with Nc3 or Nb5, gaining time on the queen.",
        description:
          "4...Qh4 looks scary and usually loses time. Nc3 or Nb5 develops with tempo against the queen. Don't move the same piece twice to 'save' the e-pawn without looking.",
      },
    ],
    variations: [
      {
        name: "Classical 4...Bc5",
        moves: san("e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7 Nc2 Bxe3 Nxe3 O-O"),
        chapters: [chapter(8, "Classical bishop"), chapter(13, "Knight reroutes to c2")],
        annotations: {
          7: "4...Bc5 — active piece play instead of the doubled c-pawns of the Mieses line.",
          12: "7.Nc2 — the modern retreat. The knight leaves d4 and will recapture on e3.",
        },
        arrows: { 7: [arrow("c5", "f2")] },
      },
      {
        name: "Scotch Gambit",
        moves: san("e4 e5 Nf3 Nc6 d4 exd4 Bc4 Nf6 e5 d5 Bb5 Ne4 Nxd4 Bd7"),
        chapters: [chapter(7, "Gambit offered"), chapter(10, "Black strikes with ...d5")],
        annotations: {
          6: "4.Bc4 — White declines the recapture and plays for development, in the spirit of the Italian.",
          9: "5...d5 — the central counter. It attacks the bishop and gives the knight on f6 a square.",
        },
        arrows: { 6: [arrow("c4", "f7")], 8: [arrow("e5", "f6")] },
      },
    ],
    annotations: {
      4: "3.d4 — White opens the center at once instead of maneuvering like the Ruy Lopez.",
      8: "5.Nxc6 — damages Black's queenside. The half-open b-file is Black's compensation.",
      10: "6.e5 — kicks the knight. The queen steps to e7 and pins that pawn back against the king.",
      12: "7.Qe2 — steps onto the e-file and unpins the e5-pawn.",
      15: "8...Ba6 — pins the new c4-pawn against the queen on e2.",
    },
    arrows: {
      10: [arrow("e5", "f6")],
      15: [arrow("a6", "e2")],
      4: [arrow("d4", "e5")],
    },
  }),
  opening({
    id: "kings-gambit",
    name: "King's Gambit",
    eco: "C39",
    side: "white",
    category: "open",
    style: "aggressive",
    difficulty: "advanced",
    moves: san("e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6 d4 Nh5"),
    keyPositionPly: 6,
    chapters: [chapter(3, "The gambit"), chapter(6, "Key position"), chapter(9, "Kieseritzky knight"), chapter(14, "Black develops with tempo")],
    summary:
      "The King's Gambit offers the f-pawn for a half-open f-file and a faster attack. In the Kieseritzky line Black holds the pawn with ...g5 and ...g4, and White plants a knight on e5. It is sharp, old, and still perfectly playable if both sides know why the king on e1 needs air.",
    keyIdeas: [
      "White's compensation is the f-file, faster development, and the chance to attack before Black castles.",
      "3.Nf3 is the move that stops ...Qh4+.",
      "Black's pawn on f4 is a shield and a target. ...g5 holds it; h4 undermines it.",
      "The knight on e5 is the anchor of White's position. ...Bd6 is how Black challenges it.",
    ],
    traps: [
      {
        name: "Queen check on h4",
        short: "3.Bc4 allows 3...Qh4+ and Kf1. 3.Nf3 stops the check.",
        description:
          "3.Bc4 looks natural and allows 3...Qh4+. The king steps to f1 and White's attack is already clumsy. 3.Nf3 prevents the check.",
      },
      {
        name: "Grabbing on f4 too soon",
        short: "A bishop that takes on f4 early gets kicked by ...g5. Develop and castle first.",
        description:
          "The bishop that takes on f4 early often gets kicked by ...g5 or d4. Develop, castle, and only then decide whether the pawn is worth taking.",
      },
    ],
    variations: [
      {
        name: "Classical Decline",
        moves: san("e4 e5 f4 Bc5 Nf3 d6 c3 Nf6 d4 exd4 cxd4 Bb6 Nc3 O-O"),
        chapters: [chapter(4, "Gambit declined"), chapter(9, "White builds the center")],
        annotations: {
          3: "2...Bc5 — the classical decline. Black develops and keeps the pawn on e5.",
          8: "5.d4 — White opens the center anyway. The bishop drops back to b6.",
        },
        arrows: { 3: [arrow("c5", "f2")] },
      },
      {
        name: "Falkbeer Countergambit",
        moves: san("e4 e5 f4 d5 exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Qe2 Bf5"),
        chapters: [chapter(4, "Countergambit"), chapter(6, "Wedge on e4"), chapter(13, "Queen pins the knight")],
        annotations: {
          3: "2...d5 — the Falkbeer. Black offers a pawn to plant a wedge on e4.",
          5: "3...e4 — that wedge shuts in White's king bishop until d3 challenges it.",
          12: "7.Qe2 — attacks the knight on e4 and gets ready to castle.",
        },
        arrows: { 5: [arrow("e4", "d3")] },
      },
    ],
    annotations: {
      2: "2.f4 — offers a pawn for the half-open f-file and a head start against Black's king.",
      4: "3.Nf3 — stops ...Qh4+ and starts White's development.",
      8: "5.Ne5 — the Kieseritzky knight sits in the center while the kingside pawns race.",
      13: "7...Bd6 — the bishop attacks the knight on e5 and eyes the uncastled king.",
    },
    arrows: {
      2: [arrow("f4", "f7")],
      6: [arrow("h4", "g5")],
      8: [arrow("e5", "f7")],
    },
  }),
  opening({
    id: "vienna-game",
    name: "Vienna Game",
    eco: "C29",
    side: "white",
    category: "open",
    style: "aggressive",
    difficulty: "intermediate",
    moves: san("e4 e5 Nc3 Nf6 f4 d5 fxe5 Nxe4 Nf3 Bc5 d4 Bb4 Bd2"),
    keyPositionPly: 6,
    chapters: [chapter(3, "Queen's knight first"), chapter(6, "Key position"), chapter(8, "Knight lands on e4"), chapter(12, "Pin on c3")],
    summary:
      "The Vienna develops the queen's knight before choosing a plan. The gambit with 3.f4 is a cousin of the King's Gambit, with the knight already on c3 so that ...Qh4+ is less frightening. Black accepts, plants a knight on e4, and pins c3 with ...Bb4.",
    keyIdeas: [
      "Nc3 is a flexible second move: f4, Bc4, and g3 are all still available.",
      "In the gambit, the knight on e4 and the pin ...Bb4 both attack c3. Bd2 is the calm answer.",
      "White wants to castle and use the half-open f-file.",
      "Black should develop the bishop, castle, and not cling to the extra material if development lags.",
    ],
    traps: [
      {
        name: "The pin on c3",
        short: "When ...Nxe4 and ...Bb4 both hit c3, break the pin with Bd2 before taking on e4.",
        description:
          "After ...Nxe4 and ...Bb4, the knight on c3 is pinned to the king and attacked. Capturing on e4 before you break the pin opens the e-file onto an uncastled king.",
      },
    ],
    variations: [
      {
        name: "Vienna Fianchetto",
        moves: san("e4 e5 Nc3 Nf6 g3 d5 exd5 Nxd5 Bg2 Nxc3 bxc3 Bd6 Nf3 O-O O-O"),
        chapters: [chapter(5, "Fianchetto"), chapter(11, "Structure set")],
        annotations: {
          4: "3.g3 — a quieter Vienna. White fianchettoes and castles before opening lines.",
          9: "5...Nxc3 — doubles the c-pawns. The bishop on g2 is White's compensation.",
        },
        arrows: { 8: [arrow("g2", "d5")] },
      },
    ],
    annotations: {
      2: "2.Nc3 — the Vienna move. White develops before deciding between f4, Bc4, or a fianchetto.",
      4: "3.f4 — the Vienna Gambit, with the knight already on c3.",
      7: "4...Nxe4 — Black accepts and plants a knight in the center.",
      11: "6...Bb4 — pins the c3-knight, which is also attacked by the knight on e4.",
    },
    arrows: {
      7: [arrow("e4", "c3")],
      11: [arrow("b4", "e1")],
    },
  }),
  opening({
    id: "petrov-defense",
    name: "Petrov's Defense",
    eco: "C42",
    side: "black",
    category: "open",
    style: "solid",
    difficulty: "intermediate",
    moves: san("e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Bd6 O-O O-O c4 c6"),
    keyPositionPly: 8,
    chapters: [chapter(4, "Symmetry"), chapter(8, "Key position"), chapter(11, "Bishop to d3"), chapter(15, "White hits the center")],
    summary:
      "Petrov's Defense answers 2.Nf3 with 2...Nf6, attacking e4 instead of defending e5. The position stays symmetrical for a move, then Black kicks the knight with ...d6 and only then captures on e4. The result is a solid, classical center with few early tactics and a lot of maneuvering.",
    keyIdeas: [
      "3...d6 is the move that makes the opening sound. Taking on e4 at once loses.",
      "After ...Nxe4, Bd3 asks the knight to declare itself.",
      "Both sides castle short and fight over the d5-pawn with c4.",
      "Black's position is sturdy. The counterplay is ...c6, ...Bf5 or ...Bg4, and a timely ...c5, not a wild attack.",
    ],
    traps: [
      {
        name: "3...Nxe4",
        short: "After 3.Nxe5, 3...Nxe4?? 4.Qe2 costs a pawn. Play 3...d6 first.",
        description:
          "After 3.Nxe5, 3...Nxe4?? loses to 4.Qe2. The knight on e4 is pinned to the king, and 4...Qe7 5.Qxe4 d6 6.d4 is just a pawn down. Play 3...d6 first.",
      },
    ],
    variations: [
      {
        name: "Steinitz 3.d4",
        moves: san("e4 e5 Nf3 Nf6 d4 exd4 e5 Ne4 Qxd4 d5 exd6 Nxd6 Nc3 Nc6 Qf4"),
        chapters: [chapter(5, "Steinitz 3.d4"), chapter(10, "Black breaks with ...d5")],
        annotations: {
          4: "3.d4 — White opens the center at once instead of taking on e5.",
          9: "5...d5 — attacks the queen on d4 and anchors the knight on e4.",
        },
        arrows: { 6: [arrow("e5", "f6")], 7: [arrow("e4", "c3")] },
      },
      {
        name: "Nimzowitsch 5.Nc3",
        moves: san("e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 Nc3 Nxc3 dxc3 Be7 Bf4 O-O"),
        chapters: [chapter(9, "Nimzowitsch 5.Nc3"), chapter(11, "Open lines for White")],
        annotations: {
          8: "5.Nc3 — a simple alternative to 5.d4. White asks the knight on e4 to trade.",
        },
        arrows: { 8: [arrow("c3", "e4")] },
      },
    ],
    annotations: {
      3: "2...Nf6 — counterattacks e4 instead of defending e5.",
      5: "3...d6 — the essential kick. Capturing on e4 at once loses the knight.",
      7: "4...Nxe4 — only now is the capture safe. Bd3 will ask the knight to move again.",
      10: "6.Bd3 — develops and hits the knight. Black answers with ...Bd6 and castles.",
      14: "8.c4 — challenges d5 before Black settles in.",
    },
    arrows: {
      4: [arrow("f3", "e5")],
      5: [arrow("d6", "e5")],
      10: [arrow("d3", "e4")],
    },
  }),
  opening({
    id: "sicilian-najdorf",
    name: "Sicilian Najdorf",
    eco: "B90",
    side: "black",
    category: "semi-open",
    style: "aggressive",
    difficulty: "advanced",
    moves: san("e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6 f3 Be7 Qd2 O-O O-O-O Nbd7"),
    keyPositionPly: 10,
    chapters: [chapter(2, "The Sicilian"), chapter(10, "Key position"), chapter(12, "Black grabs space with ...e5"), chapter(19, "Opposite-side castling")],
    summary:
      "The Najdorf is the great fighting defense against 1.e4. Black plays ...a6 to control b5, then ...e5 to kick the d4-knight, accepting a hole on d5 in return for space and the half-open c-file. In the English Attack both sides castle on opposite wings and pawn-storm the enemy king.",
    keyIdeas: [
      "...a6 stops Nb5 and Bb5 and prepares a later ...b5.",
      "...e5 gains space and drives the knight from d4. The cost is the d5-square.",
      "White's plan is f3, Qd2, O-O-O, g4, and h4.",
      "Black's plan is ...Nbd7, ...b5, and counterplay down the c-file before the kingside storm lands.",
    ],
    traps: [
      {
        name: "The poisoned pawn",
        short: "Against 6.Bg5, 7...Qb6 grabbing b2 needs deep theory. Don't play it half-learned.",
        description:
          "Against 6.Bg5, 7...Qb6 grabs the b2-pawn and demands a memorized line. Don't play it from a book you haven't finished.",
      },
      {
        name: "The d5 hole",
        short: "...e5 weakens d5. Keep a piece covering it, or a white knight settles there.",
        description:
          "...e5 leaves d5 weak. If the bishop on e6 is traded and a white knight lands on d5 unchallenged, Black's position sags. Keep a piece watching that square.",
      },
    ],
    variations: [
      {
        name: "Classical 6.Bg5",
        moves: san("e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Bg5 e6 f4 Be7 Qf3 Qc7 O-O-O Nbd7"),
        chapters: [chapter(11, "Bishop pins"), chapter(17, "White castles long")],
        annotations: {
          10: "6.Bg5 — the old main line. The pin on f6 is the start of a direct attack.",
          16: "9.O-O-O — opposite-side castling, with the f-pawn already on f4.",
        },
        arrows: { 10: [arrow("g5", "d8")], 12: [arrow("f4", "f5")] },
      },
      {
        name: "Opocensky 6.Be2",
        moves: san("e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be7 O-O O-O Be3 Be6"),
        chapters: [chapter(11, "Quiet Be2"), chapter(12, "Black plays ...e5")],
        annotations: {
          10: "6.Be2 — White castles short and plays against the d5 hole instead of storming the king.",
          11: "6...e5 — the same Najdorf space grab, in a calmer setting.",
        },
        arrows: { 11: [arrow("e5", "d4")] },
      },
    ],
    annotations: {
      1: "1...c5 — the Sicilian. Black trades the c-pawn for a central pawn and takes the half-open c-file.",
      9: "5...a6 — the Najdorf move. It stops Nb5 and Bb5 and prepares ...b5.",
      11: "6...e5 — gains space and kicks the knight. The cost is a hole on d5.",
      18: "10.O-O-O — the English Attack. Both sides will pawn-storm the enemy king.",
    },
    arrows: {
      11: [arrow("e5", "d4")],
      18: [arrow("d1", "d6")],
      13: [arrow("e6", "a2")],
    },
  }),
  opening({
    id: "sicilian-dragon",
    name: "Sicilian Dragon",
    eco: "B78",
    side: "black",
    category: "semi-open",
    style: "aggressive",
    difficulty: "advanced",
    moves: san("e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 Bc4 Bd7 O-O-O Rc8 Bb3 Ne5"),
    keyPositionPly: 10,
    chapters: [chapter(2, "The Sicilian"), chapter(10, "Key position"), chapter(12, "Dragon bishop"), chapter(19, "Yugoslav Attack")],
    summary:
      "The Dragon puts the dark-squared bishop on g7, where it stares down the long diagonal. White's sharpest answer is the Yugoslav Attack: Be3, f3, Qd2, Bc4, and queenside castling, then a pawn storm with h4–h5. Black's counterplay is a rook on the c-file and a knight on e5, often with a sacrifice on c3.",
    keyIdeas: [
      "The bishop on g7 is the Dragon. Open the long diagonal and it becomes enormous.",
      "White's attack runs Bh6, h4, and h5, trying to trade the Dragon bishop and open the h-file.",
      "Black's rook belongs on c8. The exchange sacrifice ...Rxc3 is a standard resource, not a desperation.",
      "...Ne5 attacks the bishop and supports both ...Nc4 and the sacrifice on c3.",
    ],
    traps: [
      {
        name: "A slow move in the Yugoslav",
        short: "Once White castles long it's a race. A quiet ...a6 lets h4–h5 and Bh6 land first.",
        description:
          "Once White has castled long, the attack is a race. A quiet move like ...a6 without ...Rc8 or ...Ne5 lets h4–h5 and Bh6 land first.",
      },
      {
        name: "Trading the Dragon bishop for nothing",
        short: "Don't let Bh6 trade off the g7-bishop for free. Answer with c-file counterplay.",
        description:
          "If White plays Bh6 and you trade on h6 without compensation, the dark squares around your king collapse. Make White earn that trade, or meet it with counterplay on the c-file.",
      },
    ],
    variations: [
      {
        name: "Classical Dragon",
        moves: san("e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be2 Bg7 O-O O-O Be3 Nc6 Qd2"),
        chapters: [chapter(11, "Classical Be2"), chapter(14, "Both kings castled")],
        annotations: {
          10: "6.Be2 — White castles short and avoids the all-out Yugoslav race.",
        },
        arrows: { 11: [arrow("g7", "a1")] },
      },
      {
        name: "Accelerated Dragon",
        moves: san("e4 c5 Nf3 Nc6 d4 cxd4 Nxd4 g6 Nc3 Bg7 Be3 Nf6 Bc4 O-O Bb3"),
        chapters: [chapter(8, "Accelerated fianchetto"), chapter(15, "Bishop to b3")],
        annotations: {
          7: "4...g6 — Black fianchettoes before ...d6, keeping ...d5 in one move as a threat.",
          14: "8.Bb3 — steps off the ...Nxe4 tactics and keeps the bishop aimed at f7.",
        },
        arrows: { 9: [arrow("g7", "a1")], 12: [arrow("c4", "f7")] },
      },
    ],
    annotations: {
      9: "5...g6 — the Dragon. The bishop will sit on g7 and breathe down the long diagonal.",
      11: "6...Bg7 — that diagonal is the soul of the line.",
      18: "10.O-O-O — the Yugoslav Attack. White intends Bh6, h4, and h5.",
      21: "11...Ne5 — the knight eyes c4 and supports a rook sacrifice on c3.",
    },
    arrows: {
      11: [arrow("g7", "a1")],
      21: [arrow("e5", "c4")],
      19: [arrow("c8", "c3")],
    },
  }),
  opening({
    id: "french-defense",
    name: "French Defense",
    eco: "C11",
    side: "black",
    category: "semi-open",
    style: "solid",
    difficulty: "intermediate",
    moves: san("e4 e6 d4 d5 Nc3 Nf6 e5 Nfd7 f4 c5 Nf3 Nc6 Be3 cxd4 Nxd4 Bc5"),
    keyPositionPly: 6,
    chapters: [chapter(2, "The French"), chapter(6, "Key position"), chapter(7, "Pawn chain set"), chapter(10, "Black strikes the base")],
    summary:
      "The French challenges e4 with ...d5 after 1...e6. White usually pushes e5, and the pawn chain e5–d4 against d5 and c5 defines the opening. Black accepts a restricted light-squared bishop in return for a solid center and a clear plan against d4.",
    keyIdeas: [
      "The structure is a chain. White plays on the kingside; Black plays against d4 with ...c5.",
      "...Nc6, ...Qb6, and pressure down the c-file are Black's counterplay.",
      "The light-squared bishop on c8 is the problem piece. ...b6 and ...Ba6, or a later ...f6, are ways to activate it.",
      "White uses f4, Nf3, and sometimes Qg4 to turn the space advantage into an attack.",
    ],
    traps: [
      {
        name: "Winawer queen raid",
        short: "Against 7.Qg4, play 7...Qc7 only if you know the poisoned pawn. 7...O-O is simpler.",
        description:
          "In the Winawer, 7.Qg4 attacks g7. If you don't know the poisoned-pawn line (7...Qc7 8.Qxg7 Rg8 9.Qxh7), don't grab pawns — develop with 7.Nf3 ideas or learn the line properly first.",
      },
      {
        name: "The bad bishop",
        short: "Don't leave the c8-bishop buried. Plan ...b6 and ...Ba6, or a pawn break, early.",
        description:
          "Closing the center with ...e6 and ...d5 and then never finding a square for the c8-bishop leaves you a piece down in spirit. Plan ...b6 or a pawn break before you run out of moves.",
      },
    ],
    variations: [
      {
        name: "Winawer Poisoned Pawn",
        moves: san("e4 e6 d4 d5 Nc3 Bb4 e5 c5 a3 Bxc3+ bxc3 Ne7 Qg4 Qc7 Qxg7 Rg8 Qxh7 cxd4"),
        chapters: [chapter(6, "Winawer pin"), chapter(10, "Bishop for knight"), chapter(13, "Queen raids g7")],
        annotations: {
          5: "3...Bb4 — the Winawer pin on the c3-knight.",
          9: "5...Bxc3+ — Black doubles the c-pawns on purpose. They are both a target and a battering ram.",
          12: "7.Qg4 — White attacks g7. What follows is concrete calculation, not a quiet French.",
        },
        arrows: { 5: [arrow("b4", "e1")], 12: [arrow("g4", "g7")] },
      },
      {
        name: "Tarrasch Variation",
        moves: san("e4 e6 d4 d5 Nd2 Nf6 e5 Nfd7 Bd3 c5 c3 Nc6 Ne2 cxd4 cxd4"),
        chapters: [chapter(5, "Tarrasch Nd2"), chapter(10, "The ...c5 break")],
        annotations: {
          4: "3.Nd2 — the Tarrasch. White avoids the Winawer pin by putting the knight on d2.",
          12: "7.Ne2 — overprotects d4 and keeps the c-pawn free to recapture.",
        },
        arrows: { 8: [arrow("d3", "h7")], 9: [arrow("c5", "d4")] },
      },
    ],
    annotations: {
      1: "1...e6 — Black prepares ...d5 and accepts a cramped light-squared bishop for a solid center.",
      6: "4.e5 — gains space and kicks the knight. The chain e5–d4 against ...d5 and ...c5 is the French.",
      9: "5...c5 — the thematic break against d4.",
      15: "8...Bc5 — pressure on the knight that just recaptured on d4.",
    },
    arrows: {
      6: [arrow("e5", "f6")],
      9: [arrow("c5", "d4")],
      15: [arrow("c5", "d4")],
    },
  }),
  opening({
    id: "caro-kann",
    name: "Caro-Kann Defense",
    eco: "B18",
    side: "black",
    category: "semi-open",
    style: "solid",
    difficulty: "beginner",
    moves: san("e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7 h5 Bh7 Bd3 Bxd3 Qxd3 e6 Bd2 Ngf6 O-O-O"),
    keyPositionPly: 8,
    chapters: [chapter(2, "The Caro-Kann"), chapter(8, "Key position"), chapter(11, "h-pawn hunts the bishop"), chapter(18, "Bishops come off")],
    summary:
      "The Caro-Kann supports ...d5 with ...c6, so the light-squared bishop is not locked in the way it is in the French. In the classical line Black develops that bishop to f5, meets h4–h5 with a small retreat, and reaches a solid position with no structural weaknesses. It is one of the soundest defenses to 1.e4.",
    keyIdeas: [
      "...c6 supports d5 without blocking the c8-bishop.",
      "Develop the bishop to f5 or g4 before you play ...e6.",
      "White's h4–h5 is the try to bother the bishop. ...h6 gives it a retreat square on h7.",
      "After the bishops are traded, Black castles and looks for ...c5 or a quiet endgame.",
    ],
    traps: [
      {
        name: "Nd6 mate",
        short: "After 4...Nd7 5.Qe2, 5...Ngf6?? allows 6.Nd6 mate. Play 5...Ndf6.",
        description:
          "1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 Ngf6?? 6.Nd6 is mate. Develop the bishop, or play ...Ndf6, before ...Ngf6.",
      },
      {
        name: "The bishop hunt",
        short: "In the Advance, h4–h5 and g4 can trap a bishop on f5. Play ...h6 or plan its retreat.",
        description:
          "In the Advance, h4–h5–g4 can trap a bishop on f5 that has no retreat. Play ...h6 or know which square the bishop is going to before you ignore the pawns.",
      },
    ],
    variations: [
      {
        name: "Advance Variation",
        moves: san("e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3 cxd4 Nxd4 Ne7"),
        chapters: [chapter(5, "Advance push"), chapter(10, "The ...c5 break")],
        annotations: {
          4: "3.e5 — White keeps a space wedge. Black's bishop is already outside the chain, which is the point of the Caro.",
          9: "5...c5 — the same break as the French, with a better bishop.",
        },
        arrows: { 4: [arrow("e5", "f6")], 5: [arrow("f5", "c2")] },
      },
      {
        name: "Panov Attack",
        moves: san("e4 c6 d4 d5 exd5 cxd5 c4 Nf6 Nc3 e6 Nf3 Bb4 cxd5 Nxd5 Bd2"),
        chapters: [chapter(7, "Panov c4"), chapter(12, "Bishop pins")],
        annotations: {
          6: "4.c4 — the Panov turns the Caro-Kann into an isolated-pawn position full of piece play.",
          11: "6...Bb4 — pins the knight that attacks d5.",
        },
        arrows: { 6: [arrow("c4", "d5")], 11: [arrow("b4", "e1")] },
      },
    ],
    annotations: {
      1: "1...c6 — supports ...d5 without blocking the light-squared bishop.",
      7: "4...Bf5 — the bishop develops outside the pawn chain, before ...e6.",
      10: "6.h4 — threatens to trap the bishop with h5. ...h6 makes a hole for it on h7.",
      17: "9...Bxd3 — Black gives up the bishop pair for a solid position and no pawn weaknesses.",
      22: "12.O-O-O — White castles long and keeps a small space edge. Black's position is built to last.",
    },
    arrows: {
      10: [arrow("h4", "h5")],
      16: [arrow("d3", "h7")],
      1: [arrow("c6", "d5")],
    },
  }),
  opening({
    id: "pirc-defense",
    name: "Pirc Defense",
    eco: "B08",
    side: "black",
    category: "semi-open",
    style: "solid",
    difficulty: "intermediate",
    moves: san("e4 d6 d4 Nf6 Nc3 g6 Nf3 Bg7 Be2 O-O O-O c6 a4 Nbd7"),
    keyPositionPly: 6,
    chapters: [chapter(2, "The Pirc"), chapter(6, "Key position"), chapter(10, "Black castles"), chapter(13, "White gains space")],
    summary:
      "The Pirc lets White build a classical center and then counterattacks it with a kingside fianchetto. Black does not occupy the center with pawns on move one. The plan is to castle, play ...c6 or ...e5, and chip at d4 once the pieces are out. It is flexible, a little passive if you delay the breaks, and very sound.",
    keyIdeas: [
      "White is allowed a pawn center. Black's compensation is the bishop on g7 and a later pawn break.",
      "...c6 prepares ...b5 and keeps ...d5 or ...e5 available.",
      "White's a4 is a useful restraining move against ...b5.",
      "Choose a break — ...e5, ...c5, or ...b5 — and play it. A Pirc with no break is just a smaller position.",
    ],
    traps: [
      {
        name: "No pawn break",
        short: "Shuffling while White plays e5 or f4–f5 invites a pawn storm. Play ...e5 or ...c5.",
        description:
          "Castling and then shuffling pieces while White plays e5 or f4–f5 leaves the king under a pawn storm. ...e5 or ...c5 has to happen.",
      },
    ],
    variations: [
      {
        name: "Austrian Attack",
        moves: san("e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 Nf3 O-O Bd3 Nc6 O-O"),
        chapters: [chapter(7, "Austrian pawn storm"), chapter(12, "Knight to c6")],
        annotations: {
          6: "4.f4 — White builds a broad pawn center and intends e5 or f5.",
          11: "6...Nc6 — immediate pressure on d4.",
        },
        arrows: { 6: [arrow("f4", "f5")], 7: [arrow("g7", "d4")] },
      },
      {
        name: "150 Attack",
        moves: san("e4 d6 d4 Nf6 Nc3 g6 Be3 Bg7 Qd2 c6 f3 b5 O-O-O"),
        chapters: [chapter(7, "150 setup"), chapter(12, "Black's queenside play")],
        annotations: {
          6: "4.Be3 — the start of the 150 Attack. Queen to d2, castle long, then Bh6 and a kingside storm.",
          11: "6...b5 — Black does not wait. The queenside pawns are the counterattack.",
        },
        arrows: { 8: [arrow("e3", "h6")], 11: [arrow("b5", "b4")] },
      },
    ],
    annotations: {
      1: "1...d6 — Black lets White build a center, then fianchettoes and undermines it.",
      7: "4...Bg7 — the bishop eyes d4 from a distance.",
      11: "6...c6 — prepares ...b5 and a later ...e5 or ...d5.",
      12: "7.a4 — White puts a foot down on ...b5.",
    },
    arrows: {
      7: [arrow("g7", "d4")],
      11: [arrow("c6", "b5")],
      12: [arrow("a4", "b5")],
    },
  }),
  opening({
    id: "scandinavian-defense",
    name: "Scandinavian Defense",
    eco: "B01",
    side: "black",
    category: "semi-open",
    style: "aggressive",
    difficulty: "beginner",
    moves: san("e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 Bf5 Bc4 c6 Bd2 e6 Qe2 Bb4"),
    keyPositionPly: 6,
    chapters: [chapter(2, "The Scandinavian"), chapter(6, "Key position"), chapter(10, "Bishop out first"), chapter(16, "Bishop pins")],
    summary:
      "The Scandinavian challenges e4 on the first move. Black recaptures on d5 with the queen, loses a tempo to Nc3, and then develops quickly around that queen on a5. It is direct, easy to learn, and gives Black active pieces if the queen is not left wandering in the center.",
    keyIdeas: [
      "3.Nc3 gains a tempo on the queen. 3...Qa5 is the classical square; 3...Qd6 is the modern one.",
      "Get the light-squared bishop out to f5 or g4 before ...e6.",
      "...c6 supports the center and gives the queen a retreat.",
      "...Bb4 pins the knight that has been chasing the queen since move three.",
    ],
    traps: [
      {
        name: "The wandering queen",
        short: "After 3.Nc3, put the queen on a5 or d6 and develop. Don't move it a third time.",
        description:
          "3...Qe6? or a queen that stays on d5 gets hit again and again. Qa5 or Qd6, then develop. Don't move the queen a third time without a reason.",
      },
      {
        name: "Nd5 ideas",
        short: "With Bc4 and Bd2 in, Nd5 can fork a queen on a5 and the c7-pawn. Keep ...c6 in.",
        description:
          "Once White has Bc4 and Bd2, Nd5 can fork a queen that stayed on a5 and a loose c7. Keep ...c6 in, and don't ignore a knight jump into the center.",
      },
    ],
    variations: [
      {
        name: "Modern 3...Qd6",
        moves: san("e4 d5 exd5 Qxd5 Nc3 Qd6 d4 Nf6 Nf3 a6 g3 Bg4 Bg2 Nc6"),
        chapters: [chapter(6, "Queen to d6"), chapter(12, "Bishop pins")],
        annotations: {
          5: "3...Qd6 — the modern square. The queen leaves a5 and keeps an eye on the center.",
          11: "6...Bg4 — the pin on f3, before White finishes the fianchetto.",
        },
        arrows: { 5: [arrow("d6", "d4")], 11: [arrow("g4", "d1")] },
      },
    ],
    annotations: {
      1: "1...d5 — an immediate challenge. Black accepts an early queen move in return for free development.",
      4: "3.Nc3 — the tempo-gaining move. The queen steps to a5.",
      9: "5...Bf5 — develop the bishop before ...e6, the same idea as the Caro-Kann.",
      15: "8...Bb4 — pins the knight that has been hunting the queen.",
    },
    arrows: {
      4: [arrow("c3", "d5")],
      10: [arrow("c4", "f7")],
      15: [arrow("b4", "e1")],
    },
  }),
  opening({
    id: "alekhine-defense",
    name: "Alekhine's Defense",
    eco: "B05",
    side: "black",
    category: "semi-open",
    style: "aggressive",
    difficulty: "advanced",
    moves: san("e4 Nf6 e5 Nd5 d4 d6 Nf3 Bg4 Be2 e6 O-O Be7 c4 Nb6"),
    keyPositionPly: 6,
    chapters: [chapter(2, "The Alekhine"), chapter(6, "Key position"), chapter(8, "Bishop pins"), chapter(14, "Knight drops back")],
    summary:
      "Alekhine's Defense invites White's pawns forward with 1...Nf6 and then attacks the overextended center. It is a hypermodern opening with a concrete sting: if White pushes too many pawns without developing, they become targets; if Black never undermines them, the space advantage just rolls forward.",
    keyIdeas: [
      "1...Nf6 provokes e5. The knight will be kicked again by c4, and that is part of the plan.",
      "...d6 is the first chip at the e5-pawn. ...Bg4 pins the knight that defends the center.",
      "White should develop (Nf3, Be2, O-O) before pushing every pawn.",
      "Black's counterplay is ...c5 or ...dxe5 once the pieces are out, not an early all-in attack.",
    ],
    traps: [
      {
        name: "Four pawns, no pieces",
        short: "The Four Pawns needs White's pieces behind the pawns. Hit the center before they arrive.",
        description:
          "The Four Pawns Attack (4.c4 and 5.f4) is crushing if White finishes development, and collapsing if White doesn't. Don't play it as a pawn avalanche with the king still on e1.",
      },
      {
        name: "Chasing without a break",
        short: "Moving only the knight lets White's center set like a wall. Follow up with ...d6 or ...c5.",
        description:
          "If Black only moves the knight — f6, d5, b6, d7 — and never plays ...d6 or ...c5, White's center is just a wall. The provocation has to be followed by a pawn break.",
      },
    ],
    variations: [
      {
        name: "Four Pawns Attack",
        moves: san("e4 Nf6 e5 Nd5 d4 d6 c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5 Nc3 e6"),
        chapters: [chapter(9, "Four pawns"), chapter(12, "Black hits the center")],
        annotations: {
          8: "5.f4 — four pawns abreast. Enormous space, and a target if development lags.",
          11: "6...Nc6 — pressure on d4, the square the pawn center has to keep defended.",
        },
        arrows: { 8: [arrow("f4", "f5")], 11: [arrow("c6", "d4")] },
      },
    ],
    annotations: {
      1: "1...Nf6 — provokes the e-pawn forward. Black will chip at the center later.",
      2: "2.e5 — White accepts the challenge and gains space.",
      5: "3...d6 — the first strike against e5.",
      7: "4...Bg4 — pins the knight that helps hold the center together.",
      12: "7.c4 — asks the knight on d5 to step aside.",
    },
    arrows: {
      2: [arrow("e5", "f6")],
      7: [arrow("g4", "d1")],
      5: [arrow("d6", "e5")],
    },
  }),
  opening({
    id: "queens-gambit-accepted",
    name: "Queen's Gambit Accepted",
    eco: "D26",
    side: "black",
    category: "closed",
    style: "positional",
    difficulty: "intermediate",
    moves: san("d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6 Qe2 b5 Bb3 Bb7 Rd1 Nbd7"),
    keyPositionPly: 6,
    chapters: [chapter(4, "Gambit accepted"), chapter(6, "Key position"), chapter(10, "The ...c5 break"), chapter(16, "Bishop on the long diagonal")],
    summary:
      "The Queen's Gambit offers the c-pawn, and in the Accepted Black actually takes it. The pawn is a loan: Black gives it back with ...c5 and ...a6, and in return the pieces come out freely, including the light-squared bishop to b7. White recaptures, castles, and uses the half-open c-file and a central pawn majority.",
    keyIdeas: [
      "The c4-pawn is not a gift. Take it, develop, and return it with ...c5.",
      "...a6 and ...b5 gain space and let the bishop reach b7, its best square.",
      "White plays Qe2 and Rd1 so that the d-file is ready when the center opens.",
      "Black should not fall behind in development while holding onto the pawn.",
    ],
    traps: [
      {
        name: "Holding the pawn",
        short: "An early ...b5 to keep c4 drops it to a4. Give the pawn back and develop.",
        description:
          "...b5 too early, without ...a6 and a developed kingside, drops the pawn to a4 or loses the queen's time. Give the pawn back and get the pieces out.",
      },
    ],
    variations: [
      {
        name: "Central Variation 3.e4",
        moves: san("d4 d5 c4 dxc4 e4 e5 Nf3 exd4 Bxc4 Nc6 O-O Be6"),
        chapters: [chapter(5, "Central 3.e4"), chapter(6, "Black strikes back")],
        annotations: {
          4: "3.e4 — White occupies the center instead of the quiet 3.Nf3.",
          5: "3...e5 — the direct counter. Black gives the pawn back to break the center up.",
          11: "6...Be6 — offers a trade of White's dangerous light-squared bishop.",
        },
        arrows: { 4: [arrow("e4", "d5")], 8: [arrow("c4", "f7")] },
      },
    ],
    annotations: {
      2: "2.c4 — the Queen's Gambit. The pawn is offered, not given away.",
      3: "2...dxc4 — the Accepted. Black takes and will return the pawn after ...c5.",
      9: "5...c5 — the counterstrike against d4. This is why Black accepted.",
      15: "8...Bb7 — the light bishop, so often bad in queen's pawn games, lands on the long diagonal.",
    },
    arrows: {
      2: [arrow("c4", "d5")],
      9: [arrow("c5", "d4")],
      15: [arrow("b7", "e4")],
    },
  }),
  opening({
    id: "queens-gambit-declined",
    name: "Queen's Gambit Declined",
    eco: "D63",
    side: "black",
    category: "closed",
    style: "positional",
    difficulty: "intermediate",
    moves: san("d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7 Rc1 c6 Bd3 dxc4 Bxc4 Nd5 Bxe7 Qxe7"),
    keyPositionPly: 8,
    chapters: [chapter(4, "Gambit declined"), chapter(8, "Key position"), chapter(14, "Solid ...c6"), chapter(18, "Freeing maneuver")],
    summary:
      "The Queen's Gambit Declined is the classical answer to 1.d4. Black holds d5 with ...e6, develops solidly, and looks for the right moment to capture on c4 and play ...Nd5 or ...e5. White pins the f6-knight with Bg5 and puts a rook on the c-file. It is the blueprint for closed positional chess.",
    keyIdeas: [
      "Black keeps a firm foothold on d5 and only gives it up when ...Nd5 or ...e5 follows.",
      "Bg5 pins the knight on f6. ...Be7 breaks that pin.",
      "The c-file is White's runway. Rc1, and later cxd5 or pressure after ...dxc4, is the plan.",
      "...c6 supports d5 and prepares the freeing ...dxc4 and ...Nd5.",
    ],
    traps: [
      {
        name: "Elephant Trap",
        short: "After 5.cxd5 exd5, 6.Nxd5?? loses a piece to 6...Nxd5 7.Bxd8 Bb4+.",
        description:
          "1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Nbd7 5.cxd5 exd5 6.Nxd5?? Nxd5 7.Bxd8 Bb4+ and Black wins a piece after 8.Qd2 Bxd2+ 9.Kxd2 Kxd8. Don't take on d5 while your bishop is loose on g5 and the king can be checked from b4.",
      },
    ],
    variations: [
      {
        name: "Tartakower Variation",
        moves: san("d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 h6 Bh4 b6 cxd5 Nxd5 Bxe7 Qxe7"),
        chapters: [chapter(12, "Bishop is asked"), chapter(14, "Tartakower ...b6")],
        annotations: {
          13: "7...b6 — the Tartakower. Black fianchettoes and keeps the structure flexible.",
          15: "8...Nxd5 — forces the dark bishops off and frees the position.",
        },
        arrows: { 13: [arrow("c8", "b7")] },
      },
      {
        name: "Exchange Variation",
        moves: san("d4 d5 c4 e6 Nc3 Nf6 cxd5 exd5 Bg5 Be7 e3 O-O Bd3 Nbd7 Nf3 Re8"),
        chapters: [chapter(8, "Pawns exchanged"), chapter(16, "Rook to e8")],
        annotations: {
          6: "4.cxd5 — the Carlsbad structure. White fixes the pawns and aims at a minority attack with b4–b5.",
          15: "8...Re8 — the rook belongs on the e-file for ...Ne4 or a central break.",
        },
        arrows: { 6: [arrow("c4", "d5")], 12: [arrow("d3", "h7")] },
      },
    ],
    annotations: {
      3: "2...e6 — the Declined. Black holds d5 and keeps a solid, slightly cramped position.",
      6: "4.Bg5 — pins the knight on f6 against the queen.",
      13: "7...c6 — supports d5 and prepares ...dxc4 followed by ...Nd5.",
      17: "9...Nd5 — the freeing move. Black offers trades and gets ready for ...e5.",
    },
    arrows: {
      6: [arrow("g5", "d8")],
      17: [arrow("d5", "c3")],
      12: [arrow("c1", "c6")],
    },
  }),
  opening({
    id: "slav-defense",
    name: "Slav Defense",
    eco: "D18",
    side: "black",
    category: "closed",
    style: "solid",
    difficulty: "intermediate",
    moves: san("d4 d5 c4 c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5 e3 e6 Bxc4 Bb4 O-O O-O Qe2"),
    keyPositionPly: 8,
    chapters: [chapter(4, "The Slav"), chapter(8, "Key position"), chapter(10, "Bishop gets out"), chapter(13, "Pawn regained")],
    summary:
      "The Slav supports d5 with ...c6 so the light-squared bishop can develop to f5, the piece the Queen's Gambit Declined struggles to activate. White stops ...b5 with a4, recaptures the pawn, and Black pins the knight with ...Bb4. It is solid, concrete, and one of the most reliable answers to 1.d4.",
    keyIdeas: [
      "...c6 holds d5 without shutting in the c8-bishop.",
      "Take on c4 only when the bishop can come to f5.",
      "White's a4 stops ...b5, the move that would try to hold the extra pawn.",
      "...Bb4 pins the c3-knight. White breaks the pin with Qe2 or Bd2 and plays for e4.",
    ],
    traps: [
      {
        name: "...b5 too soon",
        short: "After ...dxc4, an unsupported ...b5 loses to a4. Get the bishop to f5 first.",
        description:
          "After ...dxc4, ...b5 without ...a6 or a developed bishop drops the pawn to a4, often with a check or a loose piece. a4 in the main line is White stopping that idea in advance.",
      },
    ],
    variations: [
      {
        name: "Meran Semi-Slav",
        moves: san("d4 d5 c4 c6 Nf3 Nf6 Nc3 e6 e3 Nbd7 Bd3 dxc4 Bxc4 b5 Bd3 Bb7"),
        chapters: [chapter(8, "Semi-Slav ...e6"), chapter(14, "Meran ...b5")],
        annotations: {
          8: "4...e6 — the Semi-Slav. Black keeps both the Slav pawn and a solid center, and the light bishop waits.",
          13: "7...b5 — the Meran expansion. It gains space and prepares ...Bb7 and ...c5.",
        },
        arrows: { 13: [arrow("b5", "c4")], 15: [arrow("b7", "e4")] },
      },
      {
        name: "Exchange Slav",
        moves: san("d4 d5 c4 c6 cxd5 cxd5 Nc3 Nf6 Nf3 Nc6 Bf4 Bf5 e3 e6"),
        chapters: [chapter(6, "Symmetrical center"), chapter(12, "Bishops mirror")],
        annotations: {
          4: "3.cxd5 — symmetrical and quiet. The fight moves to the c-file and the minor pieces.",
          11: "6...Bf5 — both light bishops develop before the e-pawns shut them in.",
        },
        arrows: { 10: [arrow("f4", "d6")], 11: [arrow("f5", "d3")] },
      },
    ],
    annotations: {
      3: "2...c6 — the Slav. It supports d5 without shutting in the light-squared bishop.",
      7: "4...dxc4 — Black takes, but only once the bishop can come to f5.",
      8: "5.a4 — stops ...b5, the move that would hold the pawn.",
      9: "5...Bf5 — the bishop is out. That was the idea of the whole defense.",
      13: "7...Bb4 — pins the knight, in the spirit of the Nimzo-Indian.",
    },
    arrows: {
      3: [arrow("c6", "d5")],
      9: [arrow("f5", "b1")],
      8: [arrow("a4", "b5")],
    },
  }),
  opening({
    id: "kings-indian",
    name: "King's Indian Defense",
    eco: "E97",
    side: "black",
    category: "indian",
    style: "aggressive",
    difficulty: "advanced",
    moves: san("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7"),
    keyPositionPly: 8,
    chapters: [chapter(6, "Fianchetto"), chapter(8, "Key position"), chapter(12, "The ...e5 break"), chapter(15, "Center closes")],
    summary:
      "The King's Indian lets White build a broad center and then strikes back with ...e5 and a kingside attack. In the classical Mar del Plata, White closes the center with d5 and expands on the queenside, while Black reroutes a knight via e7 and prepares ...f5. It is a race, and both plans are clear.",
    keyIdeas: [
      "The bishop on g7 is blocked by ...e5 for a while. The kingside pawn storm is what opens it.",
      "After d5, White's play is c5, b4, and a queenside minority or majority attack.",
      "Black's play is ...Ne7, ...Nd7, ...f5, and ...f4. Don't defend passively on the queenside.",
      "King safety depends on who is faster. Castle early, then commit to your wing.",
    ],
    traps: [
      {
        name: "Defending the wrong wing",
        short: "In the Mar del Plata, race White's c5 with ...f5. Slow defense loses the race.",
        description:
          "In the Mar del Plata, meeting c5 with slow defensive moves and never playing ...f5 lets White's queenside pawns arrive first. The attack on the king is your compensation. Play it.",
      },
      {
        name: "Sämisch wall",
        short: "Against f3 and Be3, follow ...e5 with ...f5, often prepared by ...Nh5.",
        description:
          "Against f3 and Be3, ...e5 followed by no pawn break leaves the g7-bishop staring at its own pawn. ...f5, often prepared by ...Nh5, is the break.",
      },
    ],
    variations: [
      {
        name: "Sämisch Variation",
        moves: san("d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5 Nh5"),
        chapters: [chapter(9, "Sämisch f3"), chapter(14, "Knight to h5")],
        annotations: {
          8: "5.f3 — the Sämisch wall. White will often castle queenside and play for space on the kingside.",
          13: "7...Nh5 — clears the way for ...f5 and eyes the f4-square.",
        },
        arrows: { 8: [arrow("f3", "e4")], 13: [arrow("h5", "f4")] },
      },
      {
        name: "Fianchetto System",
        moves: san("d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O g3 d6 Bg2 e5 O-O Nc6"),
        chapters: [chapter(9, "White fianchettoes"), chapter(12, "The ...e5 break")],
        annotations: {
          8: "5.g3 — White fianchettoes too. The game becomes a fight of pawn breaks rather than a direct attack.",
          11: "6...e5 — claims central space before White is fully coordinated.",
        },
        arrows: { 5: [arrow("g7", "d4")], 10: [arrow("g2", "d5")] },
      },
    ],
    annotations: {
      5: "3...Bg7 — the King's Indian bishop. It waits behind ...e5 until the kingside opens.",
      11: "6...e5 — stakes a claim in the center and accepts a space disadvantage.",
      14: "8.d5 — closes the center. White will play on the queenside, Black on the kingside.",
      15: "8...Ne7 — the knight steps off c6 so the f-pawn can advance, and it can reroute to g6.",
    },
    arrows: {
      5: [arrow("g7", "a1")],
      11: [arrow("e5", "d4")],
      15: [arrow("f7", "f5")],
    },
  }),
  opening({
    id: "nimzo-indian",
    name: "Nimzo-Indian Defense",
    eco: "E54",
    side: "black",
    category: "indian",
    style: "positional",
    difficulty: "advanced",
    moves: san("d4 Nf6 c4 e6 Nc3 Bb4 e3 O-O Bd3 d5 Nf3 c5 O-O dxc4 Bxc4 Nc6"),
    keyPositionPly: 6,
    chapters: [chapter(6, "Key position"), chapter(7, "Rubinstein e3"), chapter(12, "Black challenges the center"), chapter(15, "Pawn regained")],
    summary:
      "The Nimzo-Indian pins the c3-knight with ...Bb4 and threatens to double White's c-pawns. In the Rubinstein variation White ignores the pin for a move, plays e3 and Bd3, and fights in the center. Black strikes with ...d5 and ...c5, gives the pawn back, and develops the knight to c6. It is the most classical of the Indian defenses.",
    keyIdeas: [
      "The pin on c3 is the point. Trading on c3 doubles White's pawns only if you then attack them.",
      "Rubinstein (4.e3) declines to spend a tempo on a3 and just develops.",
      "...c5 and ...d5 together stop White from owning the center for free.",
      "After ...dxc4 and ...Nc6, Black has easy development and pressure on d4.",
    ],
    traps: [
      {
        name: "Trading and forgetting the pawns",
        short: "If you take on c3, attack the doubled pawns with ...c5 and ...d5, or keep the pin.",
        description:
          "...Bxc3 without ...c5 and ...d5 just hands White the bishop pair and a repaired center. If you double the pawns, attack them. If you keep the pin, keep it.",
      },
    ],
    variations: [
      {
        name: "Classical 4.Qc2",
        moves: san("d4 Nf6 c4 e6 Nc3 Bb4 Qc2 O-O a3 Bxc3+ Qxc3 d5 Nf3 dxc4 Qxc4 b6"),
        chapters: [chapter(7, "Queen to c2"), chapter(10, "Bishop pair given up")],
        annotations: {
          6: "4.Qc2 — White defends the knight and will recapture on c3 with the queen, keeping the pawns healthy.",
          9: "5...Bxc3+ — Black gives up the bishop pair for a lead in development and central pressure.",
        },
        arrows: { 5: [arrow("b4", "e1")], 6: [arrow("c2", "c3")] },
      },
      {
        name: "Sämisch 4.a3",
        moves: san("d4 Nf6 c4 e6 Nc3 Bb4 a3 Bxc3+ bxc3 c5 e3 O-O Bd3 Nc6 Ne2 b6"),
        chapters: [chapter(8, "Doubled c-pawns"), chapter(15, "Knight to e2")],
        annotations: {
          6: "4.a3 — White forces the trade at once and accepts doubled c-pawns for the bishop pair.",
          14: "8.Ne2 — the knight develops without blocking the c-pawn, so c4 stays available.",
        },
        arrows: { 8: [arrow("c3", "d4")], 9: [arrow("c5", "d4")] },
      },
    ],
    annotations: {
      5: "3...Bb4 — pins the knight on c3 and threatens to double White's pawns.",
      6: "4.e3 — the Rubinstein. White declines a3 and simply develops.",
      11: "6...c5 — together with ...d5, this challenges the center before White consolidates.",
      13: "7...dxc4 — opens the position once Black's king is already safe.",
    },
    arrows: {
      5: [arrow("b4", "e1")],
      11: [arrow("c5", "d4")],
    },
  }),
  opening({
    id: "grunfeld-defense",
    name: "Grünfeld Defense",
    eco: "D85",
    side: "black",
    category: "indian",
    style: "aggressive",
    difficulty: "advanced",
    moves: san("d4 Nf6 c4 g6 Nc3 d5 cxd5 Nxd5 e4 Nxc3 bxc3 Bg7 Nf3 c5 Rb1 O-O Be2 Nc6"),
    keyPositionPly: 6,
    chapters: [chapter(6, "Key position"), chapter(9, "White builds the big center"), chapter(12, "Dragon bishop on the long diagonal"), chapter(15, "Rook to b1")],
    summary:
      "The Grünfeld looks like a King's Indian for two moves, then strikes with ...d5. In the Exchange variation White builds a huge pawn center and Black attacks it with ...c5, ...Nc6, and the bishop on g7. White's rook on b1 is the modern way to use the half-open b-file while the center pawns stay mobile.",
    keyIdeas: [
      "Black gives White the pawn center on purpose. The counterplay is ...c5 and the long diagonal.",
      "Rb1 discourages ...Qb6 and eyes b7 once the center opens.",
      "...Nc6 adds pressure to d4. The knight belongs there, not on d7, in the exchange line.",
      "Don't play ...e6 and ...b6 passively. If the center pawns are allowed to roll, the opening has failed.",
    ],
    traps: [
      {
        name: "The queen on a2",
        short: "In the Exchange lines, take on a2 with the queen only if you know its way out.",
        description:
          "In some exchange lines ...Qa5 and ...Qxa2 win a pawn and walk into a whole theory of queen traps. Don't take on a2 unless you know the escape squares.",
      },
    ],
    variations: [
      {
        name: "Russian System",
        moves: san("d4 Nf6 c4 g6 Nc3 d5 Nf3 Bg7 Qb3 dxc4 Qxc4 O-O e4 a6 Be2 b5 Qb3 c5"),
        chapters: [chapter(9, "Queen to b3"), chapter(16, "Queenside expansion")],
        annotations: {
          8: "5.Qb3 — the queen attacks d5 and drags Black's center open.",
          15: "8...b5 — gains time on the queen and starts the queenside counterplay.",
        },
        arrows: { 7: [arrow("g7", "a1")], 8: [arrow("b3", "d5")] },
      },
      {
        name: "4.Bf4",
        moves: san("d4 Nf6 c4 g6 Nc3 d5 Bf4 Bg7 e3 O-O Nf3 c5 dxc5 Qa5"),
        chapters: [chapter(7, "Bishop to f4"), chapter(14, "Pressure on c3")],
        annotations: {
          6: "4.Bf4 — a solid system. The bishop develops before the pawn chain closes.",
          13: "7...Qa5 — attacks the pawn on c5 and the knight on c3.",
        },
        arrows: { 7: [arrow("g7", "a1")], 13: [arrow("a5", "c3")] },
      },
    ],
    annotations: {
      5: "3...d5 — the Grünfeld strike. Black hits the center immediately.",
      8: "5.e4 — White takes the center. Pawns for piece pressure is the bargain.",
      11: "6...Bg7 — the long diagonal will aim at d4 once ...c5 opens it.",
      13: "7...c5 — the thematic break against the pawn center.",
      14: "8.Rb1 — the rook uses the half-open b-file and discourages ...Qb6.",
    },
    arrows: {
      11: [arrow("g7", "a1")],
      13: [arrow("c5", "d4")],
      14: [arrow("b1", "b7")],
    },
  }),
  opening({
    id: "queens-indian",
    name: "Queen's Indian Defense",
    eco: "E17",
    side: "black",
    category: "indian",
    style: "positional",
    difficulty: "intermediate",
    moves: san("d4 Nf6 c4 e6 Nf3 b6 g3 Bb7 Bg2 Be7 O-O O-O Nc3 Ne4"),
    keyPositionPly: 6,
    chapters: [chapter(6, "Key position"), chapter(8, "Bishop on the long diagonal"), chapter(14, "Knight jumps to e4")],
    summary:
      "The Queen's Indian fights for e4 with a bishop on b7 instead of pinning the knight as in the Nimzo. White fianchettoes, Black develops calmly, and ...Ne4 is the move that plants a piece in the center. It is positional, resilient, and a natural partner to the Nimzo-Indian when White has played Nf3 instead of Nc3.",
    keyIdeas: [
      "...b6 and ...Bb7 fight for e4 and the long diagonal.",
      "White's bishop on g2 opposes that bishop. Control of e4 is the theme.",
      "...Ne4 is the freeing jump. Play it before White can comfortably push e4.",
      "Against 4.a3, don't let the b7-bishop get buried behind ...d5 with no ...c5.",
    ],
    traps: [
      {
        name: "A buried bishop",
        short: "Against 4.a3 and d5, free the b7-bishop with ...c5 or trades before it's shut in.",
        description:
          "The Petrosian system with 4.a3 and Nc3 tries to shut the bishop on b7 with d5. If you play ...d5, follow up with ...c5 or piece trades so the bishop is not a tall pawn.",
      },
    ],
    variations: [
      {
        name: "Petrosian System",
        moves: san("d4 Nf6 c4 e6 Nf3 b6 a3 Bb7 Nc3 d5 cxd5 exd5"),
        chapters: [chapter(7, "Petrosian a3"), chapter(12, "Pawns exchanged")],
        annotations: {
          6: "4.a3 — stops ...Bb4 and prepares Nc3 and a clamp on the long diagonal.",
          9: "5...d5 — Black occupies the center anyway. The bishop on b7 needs a plan, usually ...c5.",
        },
        arrows: { 6: [arrow("a3", "b4")], 7: [arrow("b7", "e4")] },
      },
    ],
    annotations: {
      5: "3...b6 — the Queen's Indian. The bishop is going to b7 to fight for e4.",
      7: "4...Bb7 — already eyeing e4 and the long diagonal.",
      13: "7...Ne4 — the freeing jump, before White pushes e4 in comfort.",
    },
    arrows: {
      7: [arrow("b7", "e4")],
      13: [arrow("e4", "c3")],
      8: [arrow("g2", "b7")],
    },
  }),
  opening({
    id: "catalan-opening",
    name: "Catalan Opening",
    eco: "E04",
    side: "white",
    category: "closed",
    style: "positional",
    difficulty: "intermediate",
    moves: san("d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O dxc4 Qc2 a6 Qxc4 b5 Qc2 Bb7"),
    keyPositionPly: 8,
    chapters: [chapter(5, "Catalan bishop setup"), chapter(8, "Key position"), chapter(12, "Black takes on c4"), chapter(18, "Bishop on the long diagonal")],
    summary:
      "The Catalan is a Queen's Gambit with a fianchetto. White gives up the c-pawn in the Open variation and trusts the bishop on g2 to make Black's queenside uncomfortable. Black takes, plays ...a6 and ...b5, and opposes the long diagonal with ...Bb7. The pawn comes back; the diagonal is the real argument.",
    keyIdeas: [
      "The bishop on g2 is the opening. Every central trade makes it stronger.",
      "In the Open Catalan, Qc2 wins the pawn back or forces Black to spend time holding it.",
      "...a6, ...b5, and ...Bb7 is Black's clean way to develop and blunt that bishop.",
      "Look at a8 before you push pawns on the long diagonal. The bishop on g2 bites.",
    ],
    traps: [
      {
        name: "The long diagonal",
        short: "Black's ...b5 or ...c5 can open the g2-bishop onto a8 or c6. Watch for it.",
        description:
          "...b5 and ...c5 can uncover the bishop on g2 against a rook on a8 or a knight on c6. Check the diagonal before the pawn push, not after the piece falls.",
      },
    ],
    variations: [
      {
        name: "Closed Catalan",
        moves: san("d4 Nf6 c4 e6 g3 d5 Bg2 Be7 Nf3 O-O O-O c6 Qc2 Nbd7 b3 b6"),
        chapters: [chapter(12, "Closed ...c6"), chapter(15, "b3 prepares Bb2")],
        annotations: {
          11: "6...c6 — Black holds the center instead of taking on c4.",
          14: "8.b3 — prepares Bb2, so both of White's bishops end up on long diagonals.",
        },
        arrows: { 6: [arrow("g2", "a8")], 14: [arrow("c1", "b2")] },
      },
    ],
    annotations: {
      4: "3.g3 — the Catalan. A Queen's Gambit with a fianchettoed bishop.",
      6: "4.Bg2 — the bishop will rake the long diagonal once the center opens.",
      11: "6...dxc4 — the Open Catalan. Black takes the pawn and dares White to prove the diagonal is worth it.",
      17: "9...Bb7 — opposes the Catalan bishop. The pawn is given back; the piece play is the fight.",
    },
    arrows: {
      6: [arrow("g2", "a8")],
      12: [arrow("c2", "c4")],
      17: [arrow("b7", "g2")],
    },
  }),
  opening({
    id: "london-system",
    name: "London System",
    eco: "D02",
    side: "white",
    category: "closed",
    style: "solid",
    difficulty: "beginner",
    moves: san("d4 d5 Nf3 Nf6 Bf4 e6 e3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6"),
    keyPositionPly: 6,
    chapters: [chapter(5, "London bishop"), chapter(6, "Key position"), chapter(9, "Bishop retreats to g3"), chapter(12, "The ...c5 break")],
    summary:
      "The London develops the dark-squared bishop to f4 before the e-pawn steps to e3, so the bishop is not buried. The setup is the same against almost anything: d4, Nf3, Bf4, e3, c3, Nbd2. It is easy to learn, hard to refute, and only dull if White never chooses between e4 and a queenside plan.",
    keyIdeas: [
      "Bishop to f4 first, then e3. That is the whole move-order trick.",
      "Against ...Bd6, Bg3 keeps the bishop. Trading on d6 gives Black the half-open e-file.",
      "The plan is c3, Nbd2, and then either e4 or a slow queenside expansion.",
      "Black's counterplay is ...c5. Meet it with c3 and calm development, not a panicked c4.",
    ],
    traps: [
      {
        name: "c4 too soon",
        short: "An early c4 makes it a worse Queen's Gambit. Keep the c3 triangle instead.",
        description:
          "Playing c4 early turns the London into a slightly worse Queen's Gambit and leaves the bishop on f4 offside. Keep the triangle with c3 unless you have a concrete reason to change systems.",
      },
      {
        name: "Trading on d6 by reflex",
        short: "Meet ...Bd6 with Bg3 rather than trading on d6 by habit.",
        description:
          "Bxd6 cxd6 hands Black a pawn toward your king and the e-file. Bg3 keeps the tension and is usually the better recapture-avoidance.",
      },
    ],
    variations: [
      {
        name: "London vs fianchetto",
        moves: san("d4 Nf6 Nf3 g6 Bf4 Bg7 e3 d6 h3 O-O Be2 Nbd7 O-O"),
        chapters: [chapter(5, "London bishop"), chapter(9, "Bolt-hole on h3")],
        annotations: {
          4: "3.Bf4 — the same bishop, now against a kingside fianchetto.",
          8: "5.h3 — stops ...Nh5 and ...Ng4 from harassing the bishop.",
        },
        arrows: { 4: [arrow("f4", "d6")], 5: [arrow("g7", "d4")] },
      },
    ],
    annotations: {
      4: "3.Bf4 — the London bishop develops outside the pawn chain, before e3.",
      7: "4...Bd6 — the direct challenge. White can trade or drop the bishop back.",
      8: "5.Bg3 — keeps the bishop. The trade on d6 would help Black's structure.",
      11: "6...c5 — Black's counterplay against the solid triangle.",
    },
    arrows: {
      4: [arrow("f4", "c7")],
      11: [arrow("c5", "d4")],
      8: [arrow("g3", "d6")],
    },
  }),
  opening({
    id: "dutch-defense",
    name: "Dutch Defense",
    eco: "A87",
    side: "black",
    category: "closed",
    style: "aggressive",
    difficulty: "intermediate",
    moves: san("d4 f5 g3 Nf6 Bg2 g6 Nf3 Bg7 O-O O-O c4 d6 Nc3 c6"),
    keyPositionPly: 6,
    chapters: [chapter(2, "The Dutch"), chapter(6, "Key position"), chapter(10, "Both kings castled"), chapter(12, "Black prepares ...e5")],
    summary:
      "The Dutch stakes a claim on e4 with 1...f5 and accepts a looser king in return. The Leningrad, the line here, is a King's Indian with ...f5 already played: fianchetto, castle, and prepare ...e5. It is aggressive and unbalancing, and it punishes a White player who treats it like a normal closed game.",
    keyIdeas: [
      "...f5 controls e4 and weakens the king. You need the bishop on g7 and a plan, not just the pawn move.",
      "The Leningrad break is ...e5, often prepared by ...d6 and ...Qe8.",
      "White fianchettoes, plays c4, and looks at the hole on e6 and the half-open e-file if the center opens.",
      "The Stonewall (...d5 and ...e6) is sturdier and leaves the c8-bishop with a problem to solve.",
    ],
    traps: [
      {
        name: "Staunton Gambit",
        short: "Meet 2.e4 by developing. Grabbing pawns with the king on e8 is how the gambit wins.",
        description:
          "2.e4 opens the position while Black's king is still loose. Meet it with a developing move. Grabbing pawns with the king on e8 is how the gambit scores.",
      },
      {
        name: "The buried Stonewall bishop",
        short: "Plan for the c8-bishop: ...b6 and ...Bb7, or ...Bd7–e8–h5.",
        description:
          "In the Stonewall, ...d5, ...e6, and ...f5 can leave the bishop on c8 inside the chain. ...Bd6 and ...Qe7 are right; forgetting the light bishop is not.",
      },
    ],
    variations: [
      {
        name: "Stonewall",
        moves: san("d4 f5 c4 Nf6 g3 e6 Bg2 d5 Nf3 c6 O-O Bd6 b3 Qe7"),
        chapters: [chapter(8, "Stonewall complete"), chapter(12, "Bishop to d6")],
        annotations: {
          7: "4...d5 — the Stonewall wedge on d5, e6, and f5. The light-squared bishop is the piece that suffers.",
          11: "6...Bd6 — points at White's kingside. The queen follows to e7.",
        },
        arrows: { 6: [arrow("g2", "d5")], 7: [arrow("f5", "e4")], 11: [arrow("d6", "h2")] },
      },
      {
        name: "Staunton Gambit",
        moves: san("d4 f5 e4 fxe4 Nc3 Nf6 Bg5 c6 f3 Qa5 Qd2 exf3 Nxf3"),
        chapters: [chapter(3, "Staunton Gambit"), chapter(7, "Bishop pins")],
        annotations: {
          2: "2.e4 — White opens the position immediately, before Black's king is safe.",
          6: "4.Bg5 — pins the knight on f6, the piece holding Black's center together.",
        },
        arrows: { 2: [arrow("e4", "f5")], 6: [arrow("g5", "d8")] },
      },
    ],
    annotations: {
      1: "1...f5 — the Dutch. Black claims e4 and accepts a permanently looser king.",
      5: "3...g6 — the Leningrad. A King's Indian with ...f5 already on the board.",
      7: "4...Bg7 — the bishop defends the king that ...f5 has exposed.",
      11: "6...d6 — keeps e5 available and prepares the central break.",
    },
    arrows: {
      1: [arrow("f5", "e4")],
      7: [arrow("g7", "a1")],
      11: [arrow("e7", "e5")],
    },
  }),
  opening({
    id: "english-opening",
    name: "English Opening",
    eco: "A29",
    side: "white",
    category: "flank",
    style: "positional",
    difficulty: "intermediate",
    moves: san("c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7"),
    keyPositionPly: 6,
    chapters: [chapter(1, "The English"), chapter(6, "Key position"), chapter(8, "Black strikes in the center"), chapter(12, "Knight drops back")],
    summary:
      "The English starts with 1.c4, a Sicilian played a move early with an extra tempo. Against 1...e5 the main line is a reversed Dragon: White fianchettoes, Black occupies d5, and the bishop on g2 does the long-range work. It is flexible, positional, and full of Sicilian ideas seen from the other side.",
    keyIdeas: [
      "You are playing a Sicilian as White, with an extra move. Use it to castle and then choose the break.",
      "The bishop on g2 pressures d5. Trades in the center usually help that bishop.",
      "...Nb6 steps off the long diagonal and eyes the queenside.",
      "If Black plays ...Bb4 and ...e4, have Ng5 or Ne1 ready for the knight on f3.",
    ],
    traps: [
      {
        name: "The kicked knight",
        short: "After ...Bb4 and ...e4, move the f3-knight: Ng5 attacks, Ne1 holds.",
        description:
          "After ...Bb4 and ...e4 the knight on f3 has to move. Ng5 hits e4 and f7; Ne1 is the solid retreat. Don't drop the knight or open the e-file with your king still in the center.",
      },
    ],
    variations: [
      {
        name: "Symmetrical English",
        moves: san("c4 c5 Nc3 Nc6 g3 g6 Bg2 Bg7 Nf3 Nf6 O-O O-O d3"),
        chapters: [chapter(2, "Symmetrical reply"), chapter(12, "Mirror image")],
        annotations: {
          1: "1...c5 — the symmetrical English. The player who breaks with d4 or ...d5 has to be ready.",
          12: "7.d3 — keeps the center flexible. d4 can wait until the rooks are placed.",
        },
        arrows: { 6: [arrow("g2", "a8")], 7: [arrow("g7", "a1")] },
      },
      {
        name: "With ...Bb4 and ...e4",
        moves: san("c4 e5 Nc3 Nf6 g3 Bb4 Bg2 O-O Nf3 Re8 O-O e4 Ng5"),
        chapters: [chapter(6, "Bishop to b4"), chapter(12, "Pawn to e4")],
        annotations: {
          5: "3...Bb4 — pins the knight and prepares to push ...e4.",
          11: "6...e4 — kicks the knight. Ng5 hits e4 and eyes f7.",
        },
        arrows: { 5: [arrow("b4", "e1")], 11: [arrow("e4", "f3")], 12: [arrow("g5", "f7")] },
      },
    ],
    annotations: {
      0: "1.c4 — the English. A flank pawn controls d5 and leaves the center for later.",
      7: "4...d5 — Black grabs the center. This is a reversed Dragon, and White is happy to be Black with a move in hand.",
      10: "6.Bg2 — the fianchetto bishop pressures d5.",
      11: "6...Nb6 — the knight steps off the diagonal and looks toward the queenside.",
    },
    arrows: {
      0: [arrow("c4", "d5")],
      10: [arrow("g2", "d5")],
      7: [arrow("d5", "c4")],
    },
  }),
  opening({
    id: "reti-opening",
    name: "Réti Opening",
    eco: "A09",
    side: "white",
    category: "flank",
    style: "positional",
    difficulty: "intermediate",
    moves: san("Nf3 d5 c4 e6 g3 Nf6 Bg2 Be7 O-O O-O b3 c5 Bb2 Nc6"),
    keyPositionPly: 6,
    chapters: [chapter(1, "The Réti"), chapter(6, "Key position"), chapter(10, "Both kings castled"), chapter(13, "Double fianchetto")],
    summary:
      "The Réti refuses to occupy the center on move one and attacks it from the flanks instead. Nf3, c4, a kingside fianchetto, and often b3 and Bb2 put both bishops on long diagonals aimed at d5 and e5. It is hypermodern, flexible, and at its best when White does eventually strike with d4 or cxd5.",
    keyIdeas: [
      "Nf3 and c4 pressure d5 without committing the d-pawn.",
      "The double fianchetto (Bg2 and Bb2) is the picture of the opening.",
      "Hypermodern does not mean never playing d4. The flank pressure sets the break up.",
      "If Black builds d5, e5, and c5, you need a pawn break. Waiting forever lets the center become a wall.",
    ],
    traps: [
      {
        name: "The knight left on a3",
        short: "In the gambit, 3.Na3 is there to take on c4. Follow through with Nxc4.",
        description:
          "In the gambit line, 3.Na3 is played to recapture on c4. If you put the knight there and then refuse to take, it is just a knight on the rim. Na3 means Nxc4.",
      },
    ],
    variations: [
      {
        name: "Réti Gambit, 3.Na3",
        moves: san("Nf3 d5 c4 dxc4 Na3 c5 Nxc4 Nc6 g3 e5 Bg2 Nf6 O-O"),
        chapters: [chapter(4, "Black takes c4"), chapter(7, "Pawn regained")],
        annotations: {
          3: "2...dxc4 — Black accepts the pawn.",
          4: "3.Na3 — the Réti knight recaptures via c4 instead of blocking the long diagonal with e3.",
        },
        arrows: { 4: [arrow("a3", "c4")], 10: [arrow("g2", "b7")] },
      },
      {
        name: "Réti vs Slav structure",
        moves: san("Nf3 d5 c4 c6 b3 Nf6 g3 Bf5 Bg2 e6 Bb2 Nbd7 O-O"),
        chapters: [chapter(5, "Queenside fianchetto"), chapter(8, "Bishop outside the chain")],
        annotations: {
          4: "3.b3 — the queen's bishop fianchetto, before White decides how to handle the center.",
          7: "4...Bf5 — the Slav bishop gets out. The Réti outflanks it instead of trying to trap it.",
        },
        arrows: { 8: [arrow("g2", "d5")], 10: [arrow("b2", "e5")] },
      },
    ],
    annotations: {
      0: "1.Nf3 — the Réti. White declines to occupy the center and takes aim at it instead.",
      2: "2.c4 — pressure on d5 from the flank.",
      6: "4.Bg2 — the light-squared bishop joins the attack on d5.",
      12: "7.Bb2 — the double fianchetto. Both bishops point at Black's center from a distance.",
    },
    arrows: {
      2: [arrow("c4", "d5")],
      6: [arrow("g2", "d5")],
      12: [arrow("b2", "e5")],
    },
  }),
];

const byId = new Map(openings.map((item) => [item.id, item]));

export function getOpening(id: string): Opening | undefined {
  return byId.get(id);
}

export function studyLines(opening: Opening) {
  return [
    {
      id: "main",
      name: "Main line",
      moves: opening.moves,
      annotations: opening.annotations,
      arrows: opening.arrows,
      chapters: opening.chapters,
    },
    ...opening.variations.map((variation, index) => ({
      id: `variation-${index}`,
      name: variation.name,
      moves: variation.moves,
      annotations: variation.annotations,
      arrows: variation.arrows,
      chapters: variation.chapters,
    })),
  ];
}
