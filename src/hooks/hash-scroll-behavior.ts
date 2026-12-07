/**
 * How to scroll to a URL hash after a location change. Arriving on a page
 * (fresh load, other page, Back/Forward) must land in place: 'instant'.
 * A hash change within the same page keeps the CSS `scroll-behavior` ('auto'),
 * which is smooth unless reduced motion is on (D9).
 */
export function hashScrollBehavior(
  previousPathname: string | null,
  pathname: string,
): 'instant' | 'auto' {
  return previousPathname === pathname ? 'auto' : 'instant'
}
