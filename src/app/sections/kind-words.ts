import { KindWordsSection } from '@/features/endorsements/components/kind-words-section'
import { getEndorsements } from '@/features/endorsements/lib/load-endorsements'
import type { SectionEntry } from './section-entry'

/** Builds the entry; `load` is injectable so tests can pass an empty list. */
export function createKindWordsSection(
  load: () => readonly unknown[] = getEndorsements,
): SectionEntry {
  return {
    id: 'kind-words',
    label: 'Kind words',
    Component: KindWordsSection,
    hasContent: () => load().length > 0,
  }
}

export const kindWordsSection = createKindWordsSection()
