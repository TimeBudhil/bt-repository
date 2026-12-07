// Pure blob motion, ported from the M4 prototype (float + scroll travel).
// Units: x in vw, y in vh, scale as a multiplier.
type BlobPath = {
  sx: number
  sy: number
  sScale: number
  fx: number
  fy: number
  fp: number
  ph: number
}

const PATHS: readonly BlobPath[] = [
  { sx: 55, sy: 70, sScale: 0.25, fx: 18, fy: 14, fp: 23, ph: 0 },
  { sx: -50, sy: 55, sScale: -0.2, fx: 14, fy: 18, fp: 29, ph: 1.7 },
  { sx: -40, sy: -65, sScale: 0.3, fx: 20, fy: 12, fp: 19, ph: 3.1 },
  { sx: 60, sy: -45, sScale: -0.15, fx: 12, fy: 16, fp: 26, ph: 4.4 },
]

export const BLOB_COUNT = PATHS.length

/** Smoothstep of scroll progress, clamped to 0..1. */
export function ease(p: number): number {
  const c = Math.min(Math.max(p, 0), 1)
  return c * c * (3 - 2 * c)
}

/** Offset of blob `index` from its start position at time `t` (seconds) and scroll progress `p` (0..1). */
export function blobPosition(index: number, t: number, p: number) {
  const path = PATHS[index]
  const e = ease(p)
  const w = (2 * Math.PI) / path.fp
  const x =
    path.sx * e +
    Math.sin(e * Math.PI) * 10 +
    Math.sin(t * w + path.ph) * path.fx +
    Math.sin(t * w * 2.3 + path.ph * 2) * path.fx * 0.3
  const y =
    path.sy * e +
    Math.cos(t * w * 0.8 + path.ph) * path.fy +
    Math.sin(t * w * 1.7 + path.ph) * path.fy * 0.3
  const scale = 1 + path.sScale * e + Math.sin(t * w * 0.6 + path.ph) * 0.12
  return { x, y, scale }
}
