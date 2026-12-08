import type { ComponentType } from 'react'

/** One section of the main page: its anchor, nav label and body component. */
export type SectionEntry = {
  /** Anchor id, e.g. `contact` -> `/#contact`. */
  id: string
  /** Section heading and nav label. */
  label: string
  /** The nav link's text when it should differ from the heading. */
  navLabel?: string
  /** The section body, held directly (D13). */
  Component: ComponentType
  /** Hide the section and its nav item. */
  hidden?: boolean
  /** Return false when the section has no content; it then drops out too. */
  hasContent?: () => boolean
}
