/**
 * Scroll behaviour for the jump after the menu sheet closes. Reduced motion
 * jumps instantly (D9); otherwise it glides like the page's own anchors.
 */
export function menuScrollBehavior(
  reduceMotion: boolean,
): 'smooth' | 'instant' {
  return reduceMotion ? 'instant' : 'smooth'
}
