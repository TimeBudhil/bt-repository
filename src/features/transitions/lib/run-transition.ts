import { coverRadius } from './cover-radius'
import { holeClipPath } from './hole-path'

const ORIGIN = { x: 0, y: 0 }
const EASE_REVEAL = 'cubic-bezier(0.5, 0, 0.2, 1)'
const EASE_SPILL = 'cubic-bezier(0.55, 0, 0.3, 1)'
/** D71: the reveal and the whole spill take about 300ms. */
const REVEAL_MS = 300
/** AN5's circle-tl easing, shortened (D71); `both` also holds the end until the overlay is dropped. */
export const REVEAL_TIMING = {
  duration: REVEAL_MS,
  easing: EASE_REVEAL,
  fill: 'both',
} as const
const COVER_MS = 150
const OPEN_MS = 150
/** The whole spill: cover, then hole. */
export const SPILL_MS = COVER_MS + OPEN_MS

const viewport = () => ({ width: innerWidth, height: innerHeight })
/** Animate the cover's clip-path between two shapes with the spill easing. */
const clipTo = (el: HTMLElement, from: string, to: string, duration: number) =>
  el.animate([{ clipPath: from }, { clipPath: to }], {
    duration,
    easing: EASE_SPILL,
    fill: 'forwards',
  }).finished
const circle = (r: number) => `circle(${r}px at 0 0)`

/**
 * Circle reveal, ported from AN5's ThoughtPage: the page grows from the upper left as a
 * clip-path circle over 300ms, held at the start (`fill: 'backwards'`) until it begins.
 * `done` runs the moment it finishes, before the animation is cancelled, so the caller
 * can drop the overlay with no frame of the old state in between (D23).
 */
export async function runReveal(page: HTMLElement, done: () => void) {
  const r = coverRadius(ORIGIN, viewport())
  const animation = page.animate(
    [{ clipPath: circle(0) }, { clipPath: circle(r) }],
    REVEAL_TIMING,
  )
  try {
    await animation.finished
    done()
  } finally {
    animation.cancel()
  }
}

/**
 * Terracotta spill: a circle covers the screen from the upper left, `swap`
 * runs while it is covered, then a hole opens from the same point (~300ms).
 */
export async function runSpill(swap: () => void) {
  const r = coverRadius(ORIGIN, viewport())
  const colour = getComputedStyle(document.documentElement)
    .getPropertyValue('--spill')
    .trim()
  const cover = document.createElement('div')
  cover.setAttribute('aria-hidden', 'true')
  Object.assign(cover.style, {
    position: 'fixed',
    inset: '0',
    zIndex: 'var(--z-spill)',
    pointerEvents: 'none',
    background: colour,
    clipPath: circle(0),
  })
  document.body.append(cover)
  try {
    await clipTo(cover, circle(0), circle(r), COVER_MS)
    swap()
    await new Promise((done) => requestAnimationFrame(() => done(null)))
    // The hole: the same cover with a circle punched out of it, animated as a
    // clip-path (a gradient background does not interpolate).
    const vp = viewport()
    cover.style.clipPath = holeClipPath(vp, 0)
    await clipTo(cover, holeClipPath(vp, 0), holeClipPath(vp, r), OPEN_MS)
  } finally {
    cover.remove()
  }
}
