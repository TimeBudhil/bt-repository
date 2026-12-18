import {
  PROJECT_HEADING_ID,
  PROJECTS_SECTION_ID,
  THOUGHT_HEADING_ID,
  THOUGHTS_SECTION_ID,
} from '@/lib/focus-ids'
import type { TransitionKind } from './transition-kind'

type Focusable = { focus(options?: { preventScroll?: boolean }): void }
type FocusDoc = { getElementById(id: string): Focusable | null }

/** Which kind of page is being opened, or was just left. */
export type PageKind = 'thought' | 'project'

/** The page kind a pathname belongs to. */
export const pageKindOf = (pathname: string): PageKind =>
  pathname.startsWith('/projects/') ? 'project' : 'thought'

const FOCUS_IDS = {
  thought: { open: THOUGHT_HEADING_ID, back: THOUGHTS_SECTION_ID },
  project: { open: PROJECT_HEADING_ID, back: PROJECTS_SECTION_ID },
} as const

/**
 * After the Circle reveal focus the page's heading; after the Terracotta spill
 * the section the visitor came from: Thoughts or Projects (D26, N2.5).
 */
export function focusAfter(
  kind: TransitionKind,
  doc: FocusDoc,
  page: PageKind = 'thought',
) {
  doc.getElementById(FOCUS_IDS[page][kind])?.focus({ preventScroll: true })
}
