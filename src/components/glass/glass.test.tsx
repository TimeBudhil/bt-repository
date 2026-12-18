// @vitest-environment jsdom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { Glass } from './glass'

;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

let container: HTMLDivElement
let root: Root
const setTheme = (theme: 'light' | 'dark') =>
  act(async () => {
    document.documentElement.dataset.theme = theme
    await Promise.resolve()
  })
const mount = (node: React.ReactNode) => act(() => root.render(node))
const glass = () => container.querySelector<HTMLElement>('[data-glass]')!

beforeEach(() => {
  document.documentElement.dataset.theme = 'light'
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
})
afterEach(() => {
  act(() => root.unmount())
  container.remove()
  document.documentElement.removeAttribute('data-theme')
})

describe('Glass follows the theme (R12.2, D67, D69)', () => {
  it('is liquid glass in the light theme: a capsule over the glass blur, no rule border', () => {
    mount(<Glass>x</Glass>)
    expect(glass().dataset.glass).toBe('liquid')
    expect(glass().style.background).toContain('var(--glass-light)')
    expect(glass().style.backdropFilter).toContain('brightness')
    expect(glass().style.border).toBe('')
  })

  it('is frosted in the dark theme: --bg-top at 85% over a 28px blur, saturate 1.2, 1px rule border', async () => {
    await setTheme('dark')
    mount(<Glass>x</Glass>)
    const el = glass()
    expect(el.dataset.glass).toBe('frosted')
    expect(el.style.background).toContain('var(--bg-top)')
    expect(el.style.background).toContain('85%')
    expect(el.style.backdropFilter).toBe('blur(28px) saturate(1.2)')
    expect(el.style.border).toContain('var(--rule)')
    expect(container.querySelector('filter')).toBeNull()
    expect(el.style.clipPath).toBe('')
  })

  it('switches live between liquid and frosted when the theme changes', async () => {
    mount(<Glass>x</Glass>)
    expect(glass().dataset.glass).toBe('liquid')
    await setTheme('dark')
    expect(glass().dataset.glass).toBe('frosted')
    await setTheme('light')
    expect(glass().dataset.glass).toBe('liquid')
  })

  it('keeps a sheet radius when asked, a capsule otherwise (both themes)', async () => {
    await setTheme('dark')
    mount(<Glass radius={28}>x</Glass>)
    expect(glass().style.borderRadius).toBe('28px')
    mount(<Glass>x</Glass>)
    expect(glass().style.borderRadius).toBe('9999px')
    expect(glass().querySelector('div')).not.toBeNull()
  })

  it('an explicit mode wins over the theme', async () => {
    await setTheme('dark')
    mount(<Glass mode="liquid">x</Glass>)
    expect(glass().dataset.glass).toBe('liquid')
  })
})
