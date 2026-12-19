import { describe, expect, it } from 'vitest'
import { parseImageLayout } from './image-layout'

describe('parseImageLayout', () => {
  it('reads the width cap and the gap', () => {
    expect(parseImageLayout('w=15rem gap=2rem')).toEqual({
      layout: { width: '15rem', gap: '2rem' },
      problems: [],
    })
  })

  it('has no layout and no problems without a title', () => {
    expect(parseImageLayout(undefined)).toEqual({ layout: {}, problems: [] })
  })

  it('reports unknown options and bad lengths', () => {
    expect(parseImageLayout('w=big color=red').problems).toHaveLength(2)
  })
})
