// N4.1, N4.2, N4.3, R9.7: seam is the real build output.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, statSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { beforeAll, describe, expect, it } from 'vitest'

import { root } from '../scripts/import-from-src.ts'

let outDir = ''
const out = (rel: string) => join(outDir, rel)

beforeAll(() => {
  outDir = mkdtempSync(join(tmpdir(), 'bt-build-out-'))
  const run = spawnSync(
    'npx',
    ['vite', 'build', '--bypass-lock', '--outDir', outDir, '--emptyOutDir'],
    { cwd: root, encoding: 'utf8' },
  )
  expect(run.status, run.stderr + run.stdout).toBe(0)
}, 120000)

describe('built index.html head', () => {
  const head = () => readFileSync(out('index.html'), 'utf8')

  it('has a canonical link and og:url on the www address', () => {
    expect(head()).toMatch(
      /<link[^>]*rel="canonical"[^>]*href="https:\/\/www\.budhilthijm\.com\/"/,
    )
    expect(head()).toMatch(
      /<meta[^>]*property="og:url"[^>]*content="https:\/\/www\.budhilthijm\.com\/"/,
    )
  })

  it('fills og:title and og:description from the profile, with no placeholder left', () => {
    const html = head()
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
    expect(head()).toMatch(
      /property="og:image"\s+content="https:\/\/www\.budhilthijm\.com\/og-card\.png"/,
    )
    const png = readFileSync(out('og-card.png'))
    expect(png.subarray(1, 4).toString()).toBe('PNG')
    expect(png.readUInt32BE(16)).toBe(1200)
    expect(png.readUInt32BE(20)).toBe(630)
  })

  it('links the SVG favicon and the apple-touch icon, both present in the output', () => {
    expect(head()).toMatch(/rel="icon"[^>]*href="\/favicon\.svg"/)
    expect(head()).toMatch(
      /rel="apple-touch-icon"[^>]*href="\/apple-touch-icon\.png"/,
    )
    expect(statSync(out('favicon.svg')).size).toBeGreaterThan(0)
    const png = readFileSync(out('apple-touch-icon.png'))
    expect(png.readUInt32BE(16)).toBe(180)
    expect(png.readUInt32BE(20)).toBe(180)
  })

  it('does not carry a noindex robots tag on the main page', () => {
    expect(head()).not.toMatch(/name="robots"/)
  })
})

describe('built robots.txt', () => {
  const groups = () =>
    readFileSync(out('robots.txt'), 'utf8')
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
  })

  it('ships at the root next to index.html', () => {
    expect(existsSync(out('robots.txt'))).toBe(true)
  })
})
