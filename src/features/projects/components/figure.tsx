/** Class for every project image, Markdown or `Figure`, so both look alike (R15.4). */
export const figureImageClass = 'rounded-md max-w-full h-auto'

/** An image with its alt text and optional caption (R15.4). */
export function Figure({
  src,
  alt,
  caption,
}: {
  src: string
  alt: string
  caption?: string
}) {
  return (
    <figure className="my-6">
      <img src={src} alt={alt} className={figureImageClass} />
      {caption && (
        <figcaption className="text-meta text-ink-muted mt-2">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
