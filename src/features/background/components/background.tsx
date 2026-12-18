import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import {
  BLOB_COUNT,
  RISE_SPEED,
  blobLayout,
  blobOpacityCss,
  blobTransform,
  frozenTransform,
  speedStep,
  startTop,
} from '@/features/background/lib/updraft'

/** Blob colours: `--blob-<name>` as utilities. Blobs 5-10 reuse them in turn. */
const COLOURS = [
  'bg-blob-terracotta',
  'bg-blob-gold',
  'bg-blob-sunset',
  'bg-blob-sand',
]

const FILTER =
  'blur(var(--blob-blur)) hue-rotate(var(--blob-hue)) saturate(var(--blob-saturate))'
const INDEXES = Array.from({ length: BLOB_COUNT }, (_, i) => i)
const MAX_FRAME_SECONDS = 0.1

/** Ten blurred blobs rising in the updraft, moved by one rAF loop (transform only, no React state), with the grain overlay above. */
export function Background() {
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const reduce = prefersReducedMotion()
    document.documentElement.style.scrollBehavior = reduce ? 'auto' : 'smooth'
    // D9: reduced motion freezes the blobs at one resting frame; the loop never starts.
    if (reduce) {
      refs.current.forEach((el, i) => {
        if (el) el.style.transform = frozenTransform(i)
      })
      return
    }
    let raf = 0
    let clock = 0
    let multiplier = 1
    let last = performance.now()
    let lastY = scrollY
    const tick = (now: number) => {
      const dt = Math.min(MAX_FRAME_SECONDS, (now - last) / 1000)
      multiplier = speedStep(multiplier, scrollY - lastY, innerHeight, dt)
      clock += dt * RISE_SPEED * multiplier
      last = now
      lastY = scrollY
      for (let i = 0; i < BLOB_COUNT; i++) {
        const el = refs.current[i]
        if (!el) continue
        el.style.transform = blobTransform(i, clock, now / 1000)
        el.style.opacity = blobOpacityCss(i, clock)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none"
    >
      {INDEXES.map((i) => {
        const { cx, size } = blobLayout(i)
        return (
          <div
            key={i}
            ref={(el) => {
              refs.current[i] = el
            }}
            data-blob
            className={`absolute rounded-pill opacity-blob will-change-transform ${COLOURS[i % COLOURS.length]}`}
            style={{
              left: `${cx - size / 2}vw`,
              top: startTop(size),
              width: `${size}vw`,
              height: `${size}vw`,
              filter: FILTER,
              mixBlendMode: 'var(--blob-blend)' as 'normal',
            }}
          />
        )
      })}
      <svg className="absolute inset-0 h-full w-full opacity-grain mix-blend-overlay">
        <filter id="grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
  )
}
