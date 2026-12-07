import { projects as rawProjects } from '@/content/projects'
import { parseContent } from '@/lib/parse-content'
import { projectListSchema, type Project } from '../types/project'

export type ProjectCollection = {
  /** Every project, in content order. */
  all: Project[]
  /** Only projects flagged `featured`, in content order (D8). */
  featured: Project[]
}

/**
 * Validates raw project content and returns it ready for the UI. Throws
 * naming every invalid field, e.g. `projects[1].title`.
 */
export function parseProjects(raw: unknown): ProjectCollection {
  const all = parseContent(projectListSchema, raw, {
    file: 'src/content/projects.ts',
    root: 'projects',
  })
  return { all, featured: all.filter((project) => project.featured) }
}

let cached: ProjectCollection | undefined

/** The site's projects (`@/content/projects`), validated once. */
export function getProjects(): ProjectCollection {
  cached ??= parseProjects(rawProjects)
  return cached
}
