/** Pill resize easing (R12.2): pure maths for the Glass size tween. */
export type Size = { w: number; h: number }

/** Ease-out cubic, 0..1 in and out. */
export function easeOut(t: number): number {
  const c = Math.min(1, Math.max(0, t))
  return 1 - Math.pow(1 - c, 3)
}

/** The tweened size `elapsed` ms into a `duration` ms ease, in whole pixels; 0 duration snaps. */
export function sizeAt(
  from: Size,
  to: Size,
  elapsed: number,
  duration: number,
): Size {
  if (duration <= 0 || elapsed >= duration) return to
  const k = easeOut(elapsed / duration)
  return {
    w: Math.round(from.w + (to.w - from.w) * k),
    h: Math.round(from.h + (to.h - from.h) * k),
  }
}

/** A CSS time token ("280ms" or "0.3s") in milliseconds; 0 when it can't be read. */
export function parseDuration(value: string): number {
  const m = /^\s*([\d.]+)\s*(ms|s)\s*$/.exec(value)
  if (!m) return 0
  return Number(m[1]) * (m[2] === 's' ? 1000 : 1)
}
