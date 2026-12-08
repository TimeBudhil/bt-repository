export type TransitionKind = 'open' | 'back'

/**
 * Which transition a route change plays (D27). Only between the main page and
 * a thought page; `isTransitionPath` says which paths are real pages, so a
 * 404 (including an unknown thought) never transitions.
 */
export function transitionKind(
  from: string,
  to: string,
  isTransitionPath: (pathname: string) => boolean,
): TransitionKind | null {
  if (from === to || !isTransitionPath(from) || !isTransitionPath(to)) {
    return null
  }
  if (from === '/') return 'open'
  if (to === '/') return 'back'
  return null
}
