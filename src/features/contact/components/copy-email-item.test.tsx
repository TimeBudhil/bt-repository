// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ContactItems } from './contact-section'

;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

const contact = { email: 'jane@example.com' }

let container: HTMLDivElement
let writeText: ReturnType<typeof vi.fn>

const render = (write: () => Promise<void>) => {
  writeText = vi.fn(write)
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  container = document.createElement('div')
  document.body.append(container)
  act(() => createRoot(container).render(<ContactItems contact={contact} />))
}
const button = () => container.querySelector('button')!
const iconName = () =>
  [...button().querySelectorAll('svg[data-icon]')].map((s) =>
    s.getAttribute('data-icon'),
  )
const click = async () => {
  await act(async () => {
    button().click()
  })
}
const liveText = () => container.querySelector('[aria-live]')!.textContent

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  container.remove()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('copy email button (rendered)', () => {
  it('copies, swaps the copy icon for a checkmark, keeps the handle, announces Copied', async () => {
    render(() => Promise.resolve())
    expect(iconName()).toEqual(['copy'])
    expect(liveText()).toBe('')
    const before = button().querySelector('.select-text')!.textContent
    await click()
    expect(writeText).toHaveBeenCalledWith('jane@example.com')
    expect(iconName()).toEqual(['check'])
    expect(button().querySelector('.select-text')!.textContent).toBe(before)
    expect(button().textContent).toContain('jane@example.com')
    expect(liveText()).toBe('Copied')
    expect(container.querySelector('[aria-live]')!.className).toContain(
      'sr-only',
    )
  })

  it('draws the checkmark in currentColor at the copy icon size', async () => {
    render(() => Promise.resolve())
    const copySize = button()
      .querySelector('svg[data-icon=copy]')!
      .getAttribute('class')
    await click()
    const check = button().querySelector('svg[data-icon=check]')!
    expect(check.getAttribute('stroke')).toBe('currentColor')
    expect(check.getAttribute('class')).toBe(copySize)
  })

  it('returns to the copy icon after 2s', async () => {
    render(() => Promise.resolve())
    await click()
    act(() => vi.advanceTimersByTime(1999))
    expect(iconName()).toEqual(['check'])
    act(() => vi.advanceTimersByTime(1))
    expect(iconName()).toEqual(['copy'])
    expect(liveText()).toBe('')
  })

  it('shows no checkmark when the write is rejected', async () => {
    render(() => Promise.reject(new Error('blocked')))
    await click()
    expect(iconName()).toEqual(['copy'])
    expect(liveText()).toBe('')
  })
})
