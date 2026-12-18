import { useSyncExternalStore } from 'react'
import { currentTheme, subscribeTheme, type Theme } from './theme'

/** The live theme from `data-theme` on the root; re-renders when the theme switch flips it. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribeTheme, currentTheme, () => 'light')
}
