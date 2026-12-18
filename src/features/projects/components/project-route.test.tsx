// R15.6, D47, D58, D26: seam is the project route's effects on the document.
// No DOM library is installed, so effects run inline during a server render
// against a minimal stand-in document.
import { renderToReadableStream } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ProjectRoute from './project-route'

vi.mock('@/features/projects/lib/load-projects', async () => {
  const { fixtureProjects } = await import('@/test-support/project-fixtures')
  return { getProjects: () => fixtureProjects }
})

vi.mock('@/features/projects/lib/load-project-pages', async () => {
  const { fixtureProjectPage } = await import('@/test-support/project-fixtures')
  return { getProjectPage: fixtureProjectPage }
})

const cleanups: Array<() => void> = []
vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useEffect: (effect: () => void | (() => void)) => {
    const cleanup = effect()
    if (typeof cleanup === 'function') cleanups.push(cleanup)
  },
}))

const doc = { title: 'Base Name', focused: [] as string[], elements: 0 }

beforeEach(() => {
  doc.title = 'Base Name'
  doc.focused = []
  doc.elements = 0
  vi.stubGlobal('document', {
    get title() {
      return doc.title
    },
    set title(v: string) {
      doc.title = v
    },
    createElement: () => {
      doc.elements += 1
      return { remove: () => {} }
    },
    head: { appendChild: () => {} },
    getElementById: (id: string) => ({ focus: () => doc.focused.push(id) }),
  })
})

afterEach(() => {
  cleanups.length = 0
  vi.unstubAllGlobals()
})

async function open(slug: string) {
  const stream = await renderToReadableStream(
    <MemoryRouter initialEntries={[`/projects/${slug}`]}>
      <Routes>
        <Route
          path="projects/:slug"
          element={<ProjectRoute profileTitle="Base Name" />}
        />
      </Routes>
    </MemoryRouter>,
  )
  await stream.allReady
  await new Response(stream).text()
}

describe('project route tab and focus', () => {
  it.each(['valid-md', 'valid-tsx'])(
    'sets the tab title to the project title and the profile name (%s)',
    async (slug) => {
      await open(slug)
      expect(doc.title).toMatch(/^Valid (Md|Tsx) · Base Name$/)
    },
  )

  it('adds no robots meta tag or other head element', async () => {
    await open('valid-md')
    expect(doc.elements).toBe(0)
  })

  it('moves focus to the heading on open', async () => {
    await open('valid-tsx')
    expect(doc.focused).toContain('project-heading')
  })

  it('restores the profile title on leaving', async () => {
    await open('valid-md')
    cleanups.forEach((cleanup) => cleanup())
    expect(doc.title).toBe('Base Name')
  })

  it('leaves the title and focus alone for an unknown slug', async () => {
    await open('nope')
    expect(doc.title).toBe('Base Name')
    expect(doc.focused).toEqual([])
  })
})
