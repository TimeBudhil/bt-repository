import type { z } from 'zod'

type Issue = { path: readonly PropertyKey[]; message: string }

/**
 * `['skillGroups', 0, 'label']` with root `profile`
 * -> `profile.skillGroups[0].label`. An empty path is the root itself.
 */
function formatPath(path: readonly PropertyKey[], root: string) {
  const formatted = path
    .map((key) => (typeof key === 'number' ? `[${key}]` : `.${String(key)}`))
    .join('')
  if (!root) return formatted.replace(/^\./, '') || '(root)'
  return `${root}${formatted}`
}

/**
 * Every issue, one per line: `  - <path>: <message>`. `root` prefixes each
 * path, e.g. `projects` -> `projects[1].title`.
 */
export function formatZodIssues(issues: readonly Issue[], root = '') {
  return issues
    .map((issue) => `  - ${formatPath(issue.path, root)}: ${issue.message}`)
    .join('\n')
}

/** The one error format every content loader throws. */
export function invalidContentError(
  file: string,
  issues: readonly Issue[],
  root = '',
) {
  return new Error(
    `Invalid content in ${file}:\n${formatZodIssues(issues, root)}`,
  )
}

/**
 * Validates raw content against a schema. Throws an error naming the file and
 * every invalid field, e.g.
 *
 * ```
 * Invalid content in src/content/projects.ts:
 *   - projects[1].title: Invalid input: expected string, received undefined
 * ```
 */
export function parseContent<Schema extends z.ZodType>(
  schema: Schema,
  raw: unknown,
  source: {
    /** Content file, relative to the repo root. */
    file: string
    /** Name prefixed to each field path, e.g. `projects`. */
    root?: string
  },
): z.output<Schema> {
  const result = schema.safeParse(raw)
  if (result.success) return result.data
  throw invalidContentError(source.file, result.error.issues, source.root)
}
