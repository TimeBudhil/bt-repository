/**
 * The part of the owner's profile shown outside About: the hero, the header
 * monogram, the tab title and the meta description. The about feature's
 * `Profile` satisfies it. (Kept here, free of `@/` imports, because
 * vite.config.ts loads this file in Node.)
 */
export type ProfileSummary = {
  name: string
  tagline: string
  /** Status line text; the line is hidden when empty. */
  currentFocus?: string
}

/** Browser tab title: the owner's name. */
export function profileTitle({ name }: Pick<ProfileSummary, 'name'>): string {
  return name
}

/** Meta description: the professional summary (N4.1), else `<name>: <tagline>`. */
export function profileDescription({
  name,
  tagline,
  currentFocus,
}: ProfileSummary): string {
  return currentFocus?.trim() ? currentFocus : `${name}: ${tagline}`
}

/** Header pill monogram: first and last name initials, e.g. `Jane Doe` -> `JD`. */
export function profileMonogram({
  name,
}: Pick<ProfileSummary, 'name'>): string {
  const words = name.trim().split(/\s+/)
  const ends = words.length > 1 ? [words[0], words.at(-1)!] : words
  return ends.map((word) => word[0].toUpperCase()).join('')
}
