/** A SAN move. Castling uses the sans face: the monospace capital O is easy to misread as a zero. */
export function San({ move }: { move: string }) {
  if (move.startsWith("O-O")) {
    return <span className="font-sans font-medium tracking-wide">{move}</span>;
  }
  return <>{move}</>;
}
