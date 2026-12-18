import type { ImageMeta } from '@/features/projects/types/image-meta'

/** Every project image's URL and size, for the main page's previews. Only URLs
 * and sizes load here; the image files are fetched when a row shows one (N1.7). */
export const previewImages = import.meta.glob<ImageMeta>(
  '@/content/projects/*/images/*',
  { query: '?image-meta', import: 'default', eager: true },
)
