import type { ReactNode } from 'react'

/**
 * The Band (D18): a solid `--bg-top` layer behind everything it wraps, so the
 * text sits clear of the Blobs. Only the main page uses it (D29). Its look
 * (opacity, overhang, fades) lives in `.band-layer` in base.css, from tokens.
 */
export function Band({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate">
      <div aria-hidden="true" data-band className="band-layer" />
      {children}
    </div>
  )
}
