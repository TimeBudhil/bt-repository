export type Theme = 'light' | 'dark'

export const THEME_KEY = 'theme'

/**
 * The theme to show: dark only when dark is stored; nothing stored, blocked
 * storage or an unknown value gives light. The OS setting is ignored (D16, D70).
 */
export function resolveTheme(read: () => string | null): Theme {
  try {
    return read() === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

/** Reads the stored theme from local storage. */
export function storedTheme(): Theme {
  return resolveTheme(() => localStorage.getItem(THEME_KEY))
}

/** Sets the theme on the root and remembers it; blocked storage is ignored. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // Storage blocked: the choice lasts for this visit only.
  }
}

/** The theme on the root right now; light when the attribute is missing (e.g. no document). */
export function currentTheme(): Theme {
  return typeof document !== 'undefined' &&
    document.documentElement.dataset.theme === 'dark'
    ? 'dark'
    : 'light'
}

/** Calls `onChange` whenever `data-theme` on the root changes; returns the unsubscribe. */
export function subscribeTheme(onChange: () => void): () => void {
  if (typeof MutationObserver === 'undefined') return () => {}
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
  return () => observer.disconnect()
}
