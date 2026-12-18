// OG cards (R18.2, N4.1, D64, D74): renders the main card and each project's
// card to PNG with resvg, from SVG templates in the committed Newsreader TTF.
// A project's own `images/og.png` wins when it is exactly 1200x630. Colours
// come from the light theme's tokens (D6), read from tokens.css at build time.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Resvg } from '@resvg/resvg-js'
import { imageSize } from 'image-size'
import { SITE_URL } from './project-pages.ts'

export const CARD_WIDTH = 1200
export const CARD_HEIGHT = 630

const FONT_FILE = fileURLToPath(
  new URL('./og/fonts/Newsreader-VF.ttf', import.meta.url),
)
const FONT_FAMILY = 'Newsreader'
const MARGIN = 100
const TEXT_WIDTH = CARD_WIDTH - 2 * MARGIN

/** SVG to PNG with the committed font only: no system fonts (D74). */
export function renderOgCard(svg: string): Buffer {
  return new Resvg(svg, {
    fitTo: { mode: 'width', value: CARD_WIDTH },
    font: {
      fontFiles: [FONT_FILE],
      loadSystemFonts: false,
      defaultFontFamily: FONT_FAMILY,
    },
  })
    .render()
    .asPng()
}

type Tokens = Record<string, string>

/** The custom properties of the first `:root` block (the light theme). */
export function lightTokens(css: string): Tokens {
  const block = /:root\s*\{([\s\S]*?)\n\}/.exec(css)?.[1] ?? ''
  return Object.fromEntries(
    [...block.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((m) => [
      m[1],
      m[2].trim(),
    ]),
  )
}

const need = (tokens: Tokens, name: string) => {
  const value = tokens[name]
  if (!value) throw new Error(`OG cards: tokens.css has no ${name}`)
  return value
}

const escapeXml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

const text = (
  content: string,
  attrs: { x: number; y: number; size: number; fill: string } & Record<
    string,
    string | number
  >,
) => {
  const attributes = Object.entries(attrs)
    .map(([key, value]) => `${key === 'size' ? 'font-size' : key}="${value}"`)
    .join(' ')
  return `<text font-family="${FONT_FAMILY}" ${attributes}>${escapeXml(content)}</text>`
}

function textWidth(content: string, size: number, weight = 400): number {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="400"><text x="0" y="200" font-family="${FONT_FAMILY}" font-size="${size}" font-weight="${weight}">${escapeXml(content)}</text></svg>`
  const resvg = new Resvg(svg, {
    font: {
      fontFiles: [FONT_FILE],
      loadSystemFonts: false,
      defaultFontFamily: FONT_FAMILY,
    },
  })
  return resvg.getBBox()?.width ?? 0
}

/** Greedy word wrap to `maxWidth`; past `maxLines` the last line ends in an ellipsis. */
export function wrapLines(
  content: string,
  size: number,
  maxWidth: number,
  maxLines: number,
  weight = 400,
): string[] {
  const lines: string[] = []
  let current = ''
  const words = content.split(/\s+/).filter(Boolean)
  for (const [index, word] of words.entries()) {
    const next = current ? `${current} ${word}` : word
    if (!current || textWidth(next, size, weight) <= maxWidth) {
      current = next
      continue
    }
    if (lines.length === maxLines - 1) {
      return [
        ...lines,
        ellipsize(
          `${current} ${words.slice(index).join(' ')}`,
          size,
          maxWidth,
          weight,
        ),
      ]
    }
    lines.push(current)
    current = word
  }
  if (current) lines.push(current)
  return lines
}

// Cuts `content` to fit one line, dropping words until the ellipsis fits.
function ellipsize(
  content: string,
  size: number,
  maxWidth: number,
  weight: number,
) {
  const words = content.split(' ')
  while (words.length > 1) {
    const line = `${words.join(' ')}…`
    if (textWidth(line, size, weight) <= maxWidth) return line
    words.pop()
  }
  return `${words[0]}…`
}

function background(tokens: Tokens) {
  return `<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${need(tokens, '--bg-top')}"/>
      <stop offset="0.6" stop-color="${need(tokens, '--bg-mid')}"/>
      <stop offset="1" stop-color="${need(tokens, '--bg-bottom')}"/>
    </linearGradient>
    <filter id="soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60"/></filter>
  </defs>
  <rect width="${CARD_WIDTH}" height="${CARD_HEIGHT}" fill="url(#bg)"/>
  <g filter="url(#soft)" opacity="0.55">
    <circle cx="1020" cy="120" r="170" fill="${need(tokens, '--blob-gold')}"/>
    <circle cx="1130" cy="470" r="140" fill="${need(tokens, '--blob-terracotta')}" opacity="0.7"/>
    <circle cx="780" cy="640" r="130" fill="${need(tokens, '--blob-sunset')}"/>
  </g>`
}

const svgOpen = `<svg xmlns="http://www.w3.org/2000/svg" width="${CARD_WIDTH}" height="${CARD_HEIGHT}" viewBox="0 0 ${CARD_WIDTH} ${CARD_HEIGHT}">`

type Site = { name: string; url: string }

export function projectCardSvg(
  project: { title: string; summary: string },
  site: Site,
  tokens: Tokens,
): string {
  const ink = need(tokens, '--ink-strong')
  const soft = need(tokens, '--ink-soft')
  const accent = need(tokens, '--accent')
  const title = wrapLines(project.title, 76, TEXT_WIDTH, 2, 500)
  const titleBottom = 190 + (title.length - 1) * 86
  const summaryTop = titleBottom + 70
  const summary = wrapLines(project.summary, 31, TEXT_WIDTH, 4)
  return `${svgOpen}
  ${background(tokens)}
  ${text(site.name, { x: MARGIN, y: 92, size: 30, fill: accent })}
  ${title.map((line, i) => text(line, { x: MARGIN, y: 190 + i * 86, size: 76, 'font-weight': 500, 'letter-spacing': -1.1, fill: ink })).join('\n  ')}
  <rect x="${MARGIN}" y="${titleBottom + 32}" width="120" height="4" fill="${need(tokens, '--accent-decor')}"/>
  ${summary.map((line, i) => text(line, { x: MARGIN, y: summaryTop + 40 + i * 44, size: 31, fill: soft })).join('\n  ')}
  ${text(site.url, { x: MARGIN, y: 566, size: 28, fill: accent })}
</svg>`
}

export function mainCardSvg(
  profile: { name: string; tagline: string; currentFocus: string },
  site: Site,
  tokens: Tokens,
): string {
  const ink = need(tokens, '--ink-strong')
  const summary = wrapLines(profile.currentFocus, 28, TEXT_WIDTH, 3)
  const buttonY = 482
  const label = 'Contact me'
  const buttonWidth = Math.ceil(textWidth(label, 26, 500)) + 72
  return `${svgOpen}
  ${background(tokens)}
  ${text(profile.name, { x: MARGIN, y: 190, size: 104, 'font-weight': 500, 'letter-spacing': -1.6, fill: ink })}
  <rect x="${MARGIN}" y="218" width="120" height="4" fill="${need(tokens, '--accent-decor')}"/>
  ${text(profile.tagline, { x: MARGIN, y: 285, size: 42, fill: need(tokens, '--ink-soft') })}
  ${summary.map((line, i) => text(line, { x: MARGIN, y: 350 + i * 40, size: 28, fill: need(tokens, '--ink') })).join('\n  ')}
  <rect x="${MARGIN + 0.5}" y="${buttonY + 0.5}" width="${buttonWidth}" height="56" rx="28" fill="${need(tokens, '--glass-light')}" fill-opacity="0.4" stroke="${need(tokens, '--ink-strong')}" stroke-opacity="0.15"/>
  ${text(label, { x: MARGIN + buttonWidth / 2, y: buttonY + 37, size: 26, 'font-weight': 500, 'text-anchor': 'middle', fill: ink })}
  ${text(site.url, { x: MARGIN + buttonWidth + 40, y: buttonY + 38, size: 28, fill: need(tokens, '--accent') })}
</svg>`
}

type OgProject = { slug: string; title: string; summary: string }

/** The project's own og.png if it has one; it must be exactly 1200x630. */
function ownCard(path: string, slug: string): Buffer | undefined {
  if (!existsSync(path)) return undefined
  const bytes = readFileSync(path)
  const { width, height } = imageSize(bytes)
  if (width !== CARD_WIDTH || height !== CARD_HEIGHT) {
    throw new Error(
      `OG cards: ${slug}/images/og.png is ${width}x${height}, must be ${CARD_WIDTH}x${CARD_HEIGHT}`,
    )
  }
  return bytes
}

/**
 * Writes `og-card.png` (the main card) and `projects/<slug>/og.png` for each
 * project into `distDir`. `projectsDir` holds the project folders.
 */
export function writeOgCards(options: {
  distDir: string
  projectsDir: string
  projects: readonly OgProject[]
  profile: { name: string; tagline: string; currentFocus: string }
  tokensCss: string
}): void {
  const { distDir, projectsDir, projects, profile, tokensCss } = options
  const tokens = lightTokens(tokensCss)
  const host = new URL(SITE_URL).host
  writeFileSync(
    join(distDir, 'og-card.png'),
    renderOgCard(
      mainCardSvg(profile, { name: profile.name, url: host }, tokens),
    ),
  )
  for (const project of projects) {
    const png =
      ownCard(join(projectsDir, project.slug, 'images/og.png'), project.slug) ??
      renderOgCard(
        projectCardSvg(
          project,
          { name: profile.name, url: `${host}/projects/${project.slug}` },
          tokens,
        ),
      )
    const folder = join(distDir, 'projects', project.slug)
    mkdirSync(folder, { recursive: true })
    writeFileSync(join(folder, 'og.png'), png)
  }
}
