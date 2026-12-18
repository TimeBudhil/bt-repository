// N4.1, N4.2, N4.3: seam is the real build output.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

import { beforeAll, describe, expect, it } from 'vitest'

import { root } from '../scripts/import-from-src.ts'
import { buildTo, pngSize } from './helpers/build.ts'

let buildDir = ''
const built = (rel: string) => join(buildDir, rel)

beforeAll(() => {
  buildDir = buildTo('bt-build-out-')
}, 120000)

describe('built index.html head', () => {
  const indexHtml = () => readFileSync(built('index.html'), 'utf8')

  it('has a canonical link and og:url on the www address', () => {
    expect(indexHtml()).toMatch(
      /<link[^>]*rel="canonical"[^>]*href="https:\/\/www\.budhilthijm\.com\/"/,
    )
    expect(indexHtml()).toMatch(
      /<meta[^>]*property="og:url"[^>]*content="https:\/\/www\.budhilthijm\.com\/"/,
    )
  })

  it('fills og:title and og:description from the profile, with no placeholder left', () => {
    const html = indexHtml()
    expect(html).not.toContain('%PROFILE_')
    const title = /<title>([^<]+)<\/title>/.exec(html)?.[1]
    const description = /<meta\s+name="description"\s+content="([^"]+)"/.exec(
      html,
    )?.[1]
    expect(title).toBeTruthy()
    expect(description).toBeTruthy()
    expect(html).toContain(`property="og:title" content="${title}"`)
    expect(html).toContain(`property="og:description" content="${description}"`)
    expect(html).toMatch(/property="og:type"\s+content="website"/)
  })

  it('points og:image at the card by absolute URL, and the card is in the output', () => {
    expect(indexHtml()).toMatch(
      /property="og:image"\s+content="https:\/\/www\.budhilthijm\.com\/og-card\.png"/,
    )
    const png = readFileSync(built('og-card.png'))
    expect(png.subarray(1, 4).toString()).toBe('PNG')
    expect(pngSize(png)).toEqual({ width: 1200, height: 630 })
  })

  it('links the SVG favicon and the apple-touch icon, both present in the output', () => {
    expect(indexHtml()).toMatch(/rel="icon"[^>]*href="\/favicon\.svg"/)
    expect(indexHtml()).toMatch(
      /rel="apple-touch-icon"[^>]*href="\/apple-touch-icon\.png"/,
    )
    expect(statSync(built('favicon.svg')).size).toBeGreaterThan(0)
    const png = readFileSync(built('apple-touch-icon.png'))
    expect(pngSize(png)).toEqual({ width: 180, height: 180 })
  })

  it('does not carry a noindex robots tag on the main page', () => {
    expect(indexHtml()).not.toMatch(/name="robots"/)
  })
})

describe('built project pages (R18.1, D63)', () => {
  const page = (slug: string) =>
    readFileSync(built(`projects/${slug}/index.html`), 'utf8')

  it.each(['nexpath', 'japanese-dictionary', 'trip-companion'])(
    '%s has its own title, description, canonical, og:url and og:image',
    (slug) => {
      const html = page(slug)
      const url = `https://www.budhilthijm.com/projects/${slug}`
      expect(html).toMatch(/<title>[^<]+ · Budhil Thijm<\/title>/)
      expect(html).toContain(`rel="canonical" href="${url}"`)
      expect(html).toContain(`property="og:url" content="${url}"`)
      expect(html).toMatch(
        new RegExp(`property="og:image"\\s+content="${url}/og.png"`),
      )
      expect(html).toMatch(/name="description"\s+content="[^"]{20,}/)
      expect(html).toContain('<div id="root">')
      expect(html).toContain('type="module"')
    },
  )
})

describe('built project page chunks (R15.3, N1.8)', () => {
  const projectsDir = join(root, 'src/content/projects')
  const slugs = readdirSync(projectsDir).filter((f) => !f.startsWith('.'))
  const assets = () =>
    readdirSync(built('assets'))
      .filter((f) => f.endsWith('.js'))
      .map((f) => ({
        file: f,
        code: readFileSync(built(`assets/${f}`), 'utf8'),
      }))
  // A distinctive line of the page body, plain enough to survive bundling.
  const marker = (slug: string) =>
    readFileSync(join(projectsDir, slug, 'page.md'), 'utf8')
      .split('\n')[0]
      .slice(0, 40)
  const entry = () => {
    const src = /<script[^>]*src="\/assets\/([^"]+\.js)"/.exec(
      readFileSync(built('index.html'), 'utf8'),
    )?.[1]
    return src ?? ''
  }

  it.each(slugs)('%s body is in a chunk of its own, not the entry', (slug) => {
    const holders = assets().filter((a) => a.code.includes(marker(slug)))
    expect(holders.map((h) => h.file)).toHaveLength(1)
    expect(holders[0].file).not.toBe(entry())
  })
})

describe('built robots.txt', () => {
  const groups = () =>
    readFileSync(built('robots.txt'), 'utf8')
      .split(/\r?\n\r?\n/)
      .map((block) => block.split(/\r?\n/).map((l) => l.trim()))

  const disallowsAll = (agent: string) =>
    groups().some(
      (g) =>
        g.some(
          (l) => l.toLowerCase() === `user-agent: ${agent.toLowerCase()}`,
        ) && g.includes('Disallow: /'),
    )

  it('blocks each known AI crawler', () => {
    for (const bot of [
      'GPTBot',
      'ChatGPT-User',
      'OAI-SearchBot',
      'ClaudeBot',
      'Claude-Web',
      'anthropic-ai',
      'CCBot',
      'Google-Extended',
      'Applebot-Extended',
      'PerplexityBot',
      'Bytespider',
      'meta-externalagent',
    ]) {
      expect(disallowsAll(bot), bot).toBe(true)
    }
  })

  it('does not block Googlebot or Bingbot', () => {
    expect(disallowsAll('Googlebot')).toBe(false)
    expect(disallowsAll('Bingbot')).toBe(false)
    expect(
      groups().some(
        (g) => g.includes('User-agent: *') && g.includes('Allow: /'),
      ),
    ).toBe(true)
    expect(disallowsAll('*')).toBe(false)
  })

  it('ships at the root next to index.html', () => {
    expect(existsSync(built('robots.txt'))).toBe(true)
  })
})
