// @vitest-environment jsdom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { ContactMeButton } from './contact-me-button'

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
const modes = () =>
  [...container.querySelectorAll<HTMLElement>('[data-glass]')].map(
    (el) => el.dataset.glass,
  )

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

describe('Contact me button follows the theme (R12.2, R12.3, D67)', () => {
  it('the Contact me button is liquid in light, frosted in dark, with no arrow', async () => {
    act(() => root.render(<ContactMeButton />))
    expect(modes()).toEqual(['liquid'])
    await setTheme('dark')
    expect(modes()).toEqual(['frosted'])
    expect(container.querySelector('svg')).toBeNull()
    expect(container.textContent).toBe('Contact me')
  })
})
