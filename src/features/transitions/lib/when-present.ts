/**
 * Resolves with `find()` as soon as it returns something: now, or when the
 * page changes (`watch` calls `notify`), or `null` after `timeoutMs`. Lets the
 * Circle reveal wait for a lazy page chunk to mount (R13.6, N2.5).
 */
export function whenPresent<T>(
  find: () => T | null,
  watch: (notify: () => void) => () => void,
  timeoutMs: number,
  timers: {
    set: (fn: () => void, ms: number) => unknown
    clear: (id: unknown) => void
  } = {
    set: (fn, ms) => setTimeout(fn, ms),
    clear: (id) => clearTimeout(id as ReturnType<typeof setTimeout>),
  },
): { result: Promise<T | null>; cancel: () => void } {
  let finish: (value: T | null) => void = () => undefined
  const result = new Promise<T | null>((resolve) => (finish = resolve))
  const first = find()
  if (first !== null) {
    finish(first)
    return { result, cancel: () => undefined }
  }
  let stop = () => undefined as void
  const timer = timers.set(() => done(null), timeoutMs)
  const done = (value: T | null) => {
    stop()
    timers.clear(timer)
    finish(value)
  }
  stop = watch(() => {
    const found = find()
    if (found !== null) done(found)
  })
  return { result, cancel: () => done(null) }
}
