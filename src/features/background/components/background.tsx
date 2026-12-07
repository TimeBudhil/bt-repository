import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import {
  BLOB_COUNT,
  blobPosition,
} from '@/features/background/lib/blob-position'

/**
 * Blob tokens: `--blob-<name>` colour, `-x`/`-y` start position, `-size`,
 * as utilities. Written out in full so Tailwind sees every class.
 */
const BLOBS = [
  {
    name: 'terracotta',
    className:
      'bg-blob-terracotta left-blob-terracotta-x top-blob-terracotta-y size-blob-terracotta-size',
  },
  {
    name: 'gold',
    className:
      'bg-blob-gold left-blob-gold-x top-blob-gold-y size-blob-gold-size',
  },
  {
    name: 'sunset',
    className:
      'bg-blob-sunset left-blob-sunset-x top-blob-sunset-y size-blob-sunset-size',
  },
  {
    name: 'sand',
    className:
      'bg-blob-sand left-blob-sand-x top-blob-sand-y size-blob-sand-size',
  },
]

const SMOOTHING = 0.08

/** Four blurred blobs moved by one rAF loop (transform only, no React state), with the grain overlay above. */
export function Background() {
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const reduce = prefersReducedMotion()
    document.documentElement.style.scrollBehavior = reduce ? 'auto' : 'smooth'
    // D9: reduced motion freezes the blobs at their start positions.
    if (reduce) return
    let raf = 0
    let p = 0
    const tick = (now: number) => {
      const max = document.documentElement.scrollHeight - innerHeight
      const target = max > 0 ? scrollY / max : 0
      p += (target - p) * SMOOTHING
      for (let i = 0; i < BLOB_COUNT; i++) {
        const el = refs.current[i]
        if (!el) continue
        const b = blobPosition(i, now / 1000, p)
        el.style.transform = `translate(${b.x}vw, ${b.y}vh) scale(${b.scale})`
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
      {BLOBS.map(({ name, className }, i) => (
        <div
          key={name}
          ref={(el) => {
            refs.current[i] = el
          }}
          className={`absolute rounded-pill opacity-blob blur-blob will-change-transform ${className}`}
        />
      ))}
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
