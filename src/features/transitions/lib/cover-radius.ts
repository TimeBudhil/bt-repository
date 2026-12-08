export type Point = { x: number; y: number }
export type Viewport = { width: number; height: number }

/**
 * Radius of the circle from `origin` that just covers the whole viewport: the
 * distance to the farthest corner, plus 2px so no sliver is left (D23).
 */
export function coverRadius(origin: Point, viewport: Viewport): number {
  const dx = Math.max(origin.x, viewport.width - origin.x)
  const dy = Math.max(origin.y, viewport.height - origin.y)
  return Math.hypot(dx, dy) + 2
}
