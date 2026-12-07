/**
 * After the menu sheet closes, focus goes back to the Menu button, except when
 * a nav link was picked: then the page scrolls to the section instead.
 */
export function shouldRestoreMenuFocus(closedByLinkPick: boolean): boolean {
  return !closedByLinkPick
}
