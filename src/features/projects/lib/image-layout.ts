/** A CSS length an author may use for an image's width cap or a row's gap. */
const LENGTH = /^\d+(?:\.\d+)?(?:rem|em|px|%|vw|ch)$/

export type ImageLayout = {
  /** Width cap of this image (`w=16rem`). */
  width?: string
  /** Gap between the images of a row (`gap=2rem`); the last image to set it wins. */
  gap?: string
}

/**
 * Reads the layout options an author puts in a Markdown image's title:
 * `![alt](images/a.png "w=16rem gap=2rem")`. Returns `problems` for any
 * token that is not a known option with a valid length.
 */
export function parseImageLayout(title: string | undefined): {
  layout: ImageLayout
  problems: string[]
} {
  const layout: ImageLayout = {}
  const problems: string[] = []
  for (const token of (title ?? '').split(/\s+/).filter(Boolean)) {
    const [key, value] = token.split('=')
    if ((key === 'w' || key === 'gap') && value && LENGTH.test(value)) {
      layout[key === 'w' ? 'width' : 'gap'] = value
    } else {
      problems.push(
        `unknown image option "${token}" (use w=<length> or gap=<length>)`,
      )
    }
  }
  return { layout, problems }
}
