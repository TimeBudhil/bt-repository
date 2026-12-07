interface ProfileMeta {
  name: string
  tagline: string
}

/** Browser tab title: the owner's name. */
export function profileTitle({ name }: ProfileMeta): string {
  return name
}

/** Meta description: `<name>: <tagline>`. */
export function profileDescription({ name, tagline }: ProfileMeta): string {
  return `${name}: ${tagline}`
}
