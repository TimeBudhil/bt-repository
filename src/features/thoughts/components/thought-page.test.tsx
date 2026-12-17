// N4.1, N4.4, D39, D47: seam is the thought page's effects on the document.
// No DOM library is installed, so effects run inline during a server render
// against a minimal stand-in document.
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getThoughts } from '@/features/thoughts/lib/load-thought-bodies'
import ThoughtPage from './thought-page'

const cleanups: Array<() => void> = []

vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useEffect: (effect: () => void | (() => void)) => {
    const cleanup = effect()
    if (cleanup) cleanups.push(cleanup)
  },
}))

type Tag = { name: string; content: string; remove: () => void }
let tags: Tag[]
let doc: { title: string }

beforeEach(() => {
  tags = []
  doc = { title: 'Base Name' }
  vi.stubGlobal('document', {
    get title() {
      return doc.title
    },
    set title(v: string) {
      doc.title = v
    },
    createElement: () => {
      const tag: Tag = {
        name: '',
        content: '',
        remove: () => {
          tags = tags.filter((t) => t !== tag)
        },
      }
      return tag
    },
    head: { appendChild: (t: Tag) => tags.push(t) },
  })
})

afterEach(() => {
  cleanups.length = 0
  vi.unstubAllGlobals()
})

const open = (slug: string) =>
  renderToStaticMarkup(
    <MemoryRouter initialEntries={[`/thoughts/${slug}`]}>
      <Routes>
        <Route
          path="thoughts/:slug"
          element={<ThoughtPage profileTitle="Base Name" />}
        />
      </Routes>
    </MemoryRouter>,
  )

const leave = () => cleanups.splice(0).forEach((c) => c())

describe('Thought page tab title and robots tag', () => {
  const thought = getThoughts().list[0]

  it('sets the tab title to the thought title and the profile name', () => {
    open(thought.slug)
    expect(doc.title).toBe(`${thought.title} · Base Name`)
  })

  it('adds a robots noindex meta tag to the head', () => {
    open(thought.slug)
    expect(tags).toHaveLength(1)
    expect(tags[0].name).toBe('robots')
    expect(tags[0].content).toBe('noindex')
  })

  it('restores the profile title and removes the tag on leaving', () => {
    open(thought.slug)
    leave()
    expect(doc.title).toBe('Base Name')
    expect(tags).toHaveLength(0)
  })

  it('leaves the title and head alone for an unknown slug', () => {
    open('no-such-thought')
    expect(doc.title).toBe('Base Name')
    expect(tags).toHaveLength(0)
  })
})
