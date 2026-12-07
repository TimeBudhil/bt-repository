import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { parseContent } from './parse-content'

const schema = z.object({
  name: z.string(),
  links: z.array(z.object({ url: z.url() })),
})

const source = { file: 'src/content/thing.ts', root: 'thing' }

describe('parseContent', () => {
  it('returns valid content typed', () => {
    const raw = { name: 'A', links: [{ url: 'https://example.com' }] }
    expect(parseContent(schema, raw, source)).toEqual(raw)
  })

  it('names the file and every bad field path', () => {
    const raw = { links: [{ url: 'https://ok.dev' }, { url: 'not a url' }] }
    expect(() => parseContent(schema, raw, source)).toThrow(
      /Invalid content in src\/content\/thing\.ts:[\s\S]*thing\.name[\s\S]*thing\.links\[1\]\.url/,
    )
  })
})
