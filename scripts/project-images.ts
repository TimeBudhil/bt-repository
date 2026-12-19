// The project image rules (R15.5, N1.7, D73): every image a project folder
// uses must exist, carry alt text and weigh at most 300 KB. Shared by the Vite
// plugin (fails `vite build`) and the content check (fails `npm run check`).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { root } from './import-from-src.ts'
import { parseImageLayout } from '../src/features/projects/lib/image-layout.ts'

export const IMAGE_LIMIT_BYTES = 300 * 1024

const REMOTE = /^([a-z][a-z0-9+.-]*:|\/|#)/i
const IMAGE_FILE = /\.(png|jpe?g|gif|webp|avif|svg)$/i

const shown = (path: string) => relative(root, path)

/** Markdown `![alt](src)` images and `<Figure ... />` tags in a page file. */
function pageImages(file: string, text: string) {
  const found: {
    alt: string | undefined
    src: string | undefined
    title?: string
  }[] = []
  if (file.endsWith('.md')) {
    for (const m of text.matchAll(
      /!\[([^\]]*)\]\(\s*<?([^)\s>]*)>?(?:\s+"([^"]*)")?/g,
    )) {
      found.push({ alt: m[1], src: m[2], title: m[3] })
    }
  } else {
    for (const m of text.matchAll(/<Figure\b[^>]*?\/?>/gs)) {
      const tag = m[0]
      const alt = /\balt=(?:"([^"]*)"|'([^']*)'|(\{))/.exec(tag)
      found.push({
        alt: alt ? (alt[1] ?? alt[2] ?? 'expression') : undefined,
        src: /\bsrc="([^"]*)"/.exec(tag)?.[1],
      })
    }
  }
  return found
}

/** Problems in one project folder, each naming the file; empty when it is clean. */
export function checkProjectFolder(dir: string): string[] {
  const problems: string[] = []

  for (const name of ['page.md', 'page.tsx']) {
    const file = join(dir, name)
    if (!existsSync(file)) continue
    for (const { alt, src, title } of pageImages(
      file,
      readFileSync(file, 'utf8'),
    )) {
      if (!alt?.trim()) {
        problems.push(
          `${shown(file)}: image ${src ?? '(dynamic)'} has no alt text`,
        )
      }
      for (const problem of parseImageLayout(title).problems) {
        problems.push(`${shown(file)}: image ${src ?? '(dynamic)'}: ${problem}`)
      }
      if (src && !REMOTE.test(src) && !existsSync(join(dir, src))) {
        problems.push(`${shown(file)}: image ${src} does not exist`)
      }
    }
  }

  const projectFile = join(dir, 'project.ts')
  if (existsSync(projectFile)) {
    const preview = /\bpreview:\s*['"]([^'"]+)['"]/.exec(
      readFileSync(projectFile, 'utf8'),
    )?.[1]
    if (preview && !existsSync(join(dir, 'images', preview))) {
      problems.push(
        `${shown(projectFile)}: preview image images/${preview} does not exist`,
      )
    }
  }

  const imagesDir = join(dir, 'images')
  if (existsSync(imagesDir)) {
    for (const name of readdirSync(imagesDir)) {
      if (!IMAGE_FILE.test(name)) continue
      const file = join(imagesDir, name)
      if (statSync(file).size > IMAGE_LIMIT_BYTES) {
        problems.push(
          `${shown(file)}: image is over 300 KB, compress or resize it`,
        )
      }
    }
  }
  return problems
}

/** Problems across every folder in a projects directory. */
export function checkProjectImages(projectsDir: string): string[] {
  if (!existsSync(projectsDir)) return []
  return readdirSync(projectsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .flatMap((entry) => checkProjectFolder(join(projectsDir, entry.name)))
}

/** Throws one error naming every problem file, or returns when all is clean. */
export function assertProjectImages(projectsDir: string): void {
  const problems = checkProjectImages(projectsDir)
  if (problems.length > 0) {
    throw new Error(`Invalid project images:\n  - ${problems.join('\n  - ')}`)
  }
}
