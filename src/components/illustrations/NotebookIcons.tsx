import type { SVGProps } from 'react'

/** Custom illustrated lightning bolt replacing emoji in the Break That Loop tagline. */
export function LightningBoltIcon({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="18"
      height="20"
      viewBox="0 0 20 22"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <path
        d="M11.8 1.8 3.6 11.7h6l-1.4 8.5 8.2-10h-6l1.4-8.4Z"
        fill="var(--brand-saffron)"
        stroke="var(--text-primary)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Hand-drawn open textbook with a code symbol (~72px wide) for the School page.
 */
export function OpenTextbookCodeIcon({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="72"
      height="60"
      viewBox="0 0 76 62"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`cwr-book-icon shrink-0 ${className}`}
      {...props}
    >
      {/* Saffron bookmark ribbon */}
      <path
        className="cwr-book-ribbon"
        d="M44 46v11l4.5-3.2L53 57V46"
        fill="var(--brand-saffron)"
        stroke="var(--text-primary)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left page */}
      <g className="cwr-book-left">
        <path
          d="M38 15c-8-4.5-19-4.5-29-1.5v33c10-2.5 21-2.5 29 2V15Z"
          fill="var(--bg-surface)"
          stroke="var(--text-primary)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 24h15M15 31h12M15 38h14"
          stroke="var(--text-secondary)"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>
      {/* Right page */}
      <g className="cwr-book-right">
        <path
          d="M38 15c8-4.5 19-4.5 29-1.5v33c-10-2.5-21-2.5-29 2V15Z"
          fill="var(--bg-surface-alt)"
          stroke="var(--text-primary)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M48 25.5 43.5 30l4.5 4.5M58 25.5 62.5 30 58 34.5M54.5 24l-3 12"
          stroke="var(--link)"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

/** Three small hand-drawn saffron emphasis strokes above the final word in a heading. */
export function StartEmphasisStrokes({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="18"
      viewBox="0 0 22 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none shrink-0 ${className}`}
      {...props}
    >
      <path
        d="M5 12 3.2 4.5M10.8 11.2 12.2 2.8M15 14.2l5.2-5.4"
        stroke="var(--illustration-accent)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Custom Class 11 illustration: open notebook with code brackets, bookmark ribbon & yellow pencil. */
export function Class11NotebookIllustration({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="156"
      height="132"
      viewBox="0 0 160 136"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 select-none overflow-visible ${className}`}
      {...props}
    >
      {/* Independent foreground notebook illustration group (animates on hover) */}
      <g className="cwr-path-foreground">
        {/* Three small emphasis strokes at upper-left */}
        <g className="cwr-card-sparks">
          <path
            d="M27 31 20.5 23.5M34.5 26.5 32.5 16.5M42 29l6.5-6"
            stroke="var(--illustration-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Saffron bookmark ribbon extending below the book spine */}
        <path
          d="M72.5 92v18l4.5-3.4 4.5 3.4V92"
          fill="var(--brand-saffron)"
          stroke="var(--text-primary)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Left notebook page */}
        <path
          d="M77 45c-15-8-31-9-46-3.5-1.5 17-2.2 35.5-2.5 52.5 16-4 32-3.5 48.5 3.5V45Z"
          fill="var(--bg-surface-alt)"
          stroke="var(--text-primary)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Hand-drawn horizontal notes lines on left page */}
        <path
          d="M40 57c8.5-1.2 17-1 26 .5M40.5 68.5c7-.8 14.5-.6 21.5.8M41 80c9.5-.8 17.5-.5 24.5 1"
          stroke="var(--text-secondary)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        {/* Right notebook page */}
        <path
          d="M77 45c16-7.5 33.5-8 49-2.5.8 18 1.4 35.5 1.8 51-17-5.5-34.5-5-50.8 4V45Z"
          fill="var(--bg-surface)"
          stroke="var(--text-primary)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Code brackets </> on the right page */}
        <path
          d="M95.5 59.5 88 66l7.5 6.5M109.5 59.5l7.5 6.5-7.5 6.5M104.2 57.5l-3.8 17"
          stroke="var(--illustration-accent)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Yellow pencil leaning against bottom-right corner */}
        <g transform="translate(120 90) rotate(28)">
          <rect
            x="-5.5"
            y="-20"
            width="11"
            height="28"
            rx="2"
            fill="var(--brand-saffron)"
            stroke="var(--text-primary)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <rect
            x="-5.5"
            y="-24"
            width="11"
            height="5"
            rx="1.5"
            fill="var(--bg-surface-alt)"
            stroke="var(--text-primary)"
            strokeWidth="2.2"
          />
          <path
            d="M-5.5 8 0 18.5 5.5 8Z"
            fill="var(--bg-surface)"
            stroke="var(--text-primary)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M-1.8 14.5 0 18.5 1.8 14.5Z"
            fill="var(--text-primary)"
          />
        </g>
      </g>
    </svg>
  )
}

/** Custom Class 12 illustration: retro computer (>_) monitor, saffron DB cylinder & network nodes. */
export function Class12SystemsIllustration({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="156"
      height="132"
      viewBox="0 0 160 136"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 select-none overflow-visible ${className}`}
      {...props}
    >
      {/* Independent foreground monitor, DB & network illustration group (animates on hover) */}
      <g className="cwr-path-foreground">
        {/* Three small emphasis strokes at upper-left */}
        <g className="cwr-card-sparks">
          <path
            d="M21 43.5 14 38M28.5 37 25 27.5M36.5 37.5 41 29.5"
            stroke="var(--illustration-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Connected network nodes (top right) */}
        <g
          stroke="var(--illustration-accent)"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M124 27v17M122.3 44h13.9" />
          <circle cx="124" cy="22" r="4.8" fill="var(--bg-surface)" />
          <circle cx="117.5" cy="44" r="4.8" fill="var(--bg-surface)" />
          <circle cx="141" cy="44" r="4.8" fill="var(--bg-surface)" />
        </g>

        {/* Monitor body with slightly hand-drawn curves */}
        <path
          d="M28 45c21-1.6 46-1.5 67 0 4.5.3 7.5 3.5 7.8 8 .8 12 .7 23 0 33.5-.3 4.5-3.6 7.5-8 7.8-21 1.2-46 1.2-67 0-4.4-.3-7.6-3.4-7.8-7.8-.6-11-.5-22 0-33.5.3-4.5 3.5-7.6 8-8Z"
          fill="var(--bg-surface)"
          stroke="var(--text-primary)"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Screen inset */}
        <path
          d="M34 52c18-.8 38-.8 55 0 2.2.1 3.6 1.6 3.7 3.8.3 8 .3 16 0 23.8-.1 2.2-1.5 3.6-3.7 3.7-18 .8-38 .8-55 0-2.2-.1-3.6-1.5-3.7-3.7-.3-8-.3-16 0-23.8.1-2.2 1.5-3.7 3.7-3.8Z"
          fill="var(--bg-page)"
          stroke="var(--text-primary)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Terminal prompt >_ inside screen */}
        <path
          d="M42.5 62.5 51 67.5l-8.5 5M55 73.5h11.5"
          stroke="var(--illustration-accent)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Monitor stand & curved base */}
        <path
          d="M54 94.5v8.5M69 94.5v8.5M38 106.5c15-4.2 33-4.2 48 0"
          stroke="var(--text-primary)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Saffron database cylinder overlapping bottom-right of monitor */}
        <g>
          <path
            d="M96 81.5v25c0 4.6 7.8 8.2 17.5 8.2s17.5-3.6 17.5-8.2v-25H96Z"
            fill="var(--bg-surface)"
          />
          <path
            d="M96 81.5v25c0 4.6 7.8 8.2 17.5 8.2s17.5-3.6 17.5-8.2v-25"
            fill="var(--brand-saffron)"
            fillOpacity="0.16"
            stroke="var(--illustration-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <ellipse
            cx="113.5"
            cy="81.5"
            rx="17.5"
            ry="5.8"
            fill="var(--bg-surface)"
            stroke="var(--illustration-accent)"
            strokeWidth="2.5"
          />
          <path
            d="M96 90c0 3.6 7.8 6.2 17.5 6.2S131 93.6 131 90M96 98.5c0 3.6 7.8 6.2 17.5 6.2s17.5-2.6 17.5-6.2"
            stroke="var(--illustration-accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  )
}

/** Small hand-drawn terminal icon for the planned Beyond school row. */
export function BeyondSchoolTerminalIcon({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="22"
      height="20"
      viewBox="0 0 24 22"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <rect
        x="2.5"
        y="3"
        width="19"
        height="16"
        rx="3.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7 8.5 10.5 11 7 13.5M12.5 13.5H16"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Minimalist hand-drawn clock icon for the Planned status label. */
export function PlannedClockIcon({
  className = '',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`shrink-0 ${className}`}
      {...props}
    >
      <circle cx="9" cy="9" r="6.8" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M9 5.3v3.9l2.6 1.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
