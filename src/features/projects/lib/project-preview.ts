import type { ImageMeta } from '@/features/projects/types/image-meta'
import type { Project } from '@/features/projects/types/project'

/** `?image-meta` imports of every project image, keyed by file path (D73). */
export type PreviewImages = Record<string, ImageMeta>

/** The image `project.preview` names in the project's `images/` folder, if any (R16). */
export function projectPreview(
  project: Pick<Project, 'slug' | 'preview'>,
  images: PreviewImages,
): ImageMeta | undefined {
  if (!project.preview) return undefined
  const suffix = `/${project.slug}/images/${project.preview}`
  const key = Object.keys(images).find((k) => k.endsWith(suffix))
  return key ? images[key] : undefined
}

export type Point = { x: number; y: number }
export type Box = { width: number; height: number }

/**
 * Where the hover preview's top-left goes (R16.1): offset down and right of the
 * anchor (the pointer, or the row's edge for keyboard focus), flipped to the
 * other side of it near the right or bottom edge, then clamped so the whole
 * preview stays inside the viewport.
 */
export function placePreview({
  anchor,
  size,
  viewport,
  offset,
  margin,
}: {
  anchor: Point
  size: Box
  viewport: Box
  offset: number
  margin: number
}): Point {
  const place = (a: number, extent: number, room: number) => {
    const after = a + offset
    const start = after + extent > room - margin ? a - offset - extent : after
    return Math.max(margin, Math.min(start, room - extent - margin))
  }
  return {
    x: place(anchor.x, size.width, viewport.width),
    y: place(anchor.y, size.height, viewport.height),
  }
}
