/** A nav link's box inside the nav, in px. */
export type LinkBox = {
  left: number
  top: number
  width: number
  height: number
}

const DOT_SIZE = 4
const DOT_GAP_FROM_BOTTOM = 5

/** Where the Nav dot sits for the active link: centred under it (D19). */
export function navDotPlacement(link: LinkBox) {
  return {
    x: link.left + link.width / 2 - DOT_SIZE / 2,
    y: link.top + link.height - DOT_GAP_FROM_BOTTOM,
    size: DOT_SIZE,
  }
}
