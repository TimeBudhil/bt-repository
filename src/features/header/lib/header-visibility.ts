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
  /** Whether the visitor has used wheel, touch, keys or pointer since load. */
  userInteracted: boolean
  /** Where the current scroll direction began; the threshold counts from here. */
  anchorY: number
}

/** Pixels to move in a new direction before the pill toggles; Safari's scroll restore jitters by less. */
export const DIRECTION_THRESHOLD = 8

/** Whether the page is scrolled past the Hero (or 60% of the viewport when there is none). */
export function isPastHero(
  scrollY: number,
  heroBottom: number | null,
  viewportHeight: number,
): boolean {
  return heroBottom === null
    ? scrollY > viewportHeight * 0.6
    : scrollY > heroBottom
}

/**
 * The next hidden state, ported from the AN5 prototype's Header: any scroll up shows the
 * pill; scrolling down hides it once past the Hero's bottom (or 60% of the viewport when
 * there is no Hero), unless focus is inside it. The open menu sheet keeps it shown.
 */
export function nextHeaderHidden({
  hidden,
  scrollY,
  heroBottom,
  viewportHeight,
  menuOpen,
  focusInside,
  userInteracted,
  anchorY,
}: HeaderVisibilityInput): boolean {
  if (menuOpen) return false
  if (!userInteracted) return hidden
  const pastHero = isPastHero(scrollY, heroBottom, viewportHeight)
  if (scrollY <= anchorY - DIRECTION_THRESHOLD) return false
  if (scrollY >= anchorY + DIRECTION_THRESHOLD && pastHero && !focusInside)
    return true
  return hidden
}
