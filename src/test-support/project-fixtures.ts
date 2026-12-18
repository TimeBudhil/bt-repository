// The valid project fixtures (tests/fixtures/projects/valid-*), shaped like the
// real loaders, for tests that render project pages without the real content.
import type { ComponentType } from 'react'
import type { ImageMeta } from '@/features/projects/types/image-meta'
import {
  createProjectPages,
  type ProjectPageProps,
} from '@/features/projects/lib/create-project-pages'
import { parseProjectFolders } from '@/features/projects/lib/parse-project-folders'

const valid = (path: string) => /\/valid-(md|tsx)\//.test(path)

export const fixtureProjects = parseProjectFolders({
  projects: Object.fromEntries(
    Object.entries(
      import.meta.glob('/tests/fixtures/projects/*/project.ts', {
        import: 'default',
        eager: true,
      }),
    ).filter(([path]) => valid(path)),
  ),
  pages: Object.keys(
    import.meta.glob('/tests/fixtures/projects/*/page.{md,tsx}'),
  ).filter(valid),
})

export const fixtureProjectPage = createProjectPages({
  md: import.meta.glob<string>('/tests/fixtures/projects/*/page.md', {
    query: '?raw',
    import: 'default',
  }),
  tsx: import.meta.glob<{ default: ComponentType<ProjectPageProps> }>(
    '/tests/fixtures/projects/*/page.tsx',
  ),
  images: import.meta.glob<ImageMeta>('/tests/fixtures/projects/*/images/*', {
    query: '?image-meta',
    import: 'default',
    eager: true,
  }),
})
