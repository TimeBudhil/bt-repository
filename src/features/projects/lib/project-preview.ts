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
