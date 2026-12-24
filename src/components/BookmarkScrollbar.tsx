'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

const TRACK_PADDING_Y = 8
const MIN_THUMB_HEIGHT = 48
const NOTCH_DEPTH = 7
const INITIAL_THUMB_HEIGHT = 64

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function buildBookmarkPath(height: number): string {
  const safeHeight = Math.max(MIN_THUMB_HEIGHT, height)
  const yTip = safeHeight - 1.05
  const yApex = Math.max(8, yTip - NOTCH_DEPTH)
  return `M 0.75 3.75 A 3 3 0 0 1 3.75 0.75 L 10.25 0.75 A 3 3 0 0 1 13.25 3.75 L 13.25 ${yTip.toFixed(2)} L 7 ${yApex.toFixed(2)} L 0.75 ${yTip.toFixed(2)} Z`
}

/**
 * Saffron & Ink bookmark-ribbon scrollbar overlay mapped 1:1 to native document scrolling.
 * Activates on desktop viewports (>= 768px) with fine-pointer input and respects forced-colors;
 * falls back cleanly to the native scrollbar on mobile, touch screens, and fallback environments.
 */
export default function BookmarkScrollbar() {
  const pathname = usePathname()
  const railRef = useRef<HTMLDivElement>(null)
  const thumbRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const syncMetricsRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const railEl = railRef.current
    const thumbEl = thumbRef.current
    const svgEl = svgRef.current
    const pathEl = pathRef.current

    if (!railEl || !thumbEl || !svgEl || !pathEl) return

    const root = document.documentElement
    const desktopFineQuery = window.matchMedia(
      '(min-width: 768px) and (hover: hover) and (pointer: fine)'
    )
    const forcedColorsQuery = window.matchMedia('(forced-colors: active)')

    let active = false
    let posRafId = 0
    let metricsRafId = 0
    let isDragging = false
    let dragPointerId = -1
    let dragStartY = 0
    let dragStartThumbY = TRACK_PADDING_Y

    let viewportHeight = 0
    let maxScroll = 0
    let thumbHeight = INITIAL_THUMB_HEIGHT
    let maxThumbTravel = 0
    let currentThumbY = TRACK_PADDING_Y
    let lastRenderedHeight = -1

    const syncPosition = () => {
      if (!active || isDragging || maxScroll <= 1 || maxThumbTravel <= 0) return
      const scrollTop = window.scrollY || root.scrollTop || 0
      const ratio = clamp(scrollTop / maxScroll, 0, 1)
      currentThumbY = TRACK_PADDING_Y + ratio * maxThumbTravel
      thumbEl.style.transform = `translate3d(-50%, ${currentThumbY.toFixed(2)}px, 0)`
    }

    const syncMetrics = () => {
      if (!active) return

      viewportHeight = window.innerHeight
      const scrollHeight = Math.max(
        root.scrollHeight,
        document.body?.scrollHeight ?? 0
      )
      maxScroll = Math.max(0, scrollHeight - viewportHeight)

      const usableTrackHeight = Math.max(0, viewportHeight - TRACK_PADDING_Y * 2)

      if (maxScroll <= 1 || usableTrackHeight <= 0) {
        railEl.dataset.scrollable = 'false'
        if (isDragging) endDrag()
        return
      }

      const proportional = (viewportHeight / scrollHeight) * usableTrackHeight
      thumbHeight = Math.min(
        usableTrackHeight,
        Math.max(MIN_THUMB_HEIGHT, Math.round(proportional))
      )
      maxThumbTravel = Math.max(0, usableTrackHeight - thumbHeight)

      if (thumbHeight !== lastRenderedHeight) {
        lastRenderedHeight = thumbHeight
        thumbEl.style.height = `${thumbHeight}px`
        svgEl.setAttribute('viewBox', `0 0 14 ${thumbHeight}`)
        pathEl.setAttribute('d', buildBookmarkPath(thumbHeight))
      }

      railEl.dataset.scrollable = 'true'
      syncPosition()
    }

    const schedulePosition = () => {
      if (!active || posRafId) return
      posRafId = window.requestAnimationFrame(() => {
        posRafId = 0
        syncPosition()
      })
    }

    const scheduleMetrics = () => {
      if (!active || metricsRafId) return
      metricsRafId = window.requestAnimationFrame(() => {
        metricsRafId = 0
        syncMetrics()
      })
    }

    syncMetricsRef.current = scheduleMetrics

    function endDrag() {
      if (!isDragging) return
      isDragging = false
      delete root.dataset.bookmarkDragging
      if (railEl) {
        railEl.dataset.dragging = 'false'
        if (dragPointerId !== -1) {
          try {
            if (railEl.hasPointerCapture(dragPointerId)) {
              railEl.releasePointerCapture(dragPointerId)
            }
          } catch {}
        }
      }
      dragPointerId = -1
      window.removeEventListener('pointermove', handleDragMove)
      window.removeEventListener('pointerup', endDrag)
      window.removeEventListener('pointercancel', endDrag)
      window.removeEventListener('blur', endDrag)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }

    function handleVisibilityChange() {
      if (document.hidden) endDrag()
    }

    function scrollToThumbY(nextThumbY: number) {
      if (maxScroll <= 1 || maxThumbTravel <= 0) return
      const clampedY = clamp(
        nextThumbY,
        TRACK_PADDING_Y,
        TRACK_PADDING_Y + maxThumbTravel
      )
      const ratio = (clampedY - TRACK_PADDING_Y) / maxThumbTravel
      const targetTop = ratio * maxScroll

      currentThumbY = clampedY
      if (thumbEl) {
        thumbEl.style.transform = `translate3d(-50%, ${clampedY.toFixed(2)}px, 0)`
      }
      window.scrollTo({ top: targetTop, behavior: 'instant' as ScrollBehavior })
    }

    function handleDragMove(event: PointerEvent) {
      if (!isDragging) return
      if ((event.buttons & 1) === 0) {
        endDrag()
        return
      }
      const deltaY = event.clientY - dragStartY
      scrollToThumbY(dragStartThumbY + deltaY)
    }

    const handleRailPointerDown = (event: PointerEvent) => {
      if (
        !active ||
        event.button !== 0 ||
        event.pointerType === 'touch' ||
        maxScroll <= 1
      ) {
        return
      }

      event.preventDefault()

      const targetNode = event.target instanceof Node ? event.target : null
      const hitThumb = targetNode ? thumbEl.contains(targetNode) : false

      if (hitThumb) {
        dragStartY = event.clientY
        dragStartThumbY = currentThumbY
      } else {
        const centeredThumbY = clamp(
          event.clientY - thumbHeight / 2,
          TRACK_PADDING_Y,
          TRACK_PADDING_Y + maxThumbTravel
        )
        scrollToThumbY(centeredThumbY)
        dragStartY = event.clientY
        dragStartThumbY = centeredThumbY
      }

      isDragging = true
      dragPointerId = event.pointerId
      root.dataset.bookmarkDragging = 'true'
      railEl.dataset.dragging = 'true'

      try {
        railEl.setPointerCapture(event.pointerId)
      } catch {}

      window.addEventListener('pointermove', handleDragMove, { passive: true })
      window.addEventListener('pointerup', endDrag)
      window.addEventListener('pointercancel', endDrag)
      window.addEventListener('blur', endDrag)
      document.addEventListener('visibilitychange', handleVisibilityChange)
    }

    let resizeObserver: ResizeObserver | null = null

    const enableScrollbar = () => {
      if (active) return
      active = true
      root.dataset.bookmarkScrollbar = 'active'

      window.addEventListener('scroll', schedulePosition, { passive: true })
      window.addEventListener('resize', scheduleMetrics, { passive: true })
      railEl.addEventListener('pointerdown', handleRailPointerDown)

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(scheduleMetrics)
        resizeObserver.observe(root)
        if (document.body) {
          resizeObserver.observe(document.body)
        }
      }

      document.fonts?.ready.then(scheduleMetrics).catch(() => {})
      syncMetrics()
    }

    const disableScrollbar = () => {
      if (!active && !root.dataset.bookmarkScrollbar) return
      active = false
      endDrag()
      if (posRafId) {
        window.cancelAnimationFrame(posRafId)
        posRafId = 0
      }
      if (metricsRafId) {
        window.cancelAnimationFrame(metricsRafId)
        metricsRafId = 0
      }
      window.removeEventListener('scroll', schedulePosition)
      window.removeEventListener('resize', scheduleMetrics)
      railEl.removeEventListener('pointerdown', handleRailPointerDown)
      resizeObserver?.disconnect()
      resizeObserver = null
      railEl.dataset.scrollable = 'false'
      delete root.dataset.bookmarkScrollbar
      delete root.dataset.bookmarkDragging
    }

    const syncCapability = () => {
      if (desktopFineQuery.matches && !forcedColorsQuery.matches) {
        enableScrollbar()
      } else {
        disableScrollbar()
      }
    }

    syncCapability()
    desktopFineQuery.addEventListener('change', syncCapability)
    forcedColorsQuery.addEventListener('change', syncCapability)

    return () => {
      syncMetricsRef.current = null
      desktopFineQuery.removeEventListener('change', syncCapability)
      forcedColorsQuery.removeEventListener('change', syncCapability)
      disableScrollbar()
    }
  }, [])

  useEffect(() => {
    syncMetricsRef.current?.()
  }, [pathname])

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      data-bookmark-scrollbar
      data-scrollable="false"
      data-dragging="false"
      className="cwr-bookmark-scrollbar"
    >
      <div className="cwr-bookmark-track" />
      <div
        ref={thumbRef}
        data-bookmark-thumb
        className="cwr-bookmark-thumb"
        style={{ height: `${INITIAL_THUMB_HEIGHT}px` }}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 14 ${INITIAL_THUMB_HEIGHT}`}
          preserveAspectRatio="none"
          fill="none"
          className="block h-full w-full"
        >
          <path
            ref={pathRef}
            d={buildBookmarkPath(INITIAL_THUMB_HEIGHT)}
            fill="currentColor"
            stroke="var(--scrollbar-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="nonScalingStroke"
          />
        </svg>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 bottom-[7px] flex flex-col items-center justify-center gap-[3px]"
        >
          <span className="h-[1.5px] w-[6px] rounded-[0.75px] bg-[var(--scrollbar-ink)]" />
          <span className="h-[1.5px] w-[6px] rounded-[0.75px] bg-[var(--scrollbar-ink)]" />
        </span>
      </div>
    </div>
  )
}
