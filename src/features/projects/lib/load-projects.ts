import { parseProjectFolders } from './parse-project-folders'
import type { Project } from '@/features/projects/types/project'

/** Only projects flagged `featured`, in content order (D8). */
export function selectFeatured(projects: readonly Project[]): Project[] {
  return projects.filter((project) => project.featured)
}

/** Whether any project is featured, i.e. Projects has something to show (R2.3). */
export function hasFeatured(projects: readonly Project[]): boolean {
  return projects.some((project) => project.featured)
}

let cached: Project[] | undefined

/**
 * Every project folder in `src/content/projects/`, validated once, by folder
 * name. The page files are globbed lazily (paths only), so no page body reaches the main bundle; `project.ts` files
 * are small and eager. `scripts/check-content.ts` runs this in `npm run check`
 * and before every build.
 */
export function getProjects(): Project[] {
  cached ??= parseProjectFolders({
    projects: import.meta.glob('@/content/projects/*/project.ts', {
      import: 'default',
      eager: true,
    }),
    pages: Object.keys(import.meta.glob('@/content/projects/*/page.{md,tsx}')),
  })
  return cached
}

/** The featured projects, validated once. */
export function getFeaturedProjects(): Project[] {
  return selectFeatured(getProjects())
}
