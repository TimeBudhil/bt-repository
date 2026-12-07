import { ThoughtsSection } from '@/features/thoughts/components/thoughts-section'
import { getThoughtList } from '@/features/thoughts/lib/load-thoughts'
import type { SectionEntry } from './section-entry'

export const thoughtsSection: SectionEntry = {
  id: 'thoughts',
  label: 'Thoughts',
  Component: ThoughtsSection,
  hasContent: () => getThoughtList().length > 0,
}
