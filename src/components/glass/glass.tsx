import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from 'react'
import { drawGlassImages, type GlassImages } from './glass-canvas'
import { prefersReducedMotion } from '@/lib/reduced-motion'
import { useTheme } from '@/lib/use-theme'
import { parseDuration, sizeAt, type Size } from './glass-resize'
import { FROSTED, GLASS } from './glass-settings'

const fallbackBlur = `blur(${GLASS.blur}px) saturate(${GLASS.saturate}) brightness(${GLASS.brightness})`

/** Only Chromium takes an SVG filter as `backdrop-filter`; the rest get blur (N3.3). */
function supportsRefraction() {
  return (
    typeof navigator !== 'undefined' &&
    /Chrome\//.test(navigator.userAgent) &&
    CSS.supports?.('backdrop-filter', 'url(#a)')
  )
}

const frostedBlur = `blur(${FROSTED.blur}px) saturate(${FROSTED.saturate})`

const mixWhite = (share: number) =>
  `color-mix(in srgb, var(--glass-light) ${share * 100}%, transparent)`

/** The SVG filter for one element: bend, blur, saturate, brightness, then the body colour (lab port). */
function GlassFilter({
  id,
  w,
  h,
  displacement,
}: {
  id: string
  w: number
  h: number
  displacement: string
}) {
  const g = GLASS
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <filter
        id={id}
        filterUnits="userSpaceOnUse"
        x="0"
        y="0"
        width={w}
        height={h}
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={displacement}
          x="0"
          y="0"
          width={w}
          height={h}
          result="map"
          preserveAspectRatio="none"
        />
        {/* feDisplacementMap shifts by scale x (channel - 0.5), and the channel spans +-0.5. */}
        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          scale={g.refraction * 2}
          xChannelSelector="R"
          yChannelSelector="G"
          result="bent"
        />
        <feGaussianBlur in="bent" stdDeviation={g.blur} result="blurred" />
        <feColorMatrix
          in="blurred"
          type="saturate"
          values={String(g.saturate)}
          result="sat"
        />
        <feComponentTransfer in="sat" result="glass">
          <feFuncR type="linear" slope={g.brightness} />
          <feFuncG type="linear" slope={g.brightness} />
          <feFuncB type="linear" slope={g.brightness} />
        </feComponentTransfer>
        {g.body > 0 && (
          <>
            {/* Body colour: a very blurred, boosted copy of what is behind, so the glass has a
                colour of its own over a flat background. */}
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={g.bodyBlur}
              edgeMode="duplicate"
              result="wide"
            />
            <feColorMatrix
              in="wide"
              type="saturate"
              values={String(g.bodySat)}
              result="wideSat"
            />
            <feComponentTransfer in="wideSat" result="bodyCol">
              <feFuncR type="linear" slope={g.bodyLift} />
              <feFuncG type="linear" slope={g.bodyLift} />
              <feFuncB type="linear" slope={g.bodyLift} />
            </feComponentTransfer>
            <feComposite
              in="glass"
              in2="bodyCol"
              operator="arithmetic"
              k1="0"
              k2={1 - g.body}
              k3={g.body}
              k4="0"
            />
          </>
        )}
      </filter>
    </svg>
  )
}

/**
 * The one shared glass surface (D25) for the header pill, the mobile sheet and the Contact me
 * button. By default it follows the theme (D67, D69): `liquid` in light, `frosted` in dark,
 * switching live. `frosted` is `--bg-top` at 85% over a 28px blur with a 1px `--rule` border:
 * no refraction, rim or clip. Either way it measures itself and redraws on resize.
 * Liquid: it draws its bend map for that size and redraws on resize.
 * Pass `radius` for a sheet; otherwise it is a capsule. With `animateResize` the box eases to
 * each new content size (R12.2) and its clip, bend map and rim are redrawn every frame at that
 * size (at 1x while moving); reduced motion snaps.
 */
