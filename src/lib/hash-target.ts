/** The element id a URL hash names (`#contact` -> `contact`), or null. */
export function hashTargetId(hash: string): string | null {
  const raw = hash.replace(/^#/, '')
  if (!raw) return null
  try {
    return decodeURIComponent(raw)
  } catch {
    return null
  }
}
