/**
 * The first sentence of an opening's summary: what the opening is, in one
 * line, for the library cards. A sentence ends at a "." followed by a space
 * or the end of the text, so move numbers like "2.Nf3" and "1...e5" never
 * split it, and neither do annotations like "?!" or "!!".
 */
export function summaryLead(summary: string): string {
  const match = /^(.+?\.)(?:\s|$)/s.exec(summary.trim());
  return match?.[1] ?? summary.trim();
}
