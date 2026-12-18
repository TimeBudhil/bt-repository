// N1.6, N1.7: seam is a project page's first render after its chunk is preloaded.
import { Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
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

  it('keeps each image sized and lazy', async () => {
    await fixtureProjectPage.preload('valid-md')
    expect(render()).toMatch(/<img[^>]*loading="lazy"[^>]*/)
    expect(render()).toMatch(/<img[^>]*width="\d+"/)
    expect(render()).toMatch(/<img[^>]*height="\d+"/)
  })
})
