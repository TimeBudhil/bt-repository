import { AboutSection } from '@/features/about/components/about-section'
import type { SectionEntry } from './section-entry'

export const aboutSection: SectionEntry = {
  id: 'about',
  label: 'Who I am',
  navLabel: 'About',
  Component: AboutSection,
}
