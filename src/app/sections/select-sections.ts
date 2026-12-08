import type { SectionEntry } from './section-entry'

/** Entries that are neither hidden nor empty, in registry order. */
export function selectVisibleSections(
  entries: readonly SectionEntry[],
): SectionEntry[] {
  return entries.filter(
    (entry) => !entry.hidden && (entry.hasContent?.() ?? true),
  )
}

/** Nav items for the visible sections, in the same order. */
export function selectNavItems(entries: readonly SectionEntry[]) {
  return selectVisibleSections(entries).map(({ id, label, navLabel }) => ({
    id,
    href: `/#${id}`,
    label: navLabel ?? label,
  }))
}
