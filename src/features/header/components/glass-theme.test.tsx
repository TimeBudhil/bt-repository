// @vitest-environment jsdom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SiteHeader } from './site-header'

;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

const items = [{ id: 'about', href: '/#about', label: 'About' }]
let container: HTMLDivElement
let root: Root
const setTheme = (theme: 'light' | 'dark') =>
  act(async () => {
    document.documentElement.dataset.theme = theme
    await Promise.resolve()
  })
const modes = () =>
  [...container.querySelectorAll<HTMLElement>('[data-glass]')].map(
    (el) => el.dataset.glass,
  )

beforeEach(() => {
  class NoopObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('IntersectionObserver', NoopObserver)
  vi.stubGlobal('ResizeObserver', NoopObserver)
  document.documentElement.dataset.theme = 'light'
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
})
afterEach(() => {
  act(() => root.unmount())
  container.remove()
  document.documentElement.removeAttribute('data-theme')
  vi.unstubAllGlobals()
})

describe('pill and sheet follow the theme (R12.2, R5.5, D67)', () => {
  it('the header pill and sheet are liquid in light, frosted in dark, switching live', async () => {
    act(() => root.render(<SiteHeader items={items} monogram="JD" />))
    expect(modes()).toEqual(['liquid', 'liquid'])
    await setTheme('dark')
    expect(modes()).toEqual(['frosted', 'frosted'])
    await setTheme('light')
    expect(modes()).toEqual(['liquid', 'liquid'])
  })
})
