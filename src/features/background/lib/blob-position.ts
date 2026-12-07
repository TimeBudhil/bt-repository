// Pure blob motion, ported from the M4 prototype (float + scroll travel).
// Units: x in vw, y in vh, scale as a multiplier.
type BlobPath = {
  /** Scroll travel over the whole page: x (vw), y (vh) and scale change. */
  travelX: number
  travelY: number
  travelScale: number
  /** Float amplitude: x (vw) and y (vh). */
  floatX: number
  floatY: number
  /** Float loop period, in seconds. */
  floatPeriod: number
  /** Phase offset, so the blobs don't move in step. */
  phase: number
}

const PATHS: readonly BlobPath[] = [
  {
    travelX: 55,
    travelY: 70,
    travelScale: 0.25,
    floatX: 18,
    floatY: 14,
    floatPeriod: 23,
    phase: 0,
  },
  {
    travelX: -50,
    travelY: 55,
    travelScale: -0.2,
    floatX: 14,
    floatY: 18,
    floatPeriod: 29,
    phase: 1.7,
  },
  {
    travelX: -40,
    travelY: -65,
    travelScale: 0.3,
    floatX: 20,
    floatY: 12,
    floatPeriod: 19,
    phase: 3.1,
  },
  {
    travelX: 60,
    travelY: -45,
    travelScale: -0.15,
    floatX: 12,
    floatY: 16,
    floatPeriod: 26,
    phase: 4.4,
  },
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
  const w = (2 * Math.PI) / path.floatPeriod
  const x =
    path.travelX * e +
    Math.sin(e * Math.PI) * 10 +
    Math.sin(t * w + path.phase) * path.floatX +
    Math.sin(t * w * 2.3 + path.phase * 2) * path.floatX * 0.3
  const y =
    path.travelY * e +
    Math.cos(t * w * 0.8 + path.phase) * path.floatY +
    Math.sin(t * w * 1.7 + path.phase) * path.floatY * 0.3
  const scale =
    1 + path.travelScale * e + Math.sin(t * w * 0.6 + path.phase) * 0.12
  return { x, y, scale }
}
