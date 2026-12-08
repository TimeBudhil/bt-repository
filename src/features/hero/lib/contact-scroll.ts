/** Contact me scrolls Contact to the middle of the view; instantly under reduced motion (R12.3, D9). */
export function contactScrollOptions(
  reduceMotion: boolean,
): ScrollIntoViewOptions {
  return { behavior: reduceMotion ? 'instant' : 'smooth', block: 'center' }
}

export function scrollToContact(
  doc: {
    getElementById: (id: string) => Pick<Element, 'scrollIntoView'> | null
  },
  reduceMotion: boolean,
) {
  doc
    .getElementById('contact')
    ?.scrollIntoView(contactScrollOptions(reduceMotion))
}
