import { describe, expect, it } from 'vitest'
import { hashTargetId } from './hash-target'

describe('hashTargetId', () => {
  it('returns the id named by the hash', () => {
    expect(hashTargetId('#contact')).toBe('contact')
  })

  it('decodes percent-encoded ids', () => {
    expect(hashTargetId('#kind%20words')).toBe('kind words')
  })

  it('returns null for an empty or bare hash', () => {
    expect(hashTargetId('')).toBeNull()
    expect(hashTargetId('#')).toBeNull()
  })

  it('returns null for a malformed escape instead of throwing', () => {
    expect(hashTargetId('#%E0%A4%A')).toBeNull()
  })
})
