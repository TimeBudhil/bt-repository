/** What the header-hide rule looks at (R5.6). */
export type HeaderVisibilityInput = {
  scrollY: number
  prevY: number
  /** The Hero's bottom edge, in page coordinates. */
  heroBottom: number
  menuOpen: boolean
  focusInside: boolean
}

/**
 * Whether the header pill is shown: always above the Hero's bottom, with the menu
 * open or focus inside it, and on any scroll up; hidden only when scrolling down
 * past the Hero (R5.6).
 */
export function headerShown({
  scrollY,
  prevY,
  heroBottom,
  menuOpen,
  focusInside,
}: HeaderVisibilityInput): boolean {
  return menuOpen || focusInside || scrollY <= heroBottom || scrollY < prevY
}

/** Finds the Hero by its own attribute, not by where it sits in the DOM (R5.6). */
export const HERO_SELECTOR = '[data-hero]'

/**
 * Whether the pill appears with no slide: focus (or a Tab press on the way to
 * it) must land on an on-screen element; scroll-driven shows keep the slide (R5.6).
 */
export function headerRevealInstant({
  forced,
  focusInside,
}: {
  forced: boolean
  focusInside: boolean
}): boolean {
  return forced || focusInside
}
