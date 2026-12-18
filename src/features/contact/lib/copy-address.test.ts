import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createCopier } from './copy-address'

const setup = (writeText: (text: string) => Promise<void>) => {
  const states: boolean[] = []
  const select = vi.fn()
  const copy = createCopier({
    address: 'jane@example.com',
    writeText,
    select,
    onCopied: (copied) => states.push(copied),
  })
  return { copy, states, select }
}

describe('createCopier', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('writes the address to the clipboard and shows Copied', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    const { copy, states, select } = setup(writeText)
    await copy()
    expect(writeText).toHaveBeenCalledWith('jane@example.com')
    expect(states).toEqual([true])
    expect(select).not.toHaveBeenCalled()
  })

  it('returns to the handle after 2s', async () => {
    const { copy, states } = setup(vi.fn().mockResolvedValue(undefined))
    await copy()
    vi.advanceTimersByTime(1999)
    expect(states).toEqual([true])
    vi.advanceTimersByTime(1)
    expect(states).toEqual([true, false])
  })

  it('selects the address when the clipboard rejects, without Copied', async () => {
    const { copy, states, select } = setup(
      vi.fn().mockRejectedValue(new Error('blocked')),
    )
    await copy()
    expect(select).toHaveBeenCalledOnce()
    expect(states).toEqual([])
  })

  it('selects the address when there is no clipboard', async () => {
    const { copy, select } = setup(undefined as never)
    await copy()
    expect(select).toHaveBeenCalledOnce()
  })
})
