import { sortNewestFirst } from './parse-thoughts'
import type { ThoughtMeta } from '@/features/thoughts/types/thought'

let cached: ThoughtMeta[] | undefined

/**
 * Every thought's metadata (no body), newest first, for the main page. The
 * `?thought-meta` query is served by the `thought-meta` plugin in
 * `scripts/thought-meta-plugin.ts`, which parses each file at build time and emits only its
 * metadata, so no thought body reaches the main chunk and a bad file fails the
 * build naming it. Bodies: `load-thought-bodies.ts`, loaded lazily.
 */
export function getThoughtList(): ThoughtMeta[] {
  cached ??= sortNewestFirst(
    Object.values(
      import.meta.glob<ThoughtMeta>('@/content/thoughts/*', {
        query: '?thought-meta',
        import: 'default',
        eager: true,
      }),
    ),
  )
  return cached
}
