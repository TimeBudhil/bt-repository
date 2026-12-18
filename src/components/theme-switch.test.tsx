// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ThemeSwitch } from './theme-switch'

;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

let container: HTMLDivElement
let store: Map<string, string>
beforeEach(() => {
  document.documentElement.removeAttribute('data-theme')
  store = new Map()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => store.set(key, value),
  })
  container = document.createElement('div')
  document.body.append(container)
  act(() => createRoot(container).render(<ThemeSwitch />))
})
afterEach(() => {
  container.remove()
  vi.unstubAllGlobals()
})

const button = () => container.querySelector('button')!

describe('ThemeSwitch', () => {
  it('has an accessible name and starts unpressed in light', () => {
    expect(button().getAttribute('aria-label')).toBeTruthy()
    expect(button().getAttribute('aria-pressed')).toBe('false')
  })

  it('draws its icon as an inline SVG', () => {
    expect(button().querySelector('svg')).not.toBeNull()
  })

  it('flips data-theme and aria-pressed on click, and remembers it', () => {
    act(() => button().click())
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(button().getAttribute('aria-pressed')).toBe('true')
    expect(store.get('theme')).toBe('dark')
    act(() => button().click())
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(button().getAttribute('aria-pressed')).toBe('false')
  })

  it('is a native button, so Enter and Space click it', () => {
    expect(button().tagName).toBe('BUTTON')
    expect(button().getAttribute('type')).toBe('button')
  })

  it('still flips when storage is blocked', () => {
    vi.stubGlobal('localStorage', {
      setItem: () => {
        throw new DOMException('blocked', 'SecurityError')
      },
    })
    act(() => button().click())
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
