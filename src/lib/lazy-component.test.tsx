// N1.6: seam is the first render of a lazily loaded component. Once its chunk
// is preloaded it renders in place, with no Suspense fallback committed; React
// holds a page back 300ms after any fallback it has shown.
import { Suspense } from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { lazyComponent } from './lazy-component'

function make() {
  return lazyComponent(async () => ({
    default: ({ name }: { name: string }) => <h1>Hello {name}</h1>,
  }))
}

const html = (Page: ReturnType<typeof make>) =>
  renderToString(
    <Suspense fallback="FALLBACK">
      <Page name="Ada" />
    </Suspense>,
  )

describe('lazyComponent', () => {
  it('shows the fallback while its chunk has not loaded', () => {
    expect(html(make())).toContain('FALLBACK')
  })

  it('renders in place, with props, once preloaded', async () => {
    const Page = make()
    await Page.preload()
    const out = html(Page)
    expect(out).toContain('Hello <!-- -->Ada')
    expect(out).not.toContain('FALLBACK')
  })

  it('loads the chunk once however often it is preloaded', async () => {
    let loads = 0
    const Page = lazyComponent(async () => {
      loads += 1
      return { default: () => <p>x</p> }
    })
    await Promise.all([Page.preload(), Page.preload()])
    expect(loads).toBe(1)
  })
})
