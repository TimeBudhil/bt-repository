import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import {
  BLOB_COUNT,
  blobPosition,
} from '@/features/background/lib/blob-position'

const BLOBS = [
  { color: 'var(--blob-terracotta)', x: '-8vw', y: '-12vh', size: '45vw' },
  { color: 'var(--blob-gold)', x: '62vw', y: '-5vh', size: '38vw' },
  { color: 'var(--blob-sunset)', x: '55vw', y: '60vh', size: '40vw' },
  { color: 'var(--blob-sand)', x: '5vw', y: '65vh', size: '30vw' },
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
      {BLOBS.map((b, i) => (
        <div
          key={i}
          ref={(el) => {
            refs.current[i] = el
          }}
          className="absolute rounded-full will-change-transform"
          style={{
            width: b.size,
            height: b.size,
            left: b.x,
            top: b.y,
            background: b.color,
            filter: 'blur(var(--blob-blur))',
            opacity: 'var(--blob-opacity)',
          }}
        />
      ))}
      <svg
        className="absolute inset-0 h-full w-full mix-blend-overlay"
        style={{ opacity: 'var(--grain-opacity)' }}
      >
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
