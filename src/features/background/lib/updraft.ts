// Pure updraft motion (D20), ported from the PU prototype: ten blobs start below
// the fold, rise out of the top and loop, swaying and breathing. Units: x in vw,
// y in vh, scale as a multiplier.

export const BLOB_COUNT = 10
/** Chosen rise speed (x4 makes a 30-55s lap about 7.5-14s). */
export const RISE_SPEED = 4
/** Fastest rise multiplier while scrolling down (and, negated, up). */
export const MAX_MULTIPLIER = 9

/** Seconds, at 1x, for a blob to fade from 0 to full after entering (R8.5). */
export const FADE_SECONDS = 1.5

const LAP_TRAVEL_VH = 130
const START_CENTRE_VH = 105
const BREATHE = 0.08

export type BlobLayout = {
  /** Centre x of the blob, in vw. */
  cx: number
  /** Blob size at full scale, in vw (half the M4 size). */
  size: number
  /** Seconds a lap takes at 1x. */
  period: number
  /** Where in its lap the blob starts, 0..1. */
  offset: number
  swayAmp: number
  swayPeriod: number
  phase: number
}

// Seeded, so the layout is the same on every load.
const LAYOUT: readonly BlobLayout[] = (() => {
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
  return Array.from({ length: BLOB_COUNT }, (_, i) => {
    const cx = rnd() * 110 - 5
    const size = (28 + rnd() * 17) * 0.5
    const swayPeriod = 19 + rnd() * 10
    return {
      cx,
      size,
      period: 30 + rnd() * 25,
      offset: i / BLOB_COUNT,
      swayAmp: 6 + rnd() * 6,
      swayPeriod,
      phase: rnd() * Math.PI * 2,
    }
  })
})()

export function blobLayout(index: number): BlobLayout {
  return LAYOUT[index]
}

/** Top edge of the blob's box, in vh, before the rise (its centre starts at 105vh). */
export const startTop = (size: number) =>
  `calc(${START_CENTRE_VH}vh - ${size / 2}vw)`

/**
 * Offset of blob `index` from its start spot. `clock` is the rise clock in
 * seconds (it speeds up and runs backwards with scrolling); `t` is wall time,
 * which drives the sway and breathe.
 */
export function updraftPosition(index: number, clock: number, t: number) {
  const b = LAYOUT[index]
  const lap = (((clock / b.period + b.offset) % 1) + 1) % 1
  const w = (2 * Math.PI) / b.swayPeriod
  return {
    x: Math.sin(t * w + b.phase) * b.swayAmp,
    y: -lap * LAP_TRAVEL_VH,
    scale: 1 + Math.sin(t * w * 0.6 + b.phase) * BREATHE,
  }
}

/**
 * Fade-in factor, 0..1, of blob `index` at rise clock `clock` (R8.5): 0 as a lap
 * begins below the fold, full after FADE_SECONDS of travel at 1x, and again from 0
 * at every re-entry. Multiply it into the blob's full opacity.
 */
export function blobOpacity(index: number, clock: number) {
  const b = LAYOUT[index]
  const lap = (((clock / b.period + b.offset) % 1) + 1) % 1
  const elapsed = lap * b.period // clock seconds since the lap began
  return Math.min(1, elapsed / (FADE_SECONDS * RISE_SPEED))
}

/** CSS opacity for blob `index`: the token's full opacity scaled by the fade-in. */
export const blobOpacityCss = (index: number, clock: number) =>
  `calc(var(--opacity-blob) * ${blobOpacity(index, clock).toFixed(3)})`

/** CSS transform for blob `index` at rise clock `clock` and wall time `t`. */
export function blobTransform(index: number, clock: number, t: number) {
  const b = updraftPosition(index, clock, t)
  return `translate(${b.x}vw, ${b.y}vh) scale(${b.scale})`
}

/** One resting frame for reduced motion (D9): each blob at its lap offset, still. */
export const frozenTransform = (index: number) => blobTransform(index, 0, 0)

const FAST_TAU = 0.06 // seconds: quick to react
const SLOW_TAU = 0.4 // seconds: eases back over about a second

/**
 * Next rise multiplier from the last one and this frame's scroll movement
 * (`scrollDelta` px, positive down). 1 with no scroll, up to 9 scrolling down,
 * negative scrolling up.
 */
export function speedStep(
  multiplier: number,
  scrollDelta: number,
  viewportHeight: number,
  dt: number,
): number {
  const max = MAX_MULTIPLIER - 1
  const screensPerSec = dt > 0 ? scrollDelta / viewportHeight / dt : 0
  const target = Math.max(-max, Math.min(max, screensPerSec * 4))
  const boost = multiplier - 1
  const reacting = Math.abs(target) > Math.abs(boost) || target * boost < 0
  const tau = reacting ? FAST_TAU : SLOW_TAU
  return 1 + boost + (target - boost) * (1 - Math.exp(-dt / tau))
}
