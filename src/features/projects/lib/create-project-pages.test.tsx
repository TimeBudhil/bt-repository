// N1.6, N1.7: seam is a project page's first render after its chunk is preloaded.
import { Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { createProjectPages } from './create-project-pages'
import {
  fixtureProjectPage,
  fixtureProjects,
} from '@/test-support/project-fixtures'

const project = fixtureProjects.find((p) => p.slug === 'valid-md')!

const render = () =>
  renderToString(
    <MemoryRouter>
      <Suspense fallback="FALLBACK">
        {fixtureProjectPage('valid-md', project)}
      </Suspense>
    </MemoryRouter>,
  )

describe('project page', () => {
  it('renders the heading and text on its first render once preloaded, without a Suspense fallback', async () => {
    await fixtureProjectPage.preload('valid-md')
    const html = render()
    expect(html).not.toContain('FALLBACK')
    expect(html).toContain(`<h1`)
    expect(html).toContain('A paragraph of the fixture project.')
  })

  it('keeps each image sized, with the first eager and the rest lazy', async () => {
    const page = createProjectPages({
      md: {
        '/c/p/page.md': async () =>
          '![One](images/a.jpg)\n\n![Two](images/b.jpg)\n\n![Three](images/c.jpg)',
      },
      tsx: {},
      images: Object.fromEntries(
        ['a', 'b', 'c'].map((n) => [
          `/c/p/images/${n}.jpg`,
          {
            src: `/${n}.jpg`,
            width: 1600,
            height: 900,
            srcSet: `/${n}-640.webp 640w, /${n}.webp 1600w`,
            sizes: '90vw',
          },
        ]),
      ),
    })
    await page.preload('p')
    const html = renderToString(
      <MemoryRouter>
        <Suspense fallback="FALLBACK">{page('p', project)}</Suspense>
      </MemoryRouter>,
    )
    const tags = html.match(/<img[^>]*>/g) ?? []
    expect(tags).toHaveLength(3)
    expect(tags[0]).toContain('loading="eager"')
    expect(tags[0]).toMatch(/fetchpriority="high"/i)
    for (const tag of tags.slice(1)) {
      expect(tag).toContain('loading="lazy"')
      expect(tag).not.toMatch(/fetchpriority/i)
    }
    for (const tag of tags) {
      expect(tag).toContain('width="1600"')
      expect(tag).toContain('height="900"')
      expect(tag).toContain('decoding="async"')
      expect(tag).toMatch(
        /srcSet="\/[abc]-640\.webp 640w, \/[abc]\.webp 1600w"/,
      )
      expect(tag).toContain('sizes="90vw"')
    }
  })

  it('lays adjacent images out as a row and caps widths from the title', async () => {
    const page = createProjectPages({
      md: {
        '/c/p/page.md': async () =>
          '![One](images/a.jpg "w=15rem gap=2rem")\n![Two](images/a.jpg "w=15rem")\n\n![Solo](images/a.jpg)',
      },
      tsx: {},
      images: { '/c/p/images/a.jpg': { src: '/a.jpg', width: 10, height: 20 } },
    })
    await page.preload('p')
    const html = renderToString(
      <MemoryRouter>
        <Suspense fallback="FALLBACK">{page('p', project)}</Suspense>
      </MemoryRouter>,
    )
    expect(html).toMatch(/<div class="flex flex-wrap[^"]*" style="gap:2rem">/)
    expect(html).toContain('width:15rem')
    expect(html.match(/<div class="flex flex-wrap/g)).toHaveLength(1)
  })
})
