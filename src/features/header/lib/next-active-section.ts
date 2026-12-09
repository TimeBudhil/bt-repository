export type SectionVisibility = {
  id: string
  isIntersecting: boolean
  /** True when the section lies wholly below the band (the reader is above it). */
  belowBand?: boolean
}

/**
 * The active section id after a batch of observer entries. The last section
 * entering the viewport band wins; if the current one leaves and none enters,
 * the current one stays active through the gap, except when the first
 * section leaves downward (the reader is above it, in the hero).
 */
export function nextActiveSection(
  current: string,
  entries: readonly SectionVisibility[],
  ids: readonly string[] = [],
): string {
  const entering = entries.filter((entry) => entry.isIntersecting).at(-1)
  if (entering) return entering.id
  const aboveFirst = entries.some(
    (entry) =>
      entry.id === current &&
      entry.id === ids[0] &&
      !entry.isIntersecting &&
      entry.belowBand,
  )
  return aboveFirst ? '' : current
}
