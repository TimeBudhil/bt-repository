/**
 * Whether the visitor is on a touch device: no hover, a coarse pointer (D27).
 * Page transitions are skipped there; the page switches instantly.
 */
export function isTouchDevice(
  match: (query: string) => { matches: boolean } = (q) => matchMedia(q),
): boolean {
  return match('(hover: none) and (pointer: coarse)').matches
}
