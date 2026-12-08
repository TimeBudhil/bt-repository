import type { GlassSettings } from './glass-settings'

/** An element's size and corner radius, in CSS pixels. */
export type Shape = { w: number; h: number; r: number }

const CURVE_SAMPLES = 128

/** Convex squircle surface height, `y = (1 - (1 - x)^4)^(1/4)`, for x in 0..1 across the bezel. */
const height = (x: number) => Math.pow(1 - Math.pow(1 - x, 4), 0.25)

/** Displacement against distance into the bezel (0..1 of its width), normalised to peak at 1. */
function profileCurve(ior: number): number[] {
  const out: number[] = []
  for (let i = 0; i < CURVE_SAMPLES; i++) {
    const x = i / (CURVE_SAMPLES - 1)
    const d = 1e-3
    const slope =
      (height(Math.min(1, x + d)) - height(Math.max(0, x - d))) / (2 * d)
    const incident = Math.atan(slope)
    const refracted = Math.asin(Math.sin(incident) / ior)
    out.push(Math.tan(incident - refracted) * Math.max(0.05, height(x)))
  }
  const peak = Math.max(...out.map(Math.abs)) || 1
  return out.map((v) => v / peak)
}

/** Signed distance to a rounded-rect outline with superellipse corners, plus its outward normal. */
function distanceField({ w, h, r }: Shape, x: number, y: number, n: number) {
  const px = x - w / 2
  const py = y - h / 2
  const qx = Math.abs(px) - w / 2 + r
  const qy = Math.abs(py) - h / 2 + r
  const cx = Math.max(qx, 0)
  const cy = Math.max(qy, 0)
  const corner = Math.pow(cx ** n + cy ** n, 1 / n)
  const sd = Math.min(Math.max(qx, qy), 0) + corner - r
  let nx: number
  let ny: number
  if (qx > 0 && qy > 0) {
    const gx = qx ** (n - 1)
    const gy = qy ** (n - 1)
    const l = Math.hypot(gx, gy)
    nx = gx / l
    ny = gy / l
  } else if (qx > qy) {
    nx = 1
    ny = 0
  } else {
    nx = 0
    ny = 1
  }
  return {
    depth: -sd,
    nx: nx * Math.sign(px || 1),
    ny: ny * Math.sign(py || 1),
  }
}

/**
 * The bend map of one element: a pure function of its size and the glass settings. Refraction
 * exists only in the bezel along the edge; `magnitude` is 0..1 of the peak, `displacement` the
 * unit-scaled shift (sampled from further in, like a convex lens).
 */
export function bendMap(shape: Shape, glass: GlassSettings) {
  const curve = profileCurve(glass.ior)
  const at = (x: number, y: number) => {
    const f = distanceField(shape, x, y, glass.smoothing)
    const inBezel = f.depth >= 0 && f.depth < glass.bezel
    const m = inBezel
      ? Math.abs(
          curve[
            Math.min(
              CURVE_SAMPLES - 1,
              Math.round((f.depth / glass.bezel) * (CURVE_SAMPLES - 1)),
            )
          ],
        )
      : 0
    return { f, m }
  }
  return {
    depthAt: (x: number, y: number) => at(x, y).f.depth,
    magnitude: (x: number, y: number) => at(x, y).m,
    /**
     * Where the bent backdrop shows: 1 over the strongest part of the bezel, easing to 0 at its
     * inner edge, so the centre stays undistorted (R12.2).
     */
    edgeMask: (x: number, y: number) => {
      const t = Math.min(
        1,
        Math.max(0, (at(x, y).f.depth / glass.bezel - 0.4) / 0.6),
      )
      return 1 - t * t * (3 - 2 * t)
    },
    displacement: (x: number, y: number) => {
      const { f, m } = at(x, y)
      return { dx: -f.nx * m + 0, dy: -f.ny * m + 0 }
    },
    /** Rim highlight plus bezel glow, 0..1 alpha, for the top and bottom edges. */
    rim: (x: number, y: number) => {
      const { f, m } = at(x, y)
      if (f.depth <= -1) return 0
      const dot = -f.ny // light from straight above and below
      let i = Math.pow(Math.max(0, dot), glass.spread)
      i += 0.8 * Math.pow(Math.max(0, -dot), glass.spread)
      i =
        Math.min(1, i) *
        Math.max(0, Math.min(1, f.depth + 1, glass.rimWidth + 1 - f.depth)) *
        glass.specular
      const glow =
        glass.depth * 0.35 * m * (0.35 + 0.65 * Math.pow(Math.abs(dot), 2))
      return Math.min(1, i + glow * (1 - i))
    },
  }
}

/** The outline as an SVG path with superellipse corners, used as the element's clip-path. */
export function outlinePath({ w, h, r }: Shape, n: number): string {
  const pts: string[] = []
  const corners: [number, number, number, number, number][] = [
    [w - r, h - r, 1, 1, 0],
    [r, h - r, -1, 1, 1],
    [r, r, -1, -1, 2],
    [w - r, r, 1, -1, 3],
  ]
  for (const [cx, cy, sx, sy, k] of corners) {
    for (let i = 0; i <= 16; i++) {
      const t = ((k + i / 16) * Math.PI) / 2
      const x = cx + sx * r * Math.pow(Math.abs(Math.cos(t)), 2 / n)
      const y = cy + sy * r * Math.pow(Math.abs(Math.sin(t)), 2 / n)
      pts.push(`${x.toFixed(2)} ${y.toFixed(2)}`)
    }
  }
  return `M ${pts.join(' L ')} Z`
}
