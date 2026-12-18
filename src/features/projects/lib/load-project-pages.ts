import type { ComponentType } from 'react'
import type { ImageMeta } from '@/features/projects/types/image-meta'
import {
  createProjectPages,
  type ProjectPageProps,
} from './create-project-pages'

/**
 * The page of each real project folder, by slug, loaded lazily so every page
 * body gets its own chunk (R15.3, N1.8). Import this only from lazily loaded
 * code: it pulls in the Markdown renderer.
 */
export const getProjectPage = createProjectPages({
  md: import.meta.glob<string>('@/content/projects/*/page.md', {
    query: '?raw',
    import: 'default',
  }),
  tsx: import.meta.glob<{ default: ComponentType<ProjectPageProps> }>(
    '@/content/projects/*/page.tsx',
  ),
  images: import.meta.glob<ImageMeta>('@/content/projects/*/images/*', {
    query: '?image-meta',
    import: 'default',
    eager: true,
  }),
})
