import { SLUG_PATTERN } from '@/lib/content-schemas'
import { invalidContentError, parseContent } from '@/lib/parse-content'
import { thoughtSchema, type Thought, type ThoughtMeta } from '../types/thought'

/** Raw thought files: path (only the filename matters) -> file contents. */
export type ThoughtFiles = Record<string, string>

export type ThoughtStore = {
  /** Every thought, newest first. */
  list: Thought[]
  /** The thought with this slug, or `undefined` if there is none. */
  getBySlug: (slug: string) => Thought | undefined
}

const FILENAME = new RegExp(
  `^(\\d{4}-\\d{2}-\\d{2})-(${SLUG_PATTERN})\\.(md|txt)$`,
)
const FILENAME_RULE =
  'must be named YYYY-MM-DD-slug.md or YYYY-MM-DD-slug.txt (slug in lowercase kebab-case)'

function parseFrontmatter(raw: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw)
  if (!match) return { title: undefined, content: raw }
  const titleLine = /^title:\s*(.+)$/m.exec(match[1])
  const title = titleLine?.[1].trim().replace(/^(['"])(.*)\1$/, '$2')
  return { title, content: raw.slice(match[0].length) }
}

const EXCERPT_LENGTH = 160

/** Strips the common markdown syntax so the excerpt reads as plain text. */
function markdownToText(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}(?:#{1,6}|>|[-*+]|\d+\.)\s+/gm, '')
    .replace(/(\*\*|__|\*|_|~~|`)(.+?)\1/g, '$2')
}

function toExcerpt(body: string, format: 'md' | 'txt') {
  const text = (format === 'md' ? markdownToText(body) : body)
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= EXCERPT_LENGTH) return text
  // Cut at the last word boundary within the limit.
  const cut = text.slice(0, EXCERPT_LENGTH + 1)
  const boundary = cut.lastIndexOf(' ')
  return `${(boundary > 0 ? cut.slice(0, boundary) : cut.slice(0, EXCERPT_LENGTH)).trimEnd()}…`
}

export function parseThoughtFile(path: string, raw: string): Thought {
  const filename = path.split('/').pop() ?? path
  const file = `src/content/thoughts/${filename}`
  const name = FILENAME.exec(filename)
  if (!name) {
    throw invalidContentError(file, [
      { path: ['filename'], message: FILENAME_RULE },
    ])
  }
  const [, date, slug] = name
  const format = name[3] as 'md' | 'txt'
  // Frontmatter is a markdown feature; a .txt file is all content.
  const parsed =
    format === 'md' ? parseFrontmatter(raw) : { title: undefined, content: raw }
  let title = parsed.title
  let body = parsed.content.trim()
  if (!title) {
    // No frontmatter title: the first line is the title, the rest the body.
    const [firstLine, ...rest] = body.split(/\r?\n/)
    title = firstLine.replace(/^#+\s*/, '').trim()
    body = rest.join('\n').trim()
  }

  return parseContent(
    thoughtSchema,
    { slug, date, title, body, format, excerpt: toExcerpt(body, format) },
    { file },
  )
}

/**
 * Turns raw thought files into validated thoughts. Throws an error naming the
 * file and every invalid field.
 */
export function parseThoughts(files: ThoughtFiles): ThoughtStore {
  const list = sortNewestFirst(
    Object.entries(files).map(([path, raw]) => parseThoughtFile(path, raw)),
  )
  return {
    list,
    getBySlug: (slug) => list.find((thought) => thought.slug === slug),
  }
}

/** A thought without its body: what the main page needs. */
export function toMeta(thought: Thought): ThoughtMeta {
  const meta: Partial<Thought> = { ...thought }
  delete meta.body
  return meta as ThoughtMeta
}

/** Newest first; same-day thoughts fall back to slug order. */
export function sortNewestFirst<T extends ThoughtMeta>(thoughts: T[]): T[] {
  return [...thoughts].sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
  )
}

/** Where a thought's page lives. */
export function thoughtHref(slug: string) {
  return `/thoughts/${slug}`
}
