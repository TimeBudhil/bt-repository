/**
 * A `clip-path` that keeps the whole viewport except a circle of radius `r`
 * centred on the upper left (even-odd, so the circle is punched out). Only
 * `r` changes between frames, so the browser can interpolate the path (D23).
 */
export function holeClipPath(
  viewport: { width: number; height: number },
  r: number,
): string {
  // Never exactly 0: a zero-radius arc is not the same command shape to animate.
  const h = Math.max(r, 0.5)
  const { width: w, height: ht } = viewport
  return (
    `path(evenodd, "M -1 -1 H ${w + 1} V ${ht + 1} H -1 Z ` +
    `M ${h} 0 A ${h} ${h} 0 1 0 ${-h} 0 A ${h} ${h} 0 1 0 ${h} 0 Z")`
  )
}
