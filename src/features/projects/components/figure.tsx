/** Class for every project image, Markdown or `Figure`, so both look alike (R15.4). */
export const figureImageClass = 'rounded-md max-w-full h-auto'

/** An image with its alt text and optional caption (R15.4). Spread an
 * `?image-meta` import for `src`, `width` and `height` (D73); it loads lazily (N1.7). */
export function Figure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string
  alt: string
  width?: number
  height?: number
  caption?: string
}) {
  return (
    <figure className="my-6">
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className={figureImageClass}
      />
      {caption && (
        <figcaption className="text-meta text-ink-muted mt-2">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
