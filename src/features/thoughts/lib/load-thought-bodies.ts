import { parseThoughts, type ThoughtStore } from './parse-thoughts'

let cached: ThoughtStore | undefined

/**
 * Every thought in full (bodies included), validated once. The files are
 * bundled by an eager glob, so import this only from lazily loaded code
 * (`import()`); the main page uses `getThoughtList` instead.
 *
 * The glob takes every file, not just `.md`/`.txt`, so a misnamed file fails
 * loudly instead of vanishing. `scripts/check-content.ts` runs this in
 * `npm run check` and before every build.
 */
export function getThoughts(): ThoughtStore {
  cached ??= parseThoughts(
    import.meta.glob<string>('@/content/thoughts/*', {
      query: '?raw',
      import: 'default',
      eager: true,
    }),
  )
  return cached
}
