/**
 * The part of the owner's profile shown outside About: the hero, the header
 * the tab title and the meta description. The about feature's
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

/** Meta description: `<name>: <tagline>`. */
export function profileDescription({
  name,
  tagline,
}: Pick<ProfileSummary, 'name' | 'tagline'>): string {
  return `${name}: ${tagline}`
}
