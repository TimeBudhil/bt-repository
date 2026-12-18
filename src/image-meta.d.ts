// Types the `?image-meta` import of a project image (see `ImageMeta`).
declare module '*?image-meta' {
  import type { ImageMeta } from '@/features/projects/types/image-meta'
  const meta: ImageMeta
  export default meta
}
