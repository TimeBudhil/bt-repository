// Post-build step (R18.1, D63): writes `dist/projects/<slug>/index.html` for
// each project, a copy of the built app shell with that project's own tags.
// CloudFront serves it through the viewer-request rewrite (D44). Task 16 adds
// the OG card rendering to `post-build.ts`, which calls this.
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'

export const SITE_URL = 'https://www.budhilthijm.com'

/** Where a project's 1200x630 card lives; the one place that path is spelled. */
export const projectOgImagePath = (slug: string) => `projects/${slug}/og.png`

export const projectOgImageUrl = (slug: string) =>
  `${SITE_URL}/${projectOgImagePath(slug)}`

type ManifestEntry = { file: string; imports?: string[] }
type Manifest = Record<string, ManifestEntry>

const ROUTE_ENTRY = 'src/features/projects/components/project-route.tsx'

/**
 * The JS chunks a cold open of a project needs besides the entry: the route,
 * its page loader, the Markdown renderer and that project's own page body.
 * Preloading them lets the browser fetch them beside the entry instead of one
 * round trip after another, so the heading renders sooner (N1.6, N1.8).
 * Images stay out: they load lazily.
 */
export function projectChunks(manifest: Manifest, slug: string): string[] {
  const files = new Set<string>()
  const visit = (key: string) => {
    const entry = manifest[key]
    if (!entry || key === 'index.html' || files.has(entry.file)) return
    files.add(entry.file)
    entry.imports?.forEach(visit)
  }
  visit(ROUTE_ENTRY)
  visit(`src/content/projects/${slug}/page.md?raw`)
  return [...files]
}

const preloadTags = (files: string[]) =>
  files
    .map(
      (file) =>
        `    <link rel="modulepreload" crossorigin href="/${file}" />\n`,
    )
    .join('')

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

function projectHtml(
  shell: string,
  project: PageProject,
  profileName: string,
  manifest: Manifest,
) {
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
  const html = rules.reduce(
    (html, [pattern, value, tag]) => replaceOnce(html, pattern, value, tag),
    shell,
  )
  return html.replace(
    '</head>',
    `${preloadTags(projectChunks(manifest, project.slug))}  </head>`,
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
  // The build manifest only feeds the preloads; it is not deployed.
  const manifestDir = join(distDir, '.vite')
  const manifestPath = join(manifestDir, 'manifest.json')
  const manifest: Manifest = existsSync(manifestPath)
    ? (JSON.parse(readFileSync(manifestPath, 'utf8')) as Manifest)
    : {}
  for (const project of projects) {
    const folder = join(distDir, 'projects', project.slug)
    mkdirSync(folder, { recursive: true })
    writeFileSync(
      join(folder, 'index.html'),
      projectHtml(shell, project, profileName, manifest),
    )
  }
  rmSync(manifestDir, { recursive: true, force: true })
}
