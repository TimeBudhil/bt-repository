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
import { GLASS } from './glass-settings'

const fallbackBlur = `blur(${GLASS.blur}px) saturate(${GLASS.saturate}) brightness(${GLASS.brightness})`

/** Only Chromium takes an SVG filter as `backdrop-filter`; the rest get blur (N3.3). */
function supportsRefraction() {
  return (
    typeof navigator !== 'undefined' &&
    /Chrome\//.test(navigator.userAgent) &&
    CSS.supports?.('backdrop-filter', 'url(#a)')
  )
}

const mixWhite = (share: number) =>
  `color-mix(in srgb, var(--glass-light) ${share * 100}%, transparent)`

/** The SVG filter for one element: bend, blur, saturate, then the body colour. */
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
          result="glass"
        />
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
        <feComponentTransfer in="wideSat" result="bodyColour">
          <feFuncR type="linear" slope={g.bodyLift} />
          <feFuncG type="linear" slope={g.bodyLift} />
          <feFuncB type="linear" slope={g.bodyLift} />
        </feComponentTransfer>
        {/* Edge mask: blue of the map into alpha. The bent glass shows only at the edges and
            the body colour fills the rest, so the bend is seen and the centre is undistorted. */}
        <feColorMatrix
          in="map"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0"
          result="edge"
        />
        <feComposite in="glass" in2="edge" operator="in" result="glassEdge" />
        <feComposite
          in="bodyColour"
          in2="edge"
          operator="out"
          result="bodyCentre"
        />
        <feComposite
          in="glassEdge"
          in2="bodyCentre"
          operator="arithmetic"
          k1="0"
          k2="1"
          k3="1"
          k4="0"
          result="bodyEdge"
        />
        <feComposite
          in="glass"
          in2="bodyEdge"
          operator="arithmetic"
          k1="0"
          k2={1 - g.body}
          k3={g.body}
          k4="0"
        />
      </filter>
    </svg>
  )
}

/**
 * Liquid glass (D25): the one shared surface for the header pill, the mobile sheet and the
 * Contact me button. It measures itself, draws its bend map for that size and redraws on resize.
 * Pass `radius` for a sheet; otherwise it is a capsule.
 */
export function Glass({
  className = '',
  children,
  radius,
  style,
  ...rest
}: ComponentPropsWithoutRef<'div'> & { radius?: number }) {
  const id = `glass-${useId().replace(/:/g, '')}`
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      const w = Math.round(el.offsetWidth)
      const h = Math.round(el.offsetHeight)
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }))
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const images: GlassImages | null = useMemo(() => {
    if (!size || size.w === 0 || size.h === 0) return null
    const r = Math.min(radius ?? size.h / 2, size.h / 2, size.w / 2)
    return drawGlassImages({ w: size.w, h: size.h, r }, GLASS)
  }, [size, radius])

  const refract = images !== null && supportsRefraction()
  const glassStyle: CSSProperties = {
    // Until the first measure, a plain capsule so nothing flashes square.
    ...(images ? { clipPath: images.clip } : { borderRadius: 9999 }),
    backdropFilter: refract ? `url(#${id})` : fallbackBlur,
    WebkitBackdropFilter: fallbackBlur,
    background: mixWhite(GLASS.tint),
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
        className={`relative isolate ${className}`}
        style={glassStyle}
        {...rest}
      >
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
        {children}
      </div>
    </>
  )
}
