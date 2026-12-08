import { bendMap, outlinePath, type Shape } from './glass-map'
import type { GlassSettings } from './glass-settings'

export type GlassImages = {
  /** Displacement map as an image URL: red = x shift, green = y shift, 128 = none; blue = edge mask. */
  displacement: string
  /** White rim and bezel glow, alpha only. */
  rim: string
  /** The outline as a CSS `clip-path` value. */
  clip: string
}

/** Draw the maps at screen resolution (1x or 2x) so the rim stays sharp. Browser only. */
export function drawGlassImages(
  shape: Shape,
  glass: GlassSettings,
): GlassImages | null {
  const k = Math.min(2, Math.max(1, Math.round(devicePixelRatio || 1)))
  const canvas = document.createElement('canvas')
  canvas.width = shape.w * k
  canvas.height = shape.h * k
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const map = bendMap(shape, glass)
  const disp = ctx.createImageData(canvas.width, canvas.height)
  const rim = ctx.createImageData(canvas.width, canvas.height)
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const i = (y * canvas.width + x) * 4
      const px = (x + 0.5) / k
      const py = (y + 0.5) / k
      const { dx, dy } = map.displacement(px, py)
      disp.data[i] = 128 + dx * 127
      disp.data[i + 1] = 128 + dy * 127
      // Blue is unused by the displacement; it carries the edge mask for the filter.
      disp.data[i + 2] = map.edgeMask(px, py) * 255
      disp.data[i + 3] = 255
      const a = map.rim(px, py)
      if (a > 0) {
        rim.data[i] = rim.data[i + 1] = rim.data[i + 2] = 255
        rim.data[i + 3] = a * 255
      }
    }
  }
  ctx.putImageData(disp, 0, 0)
  const displacement = canvas.toDataURL()
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.putImageData(rim, 0, 0)
  return {
    displacement,
    rim: canvas.toDataURL(),
    clip: `path('${outlinePath(shape, glass.smoothing)}')`,
  }
}
