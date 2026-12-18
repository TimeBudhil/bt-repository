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
const menuButton = () =>
  container.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!

beforeEach(() => {
  class NoopObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('IntersectionObserver', NoopObserver)
  vi.stubGlobal('ResizeObserver', NoopObserver)
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
    this.dispatchEvent(new Event('close'))
  }
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(<SiteHeader items={items} monogram="JD" />))
})
afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

describe('menu icon (R5.5, N2.8)', () => {
  it('is an SVG button with an accessible name and no text label', () => {
    expect(menuButton().getAttribute('aria-label')).toBeTruthy()
    expect(menuButton().querySelector('svg')).not.toBeNull()
    expect(menuButton().textContent).toBe('')
  })

  it('shows the hamburger, turns into an X while the sheet is open, and back', () => {
    const icon = () => menuButton().querySelector('svg')!.dataset.icon
    expect(icon()).toBe('menu')
    act(() => menuButton().click())
    expect(icon()).toBe('close')
    act(() => container.querySelector('dialog')!.close())
    expect(icon()).toBe('menu')
  })

  it('shows from below 640px only, and the links from 640px up', () => {
    expect(menuButton().className).toContain('sm:hidden')
    expect(container.querySelector('header nav')!.className).toMatch(
      /\bhidden\b[^"]*\bsm:flex\b/,
    )
  })
})
