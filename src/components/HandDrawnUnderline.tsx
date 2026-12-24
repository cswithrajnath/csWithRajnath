'use client'

import { useEffect, useRef, useState } from 'react'

export interface HandDrawnUnderlineProps {
  className?: string
  immediate?: boolean
}

/**
 * Hand-drawn saffron underline that animates smoothly as if sketched by hand.
 */
export default function HandDrawnUnderline({
  className = '',
  immediate = false,
}: HandDrawnUnderlineProps) {
  const ref = useRef<SVGSVGElement>(null)
  const [drawn, setDrawn] = useState(immediate)

  useEffect(() => {
    if (immediate) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      const frame = window.requestAnimationFrame(() => setDrawn(true))
      return () => window.cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate])

  return (
    <svg
      ref={ref}
      viewBox="0 0 220 14"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none block h-[10px] w-full ${className}`}
    >
      <path
        d="M3 9.5C52 4.2 128 3.6 217 8.4"
        stroke="var(--brand-saffron)"
        strokeWidth="4.2"
        strokeLinecap="round"
        className={`cwr-underline-stroke ${drawn ? 'is-drawn' : ''}`}
      />
    </svg>
  )
}
