export type SectionVisibility = { id: string; isIntersecting: boolean }

/**
 * The active section id after a batch of observer entries. The last section
 * entering the viewport band wins; if the current one leaves and none enters,
 * nothing is active (the reader is above the first section).
 */
export function nextActiveSection(
  current: string,
  entries: readonly SectionVisibility[],
): string {
  const entering = entries.filter((entry) => entry.isIntersecting).at(-1)
  if (entering) return entering.id
  const leftCurrent = entries.some(
    (entry) => entry.id === current && !entry.isIntersecting,
  )
  return leftCurrent ? '' : current
}
