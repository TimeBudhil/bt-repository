// R16: seam is projectPreview, the lookup of the image a project names.
import { describe, expect, it } from 'vitest'
import { placePreview, projectPreview } from './project-preview'

const images = {
  '/src/content/projects/a/images/x.jpg': {
    src: '/x.jpg',
    width: 4,
    height: 3,
  },
  '/src/content/projects/b/images/x.jpg': {
    src: '/bx.jpg',
    width: 1,
    height: 1,
  },
}

describe('projectPreview', () => {
  it('finds the named image in the project folder', () => {
    expect(projectPreview({ slug: 'b', preview: 'x.jpg' }, images)?.src).toBe(
      '/bx.jpg',
    )
  })
  it('is undefined without a preview or when the image is missing', () => {
    expect(projectPreview({ slug: 'a' }, images)).toBeUndefined()
    expect(
      projectPreview({ slug: 'a', preview: 'nope.jpg' }, images),
    ).toBeUndefined()
  })
})

// R16.1: seam is placePreview, the pure position maths.
describe('placePreview', () => {
  const size = { width: 200, height: 100 }
  const viewport = { width: 1000, height: 800 }
  const base = { size, viewport, offset: 20, margin: 8 }

  it('sits down and to the right of the pointer, offset from it', () => {
    expect(placePreview({ ...base, anchor: { x: 100, y: 100 } })).toEqual({
      x: 120,
      y: 120,
    })
  })
  it('flips to the left of the pointer near the right edge', () => {
    expect(placePreview({ ...base, anchor: { x: 900, y: 100 } })).toEqual({
      x: 680,
      y: 120,
    })
  })
  it('flips above the pointer near the bottom edge', () => {
    expect(placePreview({ ...base, anchor: { x: 100, y: 750 } })).toEqual({
      x: 120,
      y: 630,
    })
  })
  it('stays fully inside the viewport when neither side fits', () => {
    const tiny = { ...base, viewport: { width: 250, height: 120 } }
    expect(placePreview({ ...tiny, anchor: { x: 125, y: 60 } })).toEqual({
      x: 8,
      y: 8,
    })
  })
})
