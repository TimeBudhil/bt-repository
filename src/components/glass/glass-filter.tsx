import { useEffect } from 'react'

function supportsRefraction() {
  return (
    CSS.supports?.('backdrop-filter', 'url(#liquid-glass)') &&
    /Chrome\//.test(navigator.userAgent)
  )
}

/** A displacement-map channel value (not a palette colour), as 0-255 sRGB. Exempted by name in tests/tokens.test.ts. */
const ch = (r: number, g: number, b: number) =>
  `color(srgb ${r / 255} ${g / 255} ${b / 255})`

/** Edge-only displacement map: only the rim bends the backdrop, like a lens. */
function edgeMap(band: number) {
  const b = band * 100
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' preserveAspectRatio='none'><defs>` +
    `<linearGradient id='h' x1='0' x2='1' y1='0' y2='0'><stop offset='0' stop-color='${ch(255, 0, 0)}'/><stop offset='${b}%' stop-color='${ch(128, 0, 0)}'/>` +
    `<stop offset='${100 - b}%' stop-color='${ch(128, 0, 0)}'/><stop offset='1' stop-color='${ch(0, 0, 0)}'/></linearGradient>` +
    `<linearGradient id='v' x1='0' x2='0' y1='0' y2='1'><stop offset='0' stop-color='${ch(0, 255, 0)}'/><stop offset='${b}%' stop-color='${ch(0, 128, 0)}'/>` +
    `<stop offset='${100 - b}%' stop-color='${ch(0, 128, 0)}'/><stop offset='1' stop-color='${ch(0, 0, 0)}'/></linearGradient>` +
    `</defs><rect width='100' height='100' fill='black'/><rect width='100' height='100' fill='url(#h)'/>` +
    `<rect width='100' height='100' fill='url(#v)' style='mix-blend-mode:screen'/></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
const EDGE_MAP = edgeMap(0.07)

/**
 * The SVG refraction filter. Marks <html data-refract> only where the browser
 * supports it (Chrome); elsewhere `.glass` keeps its plain blur (N3.3).
 */
export function GlassFilter() {
  useEffect(() => {
    if (supportsRefraction()) document.documentElement.dataset.refract = 'true'
    return () => {
      delete document.documentElement.dataset.refract
    }
  }, [])
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute">
      <filter
        id="liquid-glass"
        x="0"
        y="0"
        width="100%"
        height="100%"
        colorInterpolationFilters="sRGB"
      >
        <feImage href={EDGE_MAP} preserveAspectRatio="none" result="map" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          scale="101"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  )
}
