import type { SVGProps } from 'react'

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'>

/** Line-icon shell: sized by .arrow-icon, drawn in the surrounding text colour (D62). */
function Arrow({ children, className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
      className={className ? `arrow-icon ${className}` : 'arrow-icon'}
    >
      {children}
    </svg>
  )
}

/** Up-right arrow, for links that leave the page. */
export function ArrowUpRight(props: IconProps) {
  return (
    <Arrow {...props}>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
    </Arrow>
  )
}

/** Right arrow, for links and buttons that go on. */
export function ArrowRight(props: IconProps) {
  return (
    <Arrow {...props}>
      <path d="M3 8h10M9 4l4 4-4 4" />
    </Arrow>
  )
}

/** Left arrow, for the way back. */
export function ArrowLeft(props: IconProps) {
  return (
    <Arrow {...props}>
      <path d="M13 8H3M7 4 3 8l4 4" />
    </Arrow>
  )
}
