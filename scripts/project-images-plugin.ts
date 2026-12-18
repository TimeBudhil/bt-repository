// Vite plugin that serves `<project image>?image-meta`: the image's URL with
// its width and height, read at build time with image-size (D73), so `Figure`
// and Markdown images render sized and never shift the layout (N1.7). It also
// runs the project image check when a build starts, so a missing image, a
// missing alt text or an image over 300 KB fails `vite build` naming the file.
import { readFile, stat } from 'node:fs/promises'
import { join } from 'node:path'
import { imageSize } from 'image-size'
import type { Plugin } from 'vite'
import { root } from './import-from-src.ts'
import { IMAGE_LIMIT_BYTES, assertProjectImages } from './project-images.ts'

const QUERY = '?image-meta'

export function projectImages(): Plugin {
  return {
    name: 'project-images',
    enforce: 'pre',
    buildStart() {
      assertProjectImages(join(root, 'src/content/projects'))
    },
    async load(id) {
      if (!id.endsWith(QUERY)) return undefined
      const file = id.slice(0, -QUERY.length)
      this.addWatchFile(file)
      if ((await stat(file)).size > IMAGE_LIMIT_BYTES) {
        this.error(`${file}: image is over 300 KB, compress or resize it`)
      }
      const { width, height } = imageSize(await readFile(file))
      return [
        `import src from ${JSON.stringify(`${file}?url`)}`,
        `export default { src, width: ${width}, height: ${height} }`,
      ].join('\n')
    },
  }
}
