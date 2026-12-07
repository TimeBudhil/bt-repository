import { KindWordsSection } from '@/features/endorsements/components/kind-words-section'
import {
  getEndorsements,
  hasEndorsements,
} from '@/features/endorsements/lib/load-endorsements'
import type { SectionEntry } from './section-entry'

export const kindWordsSection: SectionEntry = {
  id: 'kind-words',
  label: 'Kind words',
  Component: KindWordsSection,
  hasContent: () => hasEndorsements(getEndorsements()),
}
