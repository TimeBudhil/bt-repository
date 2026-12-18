// R15.5, N1.7, D73: seam is the image check the Vite plugin and the content
// check both run on a project folder.
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, it } from 'vitest'
import {
  IMAGE_LIMIT_BYTES,
  checkProjectFolder,
  checkProjectImages,
} from '../scripts/project-images.ts'
import { root } from '../scripts/import-from-src.ts'

const fixture = (name: string) => join(root, 'tests/fixtures/projects', name)
const tmp = mkdtempSync(join(tmpdir(), 'project-images-'))
afterAll(() => rmSync(tmp, { recursive: true, force: true }))

describe('project image check', () => {
  it('passes a folder whose images exist, have alt text and are light', () => {
    expect(checkProjectFolder(fixture('valid-md'))).toEqual([])
    expect(checkProjectFolder(fixture('valid-tsx'))).toEqual([])
  })

  it('passes with zero images', () => {
    expect(checkProjectImages(join(root, 'src/content/projects'))).toEqual([])
  })

  it('fails a Markdown image whose file is missing, naming the file', () => {
    const problems = checkProjectFolder(fixture('missing-image'))
    expect(problems).toHaveLength(1)
    expect(problems[0]).toContain('missing-image/page.md')
    expect(problems[0]).toContain('images/nope.png')
  })

  it('fails a Markdown image with no alt text, naming the file', () => {
    const problems = checkProjectFolder(fixture('missing-alt'))
    expect(problems).toHaveLength(1)
    expect(problems[0]).toContain('missing-alt/page.md')
    expect(problems[0]).toMatch(/alt/i)
  })

  it('fails a Figure with empty alt, naming the file', () => {
    const problems = checkProjectFolder(fixture('missing-alt-tsx'))
    expect(problems).toHaveLength(1)
    expect(problems[0]).toContain('missing-alt-tsx/page.tsx')
    expect(problems[0]).toMatch(/alt/i)
  })

  it('fails a missing preview image, naming project.ts', () => {
    const dir = join(tmp, 'preview')
    mkdirSync(dir)
    writeFileSync(
      join(dir, 'project.ts'),
      "export default { preview: 'p.png' }",
    )
    writeFileSync(join(dir, 'page.md'), 'text')
    const problems = checkProjectFolder(dir)
    expect(problems).toHaveLength(1)
    expect(problems[0]).toContain('preview/project.ts')
    expect(problems[0]).toContain('p.png')
  })

  it('fails an image over 300 KB, naming the file', () => {
    const dir = join(tmp, 'heavy')
    mkdirSync(join(dir, 'images'), { recursive: true })
    writeFileSync(join(dir, 'page.md'), 'text')
    writeFileSync(
      join(dir, 'images', 'big.png'),
      Buffer.alloc(IMAGE_LIMIT_BYTES + 1),
    )
    const problems = checkProjectFolder(dir)
    expect(problems).toHaveLength(1)
    expect(problems[0]).toContain('heavy/images/big.png')
    expect(problems[0]).toMatch(/300 KB/)
  })

  it('accepts an image of exactly 300 KB', () => {
    const dir = join(tmp, 'exact')
    mkdirSync(join(dir, 'images'), { recursive: true })
    writeFileSync(join(dir, 'page.md'), 'text')
    writeFileSync(
      join(dir, 'images', 'ok.png'),
      Buffer.alloc(IMAGE_LIMIT_BYTES),
    )
    expect(checkProjectFolder(dir)).toEqual([])
  })
})
