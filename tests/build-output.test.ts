// N4.1, N4.2, N4.3: seam is the real build output.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

import { beforeAll, describe, expect, it } from 'vitest'

import { importFromSrc, root } from '../scripts/import-from-src.ts'
import { buildTo, pngSize } from './helpers/build.ts'

let buildDir = ''
const built = (rel: string) => join(buildDir, rel)

beforeAll(() => {
  buildDir = buildTo('bt-build-out-')
}, 120000)

describe('built OG cards', () => {
  const slugs = readdirSync(join(root, 'src/content/projects'))

  it('writes a 1200x630 og.png for every project', () => {
    expect(slugs.length).toBeGreaterThan(0)
    for (const slug of slugs) {
      const png = readFileSync(built(`projects/${slug}/og.png`))
      expect(pngSize(png)).toEqual({ width: 1200, height: 630 })
    }
  })
})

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

  it('sets og:description to the professional summary (N4.1)', async () => {
    const { profile } = await importFromSrc<{
      profile: { currentFocus: string }
    }>('src/content/profile.ts')
    expect(indexHtml()).toContain(
      `property="og:description" content="${profile.currentFocus}"`,
    )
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
  // Only `page.md` projects: the markers below are read from their Markdown.
  const slugs = readdirSync(projectsDir).filter((f) =>
    existsSync(join(projectsDir, f, 'page.md')),
  )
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

describe('built project page preloads (N1.6, N1.8)', () => {
  const projectsDir = join(root, 'src/content/projects')
  // Only `page.md` projects: the markers below are read from their Markdown.
  const slugs = readdirSync(projectsDir).filter((f) =>
    existsSync(join(projectsDir, f, 'page.md')),
  )
  const html = (slug: string) =>
    readFileSync(built(`projects/${slug}/index.html`), 'utf8')
  const preloads = (slug: string) =>
    [
      ...html(slug).matchAll(
        /<link[^>]*rel="modulepreload"[^>]*href="([^"]+)"/g,
      ),
    ].map((m) => m[1])
  const holds = (file: string, text: string) =>
    readFileSync(built(file.replace(/^\//, '')), 'utf8').includes(text)

  // Without these a cold open walks entry, route, loader, then page body one
  // round trip at a time before the heading can render.
  it.each(slugs)(
    '%s preloads its route, loader, renderer and page body chunks',
    (slug) => {
      const links = preloads(slug)
      const marker = readFileSync(join(projectsDir, slug, 'page.md'), 'utf8')
        .split('\n')[0]
        .slice(0, 40)
      expect(links.some((l) => /\/project-route-/.test(l))).toBe(true)
      expect(links.some((l) => /\/load-project-pages-/.test(l))).toBe(true)
      expect(links.some((l) => /\/(prose|markdown-components)-/.test(l))).toBe(
        true,
      )
      expect(links.filter((l) => holds(l, marker))).toHaveLength(1)
    },
  )

  it.each(slugs)('%s does not preload images or other projects', (slug) => {
    const links = preloads(slug)
    expect(links.some((l) => /\.(jpe?g|png|webp)$/.test(l))).toBe(false)
    const others = slugs.filter((s) => s !== slug)
    for (const other of others) {
      const marker = readFileSync(join(projectsDir, other, 'page.md'), 'utf8')
        .split('\n')[0]
        .slice(0, 40)
      expect(links.some((l) => holds(l, marker))).toBe(false)
    }
  })

  it('leaves the manifest out of the deployed files', () => {
    expect(existsSync(built('.vite'))).toBe(false)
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

describe('built project image variants (N1.7, N1.8, D73)', () => {
  const slug = 'japanese-dictionary'
  const sources = readdirSync(
    join(root, 'src/content/projects', slug, 'images'),
  )
  const assets = () => readdirSync(built('assets'))
  const loaderCode = () =>
    assets()
      .filter((f) => f.endsWith('.js'))
      .map((f) => readFileSync(built(`assets/${f}`), 'utf8'))
      .join('\n')

  it.each(sources)(
    '%s has 640w and 1080w WebP variants, each under 300 KB',
    (name) => {
      const stem = name.replace(/\.[^.]+$/, '')
      for (const w of [640, 1080]) {
        const hit = assets().filter((f) =>
          new RegExp(`^${stem}-[\\w-]+-${w}\\.webp$`).test(f),
        )
        expect(hit, `${stem} at ${w}w`).toHaveLength(1)
        const file = built(`assets/${hit[0]}`)
        expect(statSync(file).size).toBeLessThan(300 * 1024)
        expect(readFileSync(file).subarray(8, 12).toString()).toBe('WEBP')
      }
    },
  )

  it('the 640w variant is much lighter than the 1600px source', () => {
    const small = assets().find((f) => /^home-[\w-]+-640\.webp$/.test(f)) ?? ''
    const source = statSync(
      join(root, 'src/content/projects', slug, 'images/home.jpg'),
    ).size
    expect(statSync(built(`assets/${small}`)).size).toBeLessThan(source / 2)
  })

  it('the page code carries a srcset naming the variants by width', () => {
    const code = loaderCode()
    expect(code).toMatch(/-640\.webp 640w/)
    expect(code).toMatch(/-1080\.webp 1080w/)
    expect(code).toContain(
      'min(calc(56rem - 2 * 1.5rem), calc(100vw - 2 * 1.5rem))',
    )
  })
})
