import { describe, expect, it } from 'vitest'

// Deliberately failing: proves the `check` job blocks a PR (task 01, R9.2).
// Never merge this branch.
describe('ci canary', () => {
  it('fails on purpose', () => {
    expect(1 + 1).toBe(3)
  })
})
