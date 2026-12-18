/** A project image as the `?image-meta` query serves it (D73). `srcSet` lists
 * the smaller WebP variants of a production build and `sizes` the width the
 * image renders at; dev serves the source only. */
export type ImageMeta = {
  src: string
  width: number
  height: number
  srcSet?: string
  sizes?: string
}
