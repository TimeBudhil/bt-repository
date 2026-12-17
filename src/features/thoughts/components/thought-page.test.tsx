// N4.1, N4.4, D39, D47: seam is the thought page's effects on the document.
// No DOM library is installed, so effects run inline during a server render
// against a minimal stand-in document.
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ThoughtPage from './thought-page'

// Thought pages render fixture thoughts (tests/fixtures/thoughts), not the real content.
vi.mock('@/features/thoughts/lib/load-thought-bodies', async () => {
  const { parseThoughts } =
    await import('@/features/thoughts/lib/parse-thoughts')
  const store = parseThoughts(
    import.meta.glob<string>('../../../../tests/fixtures/thoughts/*', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  )
  return { getThoughts: () => store }
})

// A deps-aware stand-in for useEffect: one slot per call site (call order in a
// render). An effect re-runs, after its old cleanup, only when its deps changed;
// leaving the page runs every cleanup and clears the slots, like an unmount.
type Slot = { deps?: unknown[]; cleanup?: void | (() => void) }
let slots: Slot[] = []
let callIndex = 0

vi.mock('react', async (importOriginal) => ({
  ...(await importOriginal<typeof import('react')>()),
  useEffect: (effect: () => void | (() => void), deps?: unknown[]) => {
    const slot = (slots[callIndex] ??= {})
    callIndex += 1
    const unchanged =
      slot.deps && deps && deps.every((d, i) => Object.is(d, slot.deps?.[i]))
    if (unchanged) return
    if (typeof slot.cleanup === 'function') slot.cleanup()
    slot.deps = deps
    slot.cleanup = effect()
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
  slots = []
  vi.unstubAllGlobals()
})

const open = (slug: string) => {
  callIndex = 0
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={[`/thoughts/${slug}`]}>
      <Routes>
        <Route
          path="thoughts/:slug"
          element={<ThoughtPage profileTitle="Base Name" />}
        />
      </Routes>
    </MemoryRouter>,
  )
}

const leave = () => {
  slots.forEach((s) => typeof s.cleanup === 'function' && s.cleanup())
  slots = []
}

describe('Thought page tab title and robots tag', () => {
  const thought = { slug: 'first-note', title: 'A first note' }
  const other = { slug: 'reading-list', title: 'A short reading list' }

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

  it('updates the title when switching to another thought', () => {
    open(thought.slug)
    open(other.slug)
    expect(doc.title).toBe(`${other.title} · Base Name`)
    expect(tags).toHaveLength(1)
  })

  it('leaves the title and head alone for an unknown slug', () => {
    open('no-such-thought')
    expect(doc.title).toBe('Base Name')
    expect(tags).toHaveLength(0)
  })
})
