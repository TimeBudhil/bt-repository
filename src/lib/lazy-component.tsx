import { use, type ComponentType } from 'react'

// React's `use` reads `status` and `value` off a promise and skips suspending
// when it is already fulfilled.
type Tracked<T> = Promise<T> & {
  status?: string
  value?: T
  reason?: unknown
}

/**
 * Like `React.lazy`, with a `preload()` that fetches the chunk ahead of time.
 * After it resolves the component renders in place on its first render. With
 * `React.lazy` a preloaded chunk still suspends once, commits the Suspense
 * fallback, and React then holds the page back 300ms (N1.6).
 */
export function lazyComponent<P extends object>(
  load: () => Promise<{ default: ComponentType<P> }>,
) {
  let loading: Tracked<ComponentType<P>> | undefined
  const preload = () => {
    if (!loading) {
      const promise: Tracked<ComponentType<P>> = load().then(
        (module) => module.default,
      )
      promise.status = 'pending'
      promise.then(
        (value) => {
          promise.status = 'fulfilled'
          promise.value = value
        },
        (reason: unknown) => {
          promise.status = 'rejected'
          promise.reason = reason
        },
      )
      loading = promise
    }
    return loading
  }
  function Lazy(props: P) {
    const Component = use(preload() as Promise<ComponentType<P>>)
    return <Component {...props} />
  }
  Lazy.preload = preload
  return Lazy
}
