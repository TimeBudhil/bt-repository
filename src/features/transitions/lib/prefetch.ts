type Loader = () => Promise<unknown>

/** The chunks worth fetching early: the thought page and each featured project's page (D71). */
export function prefetchLoaders(
  chunks: { thought: Loader; project: (slug: string) => Promise<unknown> },
  featuredSlugs: readonly string[],
): Loader[] {
  return [
    chunks.thought,
    ...featuredSlugs.map((slug) => () => chunks.project(slug)),
  ]
}

type WhenIdle = (run: () => void) => void

const browserIdle: WhenIdle = (run) =>
  'requestIdleCallback' in window
    ? window.requestIdleCallback(run)
    : setTimeout(run, 200)

/** Starts every load once the browser is idle; a failed load is ignored, it was only a hint. */
export function prefetchWhenIdle(
  loaders: readonly Loader[],
  whenIdle: WhenIdle = browserIdle,
) {
  whenIdle(() => {
    for (const load of loaders) void load().catch(() => undefined)
  })
}
