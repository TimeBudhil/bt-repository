/** Class for every project image, Markdown or `Figure`, so both look alike (R15.4).
 * `bg-rule/40` is the placeholder shown until the image arrives. */
export const figureImageClass = 'rounded-md max-w-full h-auto bg-rule/40'

/** A project image: sized so it never shifts the layout, lazy unless `priority`
 * (the first image of a page, fetched early and at high priority), with the
 * responsive variants of a build as `srcSet` (N1.7, N1.8, D73). */
export function ProjectImage({
  src,
  alt,
  width,
  height,
  srcSet,
  sizes,
  priority,
  maxWidth,
}: {
  src: string | undefined
  alt: string | undefined
  width?: number
  height?: number
  srcSet?: string
  sizes?: string
  priority?: boolean
  /** A CSS width the image is capped at, from a Markdown image's `w=` option. */
  maxWidth?: string
}) {
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={figureImageClass}
      style={maxWidth ? { width: maxWidth } : undefined}
    />
  )
}

/** An image with its alt text and optional caption (R15.4). Spread an
 * `?image-meta` import for `src`, `width`, `height`, `srcSet` and `sizes` (D73); it loads lazily unless `priority` (N1.7). */
export function Figure({
  src,
  alt,
  width,
  height,
  srcSet,
  sizes,
  priority,
  caption,
}: {
  src: string
  alt: string
  width?: number
  height?: number
  srcSet?: string
  sizes?: string
  priority?: boolean
  caption?: string
}) {
  return (
    <figure className="my-6">
      <ProjectImage
        src={src}
        alt={alt}
        width={width}
        height={height}
        srcSet={srcSet}
        sizes={sizes}
        priority={priority}
      />
      {caption && (
        <figcaption className="text-meta text-ink-muted mt-2">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
