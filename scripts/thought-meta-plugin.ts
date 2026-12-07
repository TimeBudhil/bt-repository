// Vite plugin that serves `src/content/thoughts/<file>?thought-meta`: the
// thought's metadata only (no body), parsed at build time with the app's own
// parser. A misnamed file or a thought with no title throws the parser's error,
// naming the file, which fails `vite build` (and shows in the dev overlay).
import { readFile } from 'node:fs/promises'
import type { Plugin } from 'vite'
import { importFromSrc } from './import-from-src.ts'

const QUERY = '?thought-meta'

/** The part of `parse-thoughts.ts` used here. */
type Parser = {
  parseThoughtFile: (path: string, raw: string) => object
  toMeta: (thought: object) => object
}

let parser: Promise<Parser> | undefined
function loadParser() {
  parser ??= importFromSrc<Parser>(
    'src/features/thoughts/lib/parse-thoughts.ts',
  )
  return parser
}

export function thoughtMeta(): Plugin {
  return {
    name: 'thought-meta',
    enforce: 'pre',
    async load(id) {
      if (!id.endsWith(QUERY)) return undefined
      const file = id.slice(0, -QUERY.length)
      this.addWatchFile(file)
      const { parseThoughtFile, toMeta } = await loadParser()
      const thought = parseThoughtFile(file, await readFile(file, 'utf8'))
      return `export default ${JSON.stringify(toMeta(thought))}`
    },
  }
}
