import type { SVGProps } from 'react'

export interface SketchArrowProps extends SVGProps<SVGSVGElement> {
  variant?: 'right' | 'curve-down' | 'loop'
}

/** Hand-drawn curved directional arrow with rounded ink strokes. */
export default function SketchArrow({
  variant = 'right',
  className = '',
  ...props
}: SketchArrowProps) {
  if (variant === 'curve-down') {
    return (
      <svg
        width="44"
        height="30"
        viewBox="0 0 44 30"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className={`cwr-arrow-shift ${className}`}
        {...props}
      >
        <path
          d="M4 5c13 0 21 6 24 19"
          stroke="var(--link)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M21 19l7 6 5-7"
          stroke="var(--link)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (variant === 'loop') {
    return (
      <svg
        width="48"
        height="32"
        viewBox="0 0 48 32"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className={`cwr-arrow-shift ${className}`}
        {...props}
      >
        <path
          d="M4 22c7-11 19-14 23-6 4 7-5 12-8 6-3-6 7-15 23-7"
          stroke="var(--link)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M36 9l6 6-7 4"
          stroke="var(--link)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg
      width="22"
      height="16"
      viewBox="0 0 22 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`cwr-arrow-shift ${className}`}
      {...props}
    >
      <path
        d="M2 8.5c5-.6 11-.7 17-.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M14 3.5l5.2 4.8-5.2 4.7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
