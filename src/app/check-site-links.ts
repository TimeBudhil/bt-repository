import { getProjects } from '@/features/projects/lib/load-projects'
import { getThoughts } from '@/features/thoughts/lib/load-thought-bodies'
import { findMarkdownLinkProblems, type LinkedDocument } from '@/lib/site-links'

/**
 * The ids of the main page's sections, read from the entry files in
 * `src/app/sections/`. The entries import page components (and a Vite-only
 * query), which Node can't load, so the ids are read from their text.
 */
function getSectionIds(): string[] {
  const entries = import.meta.glob<string>(
    ['@/app/sections/*.ts', '!@/app/sections/*.test.ts'],
    { query: '?raw', import: 'default', eager: true },
  )
  return Object.values(entries).flatMap((source) =>
    [...source.matchAll(/^\s*id:\s*'([^']+)'/gm)].map((m) => m[1]),
  )
}

/** The thought and project slugs and section ids a site link may point at. */
export function getKnownTargets() {
  return {
    thoughtSlugs: getThoughts().list.map((t) => t.slug),
    projectSlugs: getProjects().map((p) => p.slug),
    sectionIds: getSectionIds(),
  }
}

/**
 * Throws, naming every Markdown link in a thought or `page.md` that points at
 * a missing thought, project or section (R17.4). Run by the content check, so
 * it fails `npm run check` and `npm run build`.
 */
export function checkSiteLinks(): void {
  const files = {
    ...import.meta.glob<string>('@/content/thoughts/*.md', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
    ...import.meta.glob<string>('@/content/projects/*/page.md', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  }
  const documents: LinkedDocument[] = Object.entries(files).map(
    ([path, body]) => ({ file: path.replace(/^.*?src\//, 'src/'), body }),
  )
  const problems = findMarkdownLinkProblems(documents, getKnownTargets())
  if (problems.length > 0) throw new Error(problems.join('\n'))
}
