export type Point = { x: number; y: number }
export type Box = { left: number; top: number; width: number; height: number }

/** Ripple circle is 2.2x the element's longer side (AN5, D19). */
const RIPPLE_SPAN = 2.2

/**
 * What a primary press draws: the Click ring anywhere, a Ripple when it lands
 * on a link or button. Nothing under reduced motion (R13.7).
 */
export function pointerFeedback(press: {
  button: number
  reduced: boolean
  onPressable: boolean
}) {
  const on = press.button === 0 && !press.reduced
  return { ring: on, ripple: on && press.onPressable }
}

/** The Ripple circle's size and offset inside the element, centred on the press. */
export function rippleGeometry(box: Box, at: Point) {
  const size = Math.max(box.width, box.height) * RIPPLE_SPAN
  return {
    size,
    left: at.x - box.left - size / 2,
    top: at.y - box.top - size / 2,
  }
}