export function Glass({
  className = '',
  children,
  radius,
  animateResize = false,
  mode,
  style,
  ...rest
}: ComponentPropsWithoutRef<'div'> & {
  radius?: number
  animateResize?: boolean
  mode?: 'frosted' | 'liquid'
}) {
  const theme = useTheme()
  const resolved = mode ?? (theme === 'dark' ? 'frosted' : 'liquid')
  const frosted = resolved === 'frosted'
  const id = `glass-${useId().replace(/:/g, '')}`
  const ref = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<Size | null>(null)
  const [moving, setMoving] = useState(false)
  const sizeRef = useRef<Size | null>(null)
  const frame = useRef(0)

  useEffect(() => {
    // Animated glass follows its content (natural size); plain glass follows its own box.
    const el = animateResize ? innerRef.current : ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const commit = (next: Size) => {
      sizeRef.current = next
      setSize((s) => (s && s.w === next.w && s.h === next.h ? s : next))
    }
    const observer = new ResizeObserver(() => {
      const to = {
        w: Math.round(el.offsetWidth),
        h: Math.round(el.offsetHeight),
      }
      const from = sizeRef.current
      cancelAnimationFrame(frame.current)
      const duration =
        animateResize && from && !prefersReducedMotion()
          ? parseDuration(
              getComputedStyle(document.documentElement).getPropertyValue(
                '--duration-glass-resize',
              ),
            )
          : 0
      if (!from || duration <= 0) {
        setMoving(false)
        commit(to)
        return
      }
      const start = performance.now()
      setMoving(true)
      const step = (now: number) => {
        commit(sizeAt(from, to, now - start, duration))
        if (now - start < duration) frame.current = requestAnimationFrame(step)
        else setMoving(false)
      }
      frame.current = requestAnimationFrame(step)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame.current)
    }
  }, [animateResize])

  const images: GlassImages | null = useMemo(() => {
    if (frosted || !size || size.w === 0 || size.h === 0) return null
    const r = Math.min(radius ?? size.h / 2, size.h / 2, size.w / 2)
    return drawGlassImages(
      { w: size.w, h: size.h, r },
      GLASS,
      moving ? 1 : undefined,
    )
  }, [frosted, size, radius, moving])

  const refract = images !== null && supportsRefraction()
  const frostedStyle: CSSProperties = {
    borderRadius: radius ?? 9999,
    backdropFilter: frostedBlur,
    WebkitBackdropFilter: frostedBlur,
    background: `color-mix(in srgb, var(--bg-top) ${FROSTED.fill}%, transparent)`,
    border: 'var(--border-glass) solid var(--rule)',
    // Content-box, so the eased width and height stay the content's size inside the border.
    boxSizing: 'content-box',
    ...(animateResize && size ? { width: size.w, height: size.h } : {}),
    ...style,
  }
  const glassStyle: CSSProperties = frosted
    ? frostedStyle
    : {
        // Until the first measure, a plain capsule so nothing flashes square.
        ...(images ? { clipPath: images.clip } : { borderRadius: 9999 }),
        backdropFilter: refract ? `url(#${id})` : fallbackBlur,
        WebkitBackdropFilter: fallbackBlur,
        background: mixWhite(GLASS.tint),
        // The box eases through explicit sizes; the content keeps its natural size inside.
        ...(animateResize && size ? { width: size.w, height: size.h } : {}),
        ...style,
      }

  return (
    <>
      {refract && size && (
        <GlassFilter
          id={id}
          w={size.w}
          h={size.h}
          displacement={images.displacement}
        />
      )}
      <div
        ref={ref}
        className="relative isolate min-w-0"
        style={glassStyle}
        data-glass={resolved}
        {...rest}
      >
        {/* The layers sit on the clipped, backdrop-filtered box itself, never inside the
            content's scroll container, so Chrome can't clip or scroll the rim away. */}
        {images && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `linear-gradient(180deg, ${mixWhite(0.18 * GLASS.depth)} 0%, transparent 45%, color-mix(in srgb, var(--glass-mask) ${7 * GLASS.depth}%, transparent) 100%)`,
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: `url(${images.rim})`,
                backgroundSize: '100% 100%',
              }}
            />
          </>
        )}
        <div
          ref={innerRef}
          className={`relative ${animateResize ? '' : 'max-w-full'} ${className}`}
          style={
            animateResize
              ? {
                  width: 'max-content',
                  maxWidth: 'var(--size-glass-max)',
                }
              : undefined
          }
        >
          {children}
        </div>
      </div>
    </>
  )
}
