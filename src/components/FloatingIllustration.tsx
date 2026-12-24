'use client'

import type { ReactNode } from 'react'
import { useEffect, useRef, useState } from 'react'

export interface FloatingIllustrationProps {
  children: ReactNode
  className?: string
  /** Enables up to 5px mouse-reactive parallax on fine-pointer devices. */
  parallax?: boolean
  /** Reveals smoothly when entering the viewport (omit on above-the-fold hero). */
  reveal?: boolean
  /** Enables gentle tilt & spring-back on hover. */
  hoverTilt?: boolean
}

/**
 * Wraps illustrations with optional subtle mouse parallax (max 5px),
 * gentle viewport reveal, or spring hover tilt, honoring reduced motion.
 */
export default function FloatingIllustration({
  children,
  className = '',
  parallax = false,
  reveal = false,
  hoverTilt = false,
}: FloatingIllustrationProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(!reveal)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (!reveal) return
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      const frame = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [reveal])

  useEffect(() => {
    if (!parallax) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    let frame = 0

    const handleMove = (event: MouseEvent) => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const nx = (event.clientX / window.innerWidth - 0.5) * 2
        // Horizontal-only displacement (max 5px) keeps the shirt flush with the hero bottom edge.
        const x = Math.max(-5, Math.min(5, nx * 5))
        setOffset({ x, y: 0 })
      })
    }

    const handleLeave = () => {
      if (frame) window.cancelAnimationFrame(frame)
      setOffset({ x: 0, y: 0 })
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [parallax])

  const parallaxStyle =
    parallax && (offset.x !== 0 || offset.y !== 0)
      ? {
          transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
          transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
        }
      : parallax
        ? {
            transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)',
          }
        : undefined

  return (
    <div
      ref={containerRef}
      style={parallaxStyle}
      className={`${reveal ? `cwr-reveal ${visible ? 'is-visible' : ''}` : ''} ${
        hoverTilt ? 'cwr-illustration-tilt' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
