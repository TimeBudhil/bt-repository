import { coverRadius } from './cover-radius'

const ORIGIN = { x: 0, y: 0 }
const EASE_REVEAL = 'cubic-bezier(0.5, 0, 0.2, 1)'
const EASE_SPILL = 'cubic-bezier(0.55, 0, 0.3, 1)'
const REVEAL_MS = 560
const COVER_MS = 280
const OPEN_MS = 360

const viewport = () => ({ width: innerWidth, height: innerHeight })
const circle = (r: number) => `circle(${r}px at 0 0)`

/** Circle reveal: the page grows from the upper left (D23). Resolves when done. */
export async function runReveal(page: HTMLElement) {
  const r = coverRadius(ORIGIN, viewport())
  await page.animate([{ clipPath: circle(0) }, { clipPath: circle(r) }], {
    duration: REVEAL_MS,
    easing: EASE_REVEAL,
  }).finished
}

/**
 * Terracotta spill: a circle covers the screen from the upper left, `swap`
 * runs while it is covered, then a hole opens from the same point (~640ms).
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
    zIndex: '9996',
    pointerEvents: 'none',
    background: colour,
    clipPath: circle(0),
  })
  document.body.append(cover)
  try {
    await cover.animate([{ clipPath: circle(0) }, { clipPath: circle(r) }], {
      duration: COVER_MS,
      easing: EASE_SPILL,
      fill: 'forwards',
    }).finished
    swap()
    await new Promise((done) => requestAnimationFrame(() => done(null)))
    // The hole: the same cover with the circle punched out of it.
    const hole = (h: number) =>
      `radial-gradient(circle at 0 0, transparent ${h}px, ${colour} ${h + 1}px)`
    cover.style.clipPath = ''
    await cover.animate([{ background: hole(0) }, { background: hole(r) }], {
      duration: OPEN_MS,
      easing: EASE_SPILL,
      fill: 'forwards',
    }).finished
  } finally {
    cover.remove()
  }
}
