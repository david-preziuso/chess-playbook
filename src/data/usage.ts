/**
 * How often each opening is reached in the Lichess masters database
 * (over-the-board master games), counted against MASTER_GAMES.
 *
 * `lines` are the move orders counted for the opening, and `games` and the
 * results are their sums. The database counts positions, so each line stands
 * for every move order that reaches its position. Lines of one opening must
 * have the same length and end in different positions: a game is in exactly
 * one position at a given ply, so no game is counted twice. Openings with
 * several common move orders (Catalan, London, Queen's Gambit Declined) list
 * one line per main order; Tarrasch and Semi-Slav orders are left out of the
 * QGD. Different openings can share games (a Catalan is also a QGD here):
 * each figure stands on its own and the shares do not add up to 100%.
 * Figures are the opening itself, not the long main line stored on the opening.
 *
 * Source: https://explorer.lichess.ovh/masters
 * Pulled December 2026.
 */
export interface OpeningUsage {
  lines: readonly (readonly string[])[];
  games: number;
  white: number;
  draws: number;
  black: number;
}

export const MASTER_GAMES = 2_997_412;

export const openingUsage: Record<string, OpeningUsage> = {
  "italian-game": { lines: [["e4", "e5", "Nf3", "Nc6", "Bc4"]], games: 51257, white: 15045, draws: 24281, black: 11931 },
  "ruy-lopez": { lines: [["e4", "e5", "Nf3", "Nc6", "Bb5"]], games: 172668, white: 47656, draws: 94334, black: 30678 },
  "scotch-game": { lines: [["e4", "e5", "Nf3", "Nc6", "d4"]], games: 23542, white: 6805, draws: 11005, black: 5732 },
  "kings-gambit": { lines: [["e4", "e5", "f4"]], games: 5060, white: 1487, draws: 1821, black: 1752 },
  "vienna-game": { lines: [["e4", "e5", "Nc3"]], games: 8538, white: 2578, draws: 3738, black: 2222 },
  "petrov-defense": { lines: [["e4", "e5", "Nf3", "Nf6"]], games: 36198, white: 9501, draws: 22441, black: 4256 },
  "sicilian-najdorf": { lines: [["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "a6"]], games: 134173, white: 35135, draws: 70637, black: 28401 },
  "sicilian-dragon": { lines: [["e4", "c5", "Nf3", "d6", "d4", "cxd4", "Nxd4", "Nf6", "Nc3", "g6"]], games: 20638, white: 8002, draws: 7932, black: 4704 },
  "french-defense": { lines: [["e4", "e6"]], games: 158336, white: 55138, draws: 65586, black: 37612 },
  "caro-kann": { lines: [["e4", "c6"]], games: 111624, white: 35852, draws: 48754, black: 27018 },
  "pirc-defense": { lines: [["e4", "d6", "d4", "Nf6", "Nc3", "g6"]], games: 20606, white: 7759, draws: 7859, black: 4988 },
  "scandinavian-defense": { lines: [["e4", "d5"]], games: 24938, white: 9578, draws: 9282, black: 6078 },
  "alekhine-defense": { lines: [["e4", "Nf6"]], games: 21867, white: 8058, draws: 8217, black: 5592 },
  "queens-gambit-accepted": { lines: [["d4", "d5", "c4", "dxc4"]], games: 25393, white: 8046, draws: 12472, black: 4875 },
  "queens-gambit-declined": {
    lines: [
      ["d4", "d5", "c4", "e6", "Nc3", "Nf6"],
      ["d4", "d5", "c4", "e6", "Nf3", "Nf6"],
      ["d4", "d5", "c4", "e6", "Nc3", "Be7"],
    ],
    games: 157580, white: 44029, draws: 86450, black: 27101,
  },
  "slav-defense": { lines: [["d4", "d5", "c4", "c6"]], games: 111032, white: 32728, draws: 60037, black: 18267 },
  "kings-indian": { lines: [["d4", "Nf6", "c4", "g6", "Nc3", "Bg7", "e4", "d6"]], games: 77869, white: 29294, draws: 30475, black: 18100 },
  "nimzo-indian": { lines: [["d4", "Nf6", "c4", "e6", "Nc3", "Bb4"]], games: 90864, white: 26149, draws: 43061, black: 21654 },
  "grunfeld-defense": { lines: [["d4", "Nf6", "c4", "g6", "Nc3", "d5"]], games: 44390, white: 12792, draws: 22910, black: 8688 },
  "queens-indian": { lines: [["d4", "Nf6", "c4", "e6", "Nf3", "b6"]], games: 59306, white: 16374, draws: 31572, black: 11360 },
  "catalan-opening": {
    lines: [
      ["d4", "Nf6", "c4", "e6", "g3", "d5", "Bg2"],
      ["d4", "Nf6", "c4", "e6", "Nf3", "d5", "g3"],
    ],
    games: 56327, white: 15146, draws: 31210, black: 9971,
  },
  "london-system": {
    lines: [
      ["d4", "d5", "Nf3", "Nf6", "Bf4"],
      ["d4", "d5", "Bf4", "Nf6", "e3"],
      ["d4", "Nf6", "Nf3", "e6", "Bf4"],
      ["d4", "Nf6", "Nf3", "g6", "Bf4"],
    ],
    games: 26634, white: 7828, draws: 12003, black: 6803,
  },
  "dutch-defense": { lines: [["d4", "f5"]], games: 29020, white: 10482, draws: 11831, black: 6707 },
  "english-opening": { lines: [["c4"]], games: 206316, white: 68689, draws: 91659, black: 45968 },
  "reti-opening": { lines: [["Nf3", "d5", "c4"]], games: 18127, white: 6074, draws: 7766, black: 4287 },
};
