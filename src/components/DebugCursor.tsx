'use client'

import { useEffect, useRef } from 'react'
import { DebugLadybug } from './DebugLadybug'

const INTERACTIVE_SELECTOR =
  'a, button, summary, select, label[for], [role="button"], input[type="checkbox"], input[type="radio"], input[type="submit"], input[type="button"]'

const NATIVE_CURSOR_SELECTOR =
  'p, h1, h2, h3, h4, h5, h6, pre, code, blockquote, li, textarea, [contenteditable="true"], [draggable="true"], :disabled, [aria-disabled="true"], input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"])'

const SPECIALISED_COMPUTED_CURSORS = new Set([
  'col-resize',
  'row-resize',
  'n-resize',
  'e-resize',
  's-resize',
  'w-resize',
  'ne-resize',
  'nw-resize',
  'se-resize',
  'sw-resize',
  'ew-resize',
  'ns-resize',
  'nesw-resize',
  'nwse-resize',
  'all-scroll',
  'grab',
  'grabbing',
  'move',
  'copy',
  'wait',
  'progress',
  'crosshair',
  'zoom-in',
  'zoom-out',
])

// Midpoint between the upper-left antennae tips on the 30x30 rotated DebugLadybug.
const HOTSPOT_X = 8
const HOTSPOT_Y = 7

/**
 * Custom GPU-tracked Debug ladybug cursor for fine-pointer desktop devices.
 * Restores native cursors automatically on touch screens, text selection, inputs,
 * disabled elements, dragging/resizing, or if initialization fails.
 */
export default function DebugCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const rippleRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const root = document.documentElement

    if (!finePointer.matches) {
      delete root.dataset.debugCursor
      return
    }

    const cursorEl = cursorRef.current
    if (!cursorEl) {
      delete root.dataset.debugCursor
      return
    }

    let rafId = 0
    let active = false
    let isVisible = false
    let posX = -100
    let posY = -100
    let lastTarget: Element | null = null
    let isDown = false
    let currentHoverState: 'default' | 'hover' | 'native' | 'special' = 'default'

    const disableCustomCursor = () => {
      active = false
      isVisible = false
      delete root.dataset.debugCursor
      cursorEl.style.opacity = '0'
    }

    const resolveTargetMode = (
      target: Element | null
    ): 'default' | 'hover' | 'native' | 'special' => {
      if (root.dataset.bookmarkDragging === 'true') {
        return 'special'
      }

      if (!target) return 'default'

      if (target.closest(':disabled, [aria-disabled="true"]')) {
        return 'native'
      }

      const selection = window.getSelection()
      if (selection && !selection.isCollapsed && selection.type === 'Range') {
        return 'native'
      }

      if (target.closest(INTERACTIVE_SELECTOR)) {
        return 'hover'
      }

      if (target.closest(NATIVE_CURSOR_SELECTOR)) {
        return 'native'
      }

      const computed = window.getComputedStyle(target).cursor
      if (computed === 'text' || computed === 'vertical-text') {
        return 'native'
      }
      if (SPECIALISED_COMPUTED_CURSORS.has(computed)) {
        return 'special'
      }

      return 'default'
    }

    const syncMode = (mode: 'default' | 'hover' | 'native' | 'special') => {
      currentHoverState = mode
      if (mode === 'special') {
        cursorEl.style.opacity = '0'
        root.dataset.debugCursor = 'special'
      } else if (mode === 'native') {
        cursorEl.style.opacity = '0'
        root.dataset.debugCursor = 'active'
      } else {
        root.dataset.debugCursor = 'active'
        cursorEl.style.opacity = '1'
        cursorEl.dataset.hover = mode === 'hover' ? 'true' : 'false'
      }
    }

    const applyFrame = () => {
      rafId = 0
      if (!active || !isVisible) return

      cursorEl.style.transform = `translate3d(${posX - HOTSPOT_X}px, ${posY - HOTSPOT_Y}px, 0)`

      const nextMode = resolveTargetMode(lastTarget)
      if (nextMode !== currentHoverState) {
        syncMode(nextMode)
      }
    }

    const scheduleFrame = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyFrame)
      }
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        disableCustomCursor()
        return
      }

      posX = event.clientX
      posY = event.clientY
      lastTarget =
        event.target instanceof Element
          ? event.target
          : document.elementFromPoint(posX, posY)

      if (!active) {
        active = true
      }

      if (!isVisible) {
        isVisible = true
        syncMode(resolveTargetMode(lastTarget))
        cursorEl.style.transform = `translate3d(${posX - HOTSPOT_X}px, ${posY - HOTSPOT_Y}px, 0)`
      }

      scheduleFrame()
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        disableCustomCursor()
        return
      }
      if (
        root.dataset.bookmarkDragging === 'true' ||
        (event.target instanceof Element &&
          event.target.closest('[data-bookmark-scrollbar]'))
      ) {
        isDown = false
        cursorEl.dataset.pressed = 'false'
        syncMode('special')
        return
      }
      if (
        !active ||
        currentHoverState === 'native' ||
        currentHoverState === 'special'
      ) {
        return
      }

      isDown = true
      cursorEl.dataset.pressed = 'true'

      const rippleEl = rippleRef.current
      if (
        rippleEl &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        rippleEl.style.left = `${event.clientX}px`
        rippleEl.style.top = `${event.clientY}px`
        rippleEl.classList.remove('is-active')
        void rippleEl.offsetWidth
        rippleEl.classList.add('is-active')
      }
    }

    const handlePointerUp = () => {
      if (isDown) {
        isDown = false
        cursorEl.dataset.pressed = 'false'
      }
      if (active && currentHoverState === 'special') {
        lastTarget = document.elementFromPoint(posX, posY)
        scheduleFrame()
      }
    }

    const handleMouseLeave = () => {
      isVisible = false
      cursorEl.style.opacity = '0'
      handlePointerUp()
    }

    const handlePointerMediaChange = () => {
      if (!finePointer.matches) {
        disableCustomCursor()
      }
    }

    try {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('pointerdown', handlePointerDown, { passive: true })
      window.addEventListener('pointerup', handlePointerUp, { passive: true })
      window.addEventListener('pointercancel', handlePointerUp, { passive: true })
      document.addEventListener('mouseleave', handleMouseLeave)
      window.addEventListener('blur', handleMouseLeave)
      finePointer.addEventListener('change', handlePointerMediaChange)
    } catch {
      disableCustomCursor()
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('blur', handleMouseLeave)
      finePointer.removeEventListener('change', handlePointerMediaChange)
      delete root.dataset.debugCursor
    }
  }, [])

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        data-hover="false"
        data-pressed="false"
        className="cwr-debug-cursor pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 will-change-transform"
      >
        <div className="cwr-debug-cursor-scale">
          <DebugLadybug size={30} />
        </div>
      </div>
      <span
        ref={rippleRef}
        aria-hidden="true"
        className="cwr-click-ripple pointer-events-none fixed z-[9998]"
      />
    </>
  )
}
