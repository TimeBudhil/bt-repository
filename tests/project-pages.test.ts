// R18.1, D63: seam is the post-build writer, run on a fixture dist folder.
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { describe, expect, it } from 'vitest'

import {
  projectOgImageUrl,
  writeProjectPages,
} from '../scripts/project-pages.ts'

const indexHtml = `<!doctype html><html><head>
<title>Jane Doe</title>
<meta name="description" content="Jane Doe: tagline" />
<link rel="canonical" href="https://www.budhilthijm.com/" />
<meta property="og:type" content="website" />
<meta property="og:url" content="https://www.budhilthijm.com/" />
<meta property="og:title" content="Jane Doe" />
<meta property="og:description" content="Jane Doe: tagline" />
<meta
  property="og:image"
  content="https://www.budhilthijm.com/og-card.png"
/>
</head><body><div id="root"></div></body></html>`

const projects = [
  { slug: 'alpha', title: 'Alpha "One"', summary: 'Does <alpha> & more.' },
  { slug: 'beta', title: 'Beta', summary: 'Does beta.' },
]

function run() {
  const dist = mkdtempSync(join(tmpdir(), 'bt-pages-'))
  writeFileSync(join(dist, 'index.html'), indexHtml)
  writeProjectPages({ distDir: dist, projects, profileName: 'Jane Doe' })
  return (slug: string) =>
    readFileSync(join(dist, 'projects', slug, 'index.html'), 'utf8')
}

describe('project og image url', () => {
  it('is the absolute og.png path under the project', () => {
    expect(projectOgImageUrl('alpha')).toBe(
      'https://www.budhilthijm.com/projects/alpha/og.png',
    )
  })
})

describe('writeProjectPages', () => {
  it('writes each project its own title, description, canonical, og:url and og:image', () => {
    const page = run()('beta')
    const url = 'https://www.budhilthijm.com/projects/beta'
    expect(page).toContain('<title>Beta · Jane Doe</title>')
    expect(page).toContain('name="description" content="Does beta."')
    expect(page).toContain(`rel="canonical" href="${url}"`)
    expect(page).toContain(`property="og:url" content="${url}"`)
    expect(page).toContain('property="og:title" content="Beta · Jane Doe"')
    expect(page).toContain('property="og:description" content="Does beta."')
    expect(page).toContain(`content="${url}/og.png"`)
    expect(page).not.toContain('og-card.png')
  })

  it('escapes HTML in titles and summaries', () => {
    const page = run()('alpha')
    expect(page).toContain('Alpha &quot;One&quot; · Jane Doe')
    expect(page).toContain('Does &lt;alpha&gt; &amp; more.')
  })

  it('keeps the rest of the app shell untouched', () => {
    expect(run()('alpha')).toContain('<div id="root"></div>')
  })

  it('fails naming the tag when the shell lacks one', () => {
    const dist = mkdtempSync(join(tmpdir(), 'bt-pages-'))
    writeFileSync(join(dist, 'index.html'), '<html><head></head></html>')
    mkdirSync(join(dist, 'projects'))
    expect(() =>
      writeProjectPages({ distDir: dist, projects, profileName: 'x' }),
    ).toThrow(/<title>/)
  })
})
