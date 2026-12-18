import { parseContent } from '@/lib/parse-content'
import {
  projectFileSchema,
  type Project,
} from '@/features/projects/types/project'

/** Glob results for `src/content/projects/*`: loaded `project.ts` defaults by path, and page-file paths. */
export type ProjectFolders = {
  projects: Record<string, unknown>
  pages: readonly string[]
}

const folderOf = (path: string) =>
  /\/([^/]+)\/(?:project\.ts|page\.(?:md|tsx))$/.exec(path)?.[1]

/**
 * Validates every project folder: its `project.ts` against the schema and
 * exactly one of `page.md` / `page.tsx`. Returns projects sorted by `order`, slug = folder name. Throws naming the folder and field.
 */
export function parseProjectFolders({
  projects,
  pages,
}: ProjectFolders): Project[] {
  const pageFiles = new Map<string, string[]>()
  for (const path of pages) {
    const folder = folderOf(path)
    if (!folder) continue
    pageFiles.set(folder, [...(pageFiles.get(folder) ?? []), path])
  }

  const folders = new Map<string, unknown>()
  for (const [path, raw] of Object.entries(projects)) {
    const folder = folderOf(path)
    if (folder) folders.set(folder, raw)
  }

  for (const folder of pageFiles.keys()) {
    if (!folders.has(folder)) {
      throw new Error(
        `Invalid content in src/content/projects/${folder}/: it has a page file but no project.ts`,
      )
    }
  }

  const parsed = [...folders.keys()].sort().map((folder) => {
    const dir = `src/content/projects/${folder}`
    const found = pageFiles.get(folder) ?? []
    if (found.length === 0) {
      throw new Error(
        `Invalid content in ${dir}/: it needs one of page.md or page.tsx`,
      )
    }
    if (found.length > 1) {
      throw new Error(
        `Invalid content in ${dir}/: it has both page.md and page.tsx, keep only one`,
      )
    }
    const data = parseContent(projectFileSchema, folders.get(folder), {
      file: `${dir}/project.ts`,
    })
    return { slug: folder, ...data }
  })

  const seen = new Map<number, string>()
  for (const project of parsed) {
    const other = seen.get(project.order)
    if (other !== undefined) {
      throw new Error(
        `Invalid content in src/content/projects/${project.slug}/project.ts:\n  - order: ${project.order} is also used by ${other}`,
      )
    }
    seen.set(project.order, project.slug)
  }
  return parsed.sort((a, b) => a.order - b.order)
}
