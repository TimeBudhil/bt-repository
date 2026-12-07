import { aboutSection } from './about'
import { kindWordsSection } from './kind-words'
import type { SectionEntry } from './section-entry'
import { selectNavItems, selectVisibleSections } from './select-sections'

/**
 * The main page's sections, in page order. To add a section, create its entry
 * file in this folder and add it to this list at its place in the page.
 */
export const allSections: SectionEntry[] = [aboutSection, kindWordsSection]

export const sections = selectVisibleSections(allSections)

export const sectionNavItems = selectNavItems(allSections)
