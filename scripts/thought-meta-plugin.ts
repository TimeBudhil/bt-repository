// Vite plugin that serves `src/content/thoughts/<file>?thought-meta`: the
// thought's metadata only (no body), parsed at build time with the app's own
// parser. A misnamed file or a thought with no title throws the parser's error,
// naming the file, which fails `vite build` (and shows in the dev overlay).
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { runnerImport, type Plugin } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const QUERY = '?thought-meta'

/** The part of `parse-thoughts.ts` used here. */
type Parser = {
  parseThoughtFile: (path: string, raw: string) => object
  toMeta: (thought: object) => object
}

let parser: Promise<Parser> | undefined
function loadParser() {
  parser ??= runnerImport<Parser>(
    '/src/features/thoughts/lib/parse-thoughts.ts',
    {
      root,
      configFile: false,
      logLevel: 'error',
      resolve: { alias: { '@': `${root}src` } },
    },
  ).then(({ module }) => module)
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
