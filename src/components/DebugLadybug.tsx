import type { SVGProps } from 'react'

export interface DebugLadybugProps extends SVGProps<SVGSVGElement> {
  /** Render size in pixels (default 30px). */
  size?: number
}

/**
 * Custom Debug ladybug SVG facing upper-left with independently animatable parts:
 * head, tiny white eyes, antennae, legs, cream contrast outline, saffron wings
 * with four black spots, and hover excitement strokes.
 */
export function DebugLadybug({
  size = 30,
  className = '',
  ...props
}: DebugLadybugProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`cwr-bug ${className}`}
      {...props}
    >
      {/* Rotated -40deg around center (20, 20) so bug faces upper-left */}
      <g transform="rotate(-40 20 20)">
        {/* Two small saffron excitement strokes (revealed on interactive hover) */}
        <g className="cwr-bug-sparks">
          <path
            d="M14 3.5 11.5 1M26 3.5 28.5 1"
            stroke="#FFBB0B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>

        {/* Cream halo behind legs/body for visibility on dark surfaces */}
        <g stroke="#FFFAEE" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M14 16 9 14M13 21 8 22M14 26 9.5 29M26 16l5-2M27 21l5 1M26 26l4.5 3"
            strokeWidth="4.2"
          />
          <ellipse cx="20" cy="22" rx="9" ry="10.5" fill="#FFFAEE" strokeWidth="3.2" />
          <circle cx="20" cy="12" r="5" fill="#FFFAEE" strokeWidth="3.2" />
        </g>

        {/* Six ink legs */}
        <path
          d="M14 16 9 14M13 21 8 22M14 26 9.5 29M26 16l5-2M27 21l5 1M26 26l4.5 3"
          stroke="#1C1812"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Antennae (lift slightly on interactive hover) */}
        <g className="cwr-bug-antennae">
          <path
            d="M17.5 8.5C16 6.2 14.2 5.4 12.6 5.5"
            stroke="#FFFAEE"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M22.5 8.5C24 6.2 25.8 5.4 27.4 5.5"
            stroke="#FFFAEE"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M17.5 8.5C16 6.2 14.2 5.4 12.6 5.5"
            stroke="#1C1812"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M22.5 8.5C24 6.2 25.8 5.4 27.4 5.5"
            stroke="#1C1812"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        {/* Underbody visible subtly when wings open */}
        <ellipse cx="20" cy="22.5" rx="7.6" ry="9" fill="#1C1812" />

        {/* Black head & tiny white eyes */}
        <circle cx="20" cy="12.2" r="4.6" fill="#1C1812" />
        <circle cx="18.2" cy="11" r="1.05" fill="#FFFFFF" />
        <circle cx="21.8" cy="11" r="1.05" fill="#FFFFFF" />

        {/* Left saffron wing (pivots from top center (20, 14.5)) */}
        <g className="cwr-bug-wing-left">
          <path
            d="M20 14.5c-5.2 0-8.6 3.8-8.6 8.8 0 4.8 3.2 8.7 8.6 9V14.5Z"
            fill="#FFBB0B"
            stroke="#1C1812"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="15.5" cy="20.5" r="1.75" fill="#1C1812" />
          <circle cx="16.6" cy="26.5" r="1.45" fill="#1C1812" />
        </g>

        {/* Right saffron wing (pivots from top center (20, 14.5)) */}
        <g className="cwr-bug-wing-right">
          <path
            d="M20 14.5c5.2 0 8.6 3.8 8.6 8.8 0 4.8-3.2 8.7-8.6 9V14.5Z"
            fill="#FFBB0B"
            stroke="#1C1812"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="24.5" cy="20.5" r="1.75" fill="#1C1812" />
          <circle cx="23.4" cy="26.5" r="1.45" fill="#1C1812" />
        </g>
      </g>
    </svg>
  )
}

export default DebugLadybug
