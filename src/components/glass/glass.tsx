import type { ComponentPropsWithoutRef } from 'react'
import { GlassFilter } from './glass-filter'
import './glass.css'

/** A liquid-glass surface in the dark tone. Chrome for the header, not content. */
export function Glass({
  className = '',
  children,
  ...rest
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <>
      <GlassFilter />
      <div className={`glass ${className}`} {...rest}>
        {children}
      </div>
    </>
  )
}
