import type { SVGProps } from 'react'

/** Signature double-chevron marker beside a single next-step link. */
export default function ChevronsMark({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      className={`cwr-arrow-shift ${className}`}
      {...props}
    >
      <path d="M2 4l4 4-4 4M8 4l4 4-4 4" />
    </svg>
  )
}
