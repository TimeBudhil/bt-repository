import { THOUGHT_HEADING_ID, THOUGHTS_SECTION_ID } from '@/lib/focus-ids'
import type { TransitionKind } from './transition-kind'

type Focusable = { focus(options?: { preventScroll?: boolean }): void }
type FocusDoc = { getElementById(id: string): Focusable | null }

/** After the Circle reveal focus the heading; after the Terracotta spill the Thoughts section (N2.5). */
export function focusAfter(kind: TransitionKind, doc: FocusDoc) {
  const id = kind === 'open' ? THOUGHT_HEADING_ID : THOUGHTS_SECTION_ID
  doc.getElementById(id)?.focus({ preventScroll: true })
}
