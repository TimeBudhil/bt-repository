// R16: seam is projectPreview, the lookup of the image a project names.
import { describe, expect, it } from 'vitest'
import { projectPreview } from './project-preview'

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
