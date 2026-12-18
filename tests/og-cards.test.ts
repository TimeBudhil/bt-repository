// R18.2, D64, D74, N4.1: seam is the OG card writer, run on temp folders.
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import sharp from 'sharp'
import { afterAll, describe, expect, it } from 'vitest'
import { root } from '../scripts/import-from-src.ts'
import { renderOgCard, writeOgCards } from '../scripts/og-cards.ts'
import { pngSize } from './helpers/build.ts'

const tmp = mkdtempSync(join(tmpdir(), 'og-cards-'))
afterAll(() => rmSync(tmp, { recursive: true, force: true }))

const tokensCss = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8')
const profile = {
  name: 'Jane Doe',
  tagline: 'Makes things',
  currentFocus: 'A summary of the current focus that is a sentence or two.',
}

async function png(width: number, height: number) {
  return sharp({
    create: { width, height, channels: 3, background: '#336699' },
  })
    .png()
    .toBuffer()
}

// A projects folder with `with-card` (og.png of `size`) and `plain` (none).
async function setup(name: string, size?: [number, number]) {
  const base = join(tmp, name)
  const projectsDir = join(base, 'projects')
  const distDir = join(base, 'dist')
  mkdirSync(distDir, { recursive: true })
  mkdirSync(join(projectsDir, 'plain'), { recursive: true })
  mkdirSync(join(projectsDir, 'with-card/images'), { recursive: true })
  const card = size ? await png(...size) : undefined
  if (card) {
    const { writeFileSync } = await import('node:fs')
    writeFileSync(join(projectsDir, 'with-card/images/og.png'), card)
  }
  const projects = [
    { slug: 'plain', title: 'Plain project', summary: 'No card of its own.' },
    ...(card
      ? [{ slug: 'with-card', title: 'Has card', summary: 'Own card.' }]
      : []),
  ]
  const run = () =>
    writeOgCards({ distDir, projectsDir, projects, profile, tokensCss })
  return { distDir, run, card }
}

describe('project OG cards', () => {
  it('uses the project og.png when it is 1200x630', async () => {
    const { distDir, run, card } = await setup('right', [1200, 630])
    run()
    expect(readFileSync(join(distDir, 'projects/with-card/og.png'))).toEqual(
      card,
    )
  })

  it('fails the build naming the project when og.png is the wrong size', async () => {
    const { run } = await setup('wrong', [800, 600])
    expect(run).toThrow(/with-card.*800x600/s)
  })

  it('generates a 1200x630 PNG for a project without one', async () => {
    const { distDir, run } = await setup('none')
    run()
    const out = readFileSync(join(distDir, 'projects/plain/og.png'))
    expect(out.subarray(1, 4).toString()).toBe('PNG')
    expect(pngSize(out)).toEqual({ width: 1200, height: 630 })
  })
})

describe('main OG card', () => {
  it('is regenerated at 1200x630', async () => {
    const { distDir, run } = await setup('main')
    run()
    expect(pngSize(readFileSync(join(distDir, 'og-card.png')))).toEqual({
      width: 1200,
      height: 630,
    })
  })
})

describe('fonts', () => {
  const text = (family: string) =>
    renderOgCard(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><text x="10" y="300" font-size="120" font-family="${family}">Budhil</text></svg>`,
    )

  it('uses only the committed font: any family name draws the same glyphs', () => {
    expect(text('Newsreader').equals(text('Helvetica, Arial'))).toBe(true)
  })

  it('draws text, not a blank card', async () => {
    const blank = renderOgCard(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"></svg>`,
    )
    expect(text('Newsreader').equals(blank)).toBe(false)
  })
})
