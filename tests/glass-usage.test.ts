// D69: the liquid-glass code stays in place and the shared Glass picks it in the light theme.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { root } from '../scripts/import-from-src.ts'

describe('liquid glass stays in use for light (D69)', () => {
  it('keeps the liquid code and follows the theme by default', () => {
    const glass = readFileSync(
      join(root, 'src/components/glass/glass.tsx'),
      'utf8',
    )
    expect(glass).toContain('GlassFilter')
    expect(glass).toContain('drawGlassImages')
    expect(glass).toContain('useTheme()')
  })
})
