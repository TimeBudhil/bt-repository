// Vite plugin that serves `<project image>?image-meta`: the image's URL with
// its width and height, read at build time with image-size (D73), so `Figure`
// and Markdown images render sized and never shift the layout (N1.7). It also
// builds also emit 640w and 1080w WebP variants beside a full-size WebP, listed
// as `srcSet`, so phones fetch a fraction of the 1600px source (N1.8). It also
// runs the project image check when a build starts, so a missing image, a
// missing alt text or an image over 300 KB fails `vite build` naming the file.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { readFile, stat } from 'node:fs/promises'
import { basename, extname, join } from 'node:path'
import { imageSize } from 'image-size'
import sharp from 'sharp'
import type { Plugin } from 'vite'
import { root } from './import-from-src.ts'
import { IMAGE_LIMIT_BYTES, assertProjectImages } from './project-images.ts'

const QUERY = '?image-meta'
/** Variant widths below the source's own width; the source width is always added. */
export const VARIANT_WIDTHS = [640, 1080]
const WEBP_QUALITY = 80

/** The `sizes` of a project image: the page container (the home page's width,
 * less its gutters) or the screen less its gutters, read from the tokens file
 * so it follows the layout (N1.8). */
export function imageSizes(): string {
  const css = readFileSync(join(root, 'src/styles/tokens.css'), 'utf8')
  const token = (name: string) =>
    new RegExp(`--${name}:\\s*([^;]+);`).exec(css)?.[1].trim()
  const container = token('size-container')
  const gutter = token('space-gutter')
  if (!container || !gutter) {
    throw new Error('tokens.css lacks container or gutter')
  }
  return `min(calc(${container} - 2 * ${gutter}), calc(100vw - 2 * ${gutter}))`
}

/** The widths to emit for a source `width` wide, smallest first. */
export const variantWidths = (width: number) => [
  ...VARIANT_WIDTHS.filter((w) => w < width),
  width,
]

export function projectImages(): Plugin {
  let base = '/'
  let building = false
  return {
    name: 'project-images',
    enforce: 'pre',
    configResolved(config) {
      base = config.base
      building = config.command === 'build'
    },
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
      const bytes = await readFile(file)
      const size = imageSize(bytes)
      // EXIF orientations 5-8 turn the photo a quarter turn: browsers and
      // sharp's `.rotate()` show it that way, so the stored size swaps.
      const turned = (size.orientation ?? 1) >= 5
      const width = turned ? size.height : size.width
      const height = turned ? size.width : size.height
      const meta: {
        width: number
        height: number
        srcSet?: string
        sizes?: string
      } = {
        width,
        height,
      }
      if (building) {
        const hash = createHash('sha1').update(bytes).digest('hex').slice(0, 8)
        const stem = basename(file, extname(file))
        const entries: string[] = []
        for (const w of variantWidths(width)) {
          const fileName = `assets/${stem}-${hash}-${w}.webp`
          const source = await sharp(bytes)
            .rotate() // apply EXIF orientation (phone photos)
            .resize({ width: w, withoutEnlargement: true })
            .webp({ quality: WEBP_QUALITY })
            .toBuffer()
          if (source.length > IMAGE_LIMIT_BYTES) {
            this.error(
              `${file}: ${w}w variant is over 300 KB, resize the image`,
            )
          }
          this.emitFile({ type: 'asset', fileName, source })
          entries.push(`${base}${fileName} ${w}w`)
        }
        meta.srcSet = entries.join(', ')
        meta.sizes = imageSizes()
      }
      return [
        `import src from ${JSON.stringify(`${file}?url`)}`,
        `export default { src, ...${JSON.stringify(meta)} }`,
      ].join('\n')
    },
  }
}
