import { projects as rawProjects } from '@/content/projects'
import { parseContent } from '@/lib/parse-content'
import {
  projectListSchema,
  type Project,
} from '@/features/projects/types/project'

/**
 * Validates raw project content, in content order. Throws naming every
 * invalid field, e.g. `projects[1].title`.
 */
export function parseProjects(raw: unknown): Project[] {
  return parseContent(projectListSchema, raw, {
    file: 'src/content/projects.ts',
    root: 'projects',
  })
}

/** Only projects flagged `featured`, in content order (D8). */
export function selectFeatured(projects: readonly Project[]): Project[] {
  return projects.filter((project) => project.featured)
}

/** Whether any project is featured, i.e. Projects has something to show (R2.3). */
export function hasFeatured(projects: readonly Project[]): boolean {
  return projects.some((project) => project.featured)
}

let cached: Project[] | undefined

/** The featured projects (`@/content/projects`), validated once. */
export function getFeaturedProjects(): Project[] {
  cached ??= selectFeatured(parseProjects(rawProjects))
  return cached
}
