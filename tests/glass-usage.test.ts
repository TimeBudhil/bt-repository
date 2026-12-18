// D69: the liquid-glass code stays in place and no component asks for it.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { root } from '../scripts/import-from-src.ts'

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return sources(path)
    return /\.tsx?$/.test(name) && !/\.test\./.test(name) ? [path] : []
  })
}

describe('liquid glass stays in place, unused (D69)', () => {
  it('keeps the liquid code and no component asks for it', () => {
    const glass = readFileSync(
      join(root, 'src/components/glass/glass.tsx'),
      'utf8',
    )
    expect(glass).toContain('GlassFilter')
    expect(glass).toContain('drawGlassImages')
    const users = sources(join(root, 'src')).filter(
      (f) => !f.endsWith('components/glass/glass.tsx'),
    )
    for (const file of users) {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(
        /<Glass[^>]*mode=["{']+liquid/,
      )
    }
  })
})
