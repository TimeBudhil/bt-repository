import { describe, expect, it } from 'vitest'
import { navDotPlacement } from './nav-dot'

describe('navDotPlacement', () => {
  it('centres a 4px dot under the link, 5px above its bottom edge', () => {
    expect(
      navDotPlacement({ left: 100, top: 8, width: 60, height: 32 }),
    ).toEqual({ x: 128, y: 35, size: 4 })
  })

  it('moves with the link when the active section changes', () => {
    const projects = navDotPlacement({
      left: 40,
      top: 8,
      width: 80,
      height: 32,
    })
    const thoughts = navDotPlacement({
      left: 130,
      top: 8,
      width: 80,
      height: 32,
    })
    expect(thoughts.x - projects.x).toBe(90)
    expect(thoughts.y).toBe(projects.y)
  })
})
