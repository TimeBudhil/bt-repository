// Post-build step (R18.1, D63): writes `dist/projects/<slug>/index.html` for
// each project, a copy of the built app shell with that project's own tags.
// CloudFront serves it through the viewer-request rewrite (D44). Task 16 adds
// the OG card rendering to `post-build.ts`, which calls this.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

export const SITE_URL = 'https://www.budhilthijm.com'

/** Where a project's 1200x630 card lives; the one place that path is spelled. */
export const projectOgImagePath = (slug: string) => `projects/${slug}/og.png`

export const projectOgImageUrl = (slug: string) =>
  `${SITE_URL}/${projectOgImagePath(slug)}`

type PageProject = { slug: string; title: string; summary: string }

const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

// Each rule finds one tag in the shell and swaps the part that varies.
function replaceOnce(
  html: string,
  pattern: RegExp,
  value: string,
  tag: string,
) {
  if (!pattern.test(html)) {
    throw new Error(`Project pages: the built index.html has no ${tag}`)
  }
  return html.replace(
    pattern,
    (_m, before: string, after: string) => `${before}${value}${after ?? ''}`,
  )
}

function projectHtml(shell: string, project: PageProject, profileName: string) {
  const title = escapeHtml(`${project.title} · ${profileName}`)
  const description = escapeHtml(project.summary)
  const url = `${SITE_URL}/projects/${project.slug}`
  const rules: [RegExp, string, string][] = [
    [/(<title>)[^<]*(<\/title>)/, title, '<title>'],
    [
      /(<meta\s+name="description"\s+content=")[^"]*(")/,
      description,
      'meta description',
    ],
    [/(<link\s+rel="canonical"\s+href=")[^"]*(")/, url, 'canonical link'],
    [/(<meta\s+property="og:url"\s+content=")[^"]*(")/, url, 'og:url'],
    [/(<meta\s+property="og:title"\s+content=")[^"]*(")/, title, 'og:title'],
    [
      /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
      description,
      'og:description',
    ],
    [
      /(<meta\s+property="og:image"\s+content=")[^"]*(")/,
      projectOgImageUrl(project.slug),
      'og:image',
    ],
  ]
  return rules.reduce(
    (html, [pattern, value, tag]) => replaceOnce(html, pattern, value, tag),
    shell,
  )
}

/** Writes one page per project into `distDir/projects/<slug>/index.html`. */
export function writeProjectPages(options: {
  distDir: string
  projects: readonly PageProject[]
  profileName: string
}): void {
  const { distDir, projects, profileName } = options
  const shell = readFileSync(join(distDir, 'index.html'), 'utf8')
  for (const project of projects) {
    const folder = join(distDir, 'projects', project.slug)
    mkdirSync(folder, { recursive: true })
    writeFileSync(
      join(folder, 'index.html'),
      projectHtml(shell, project, profileName),
    )
  }
}
