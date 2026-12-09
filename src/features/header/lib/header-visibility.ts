/** What the header-hide rule looks at (R5.6). */
export type HeaderVisibilityInput = {
  /** Whether the pill is hidden right now; scrolling that changes nothing keeps it. */
  hidden: boolean
  scrollY: number
  prevY: number
  /** The Hero's bottom edge in page coordinates, or null when the page has no Hero. */
  heroBottom: number | null
  /** Viewport height, for the no-Hero fallback. */
  viewportHeight: number
  menuOpen: boolean
  focusInside: boolean
}

/**
 * The next hidden state, ported from the AN5 prototype's Header: any scroll up shows the
 * pill; scrolling down hides it once past the Hero's bottom (or 60% of the viewport when
 * there is no Hero), unless focus is inside it. The open menu sheet keeps it shown.
 */
export function nextHeaderHidden({
  hidden,
  scrollY,
  prevY,
  heroBottom,
  viewportHeight,
  menuOpen,
  focusInside,
}: HeaderVisibilityInput): boolean {
  if (menuOpen) return false
  const pastHero =
    heroBottom === null ? scrollY > viewportHeight * 0.6 : scrollY > heroBottom
  if (scrollY < prevY) return false
  if (scrollY > prevY && pastHero && !focusInside) return true
  return hidden
}
