'use client'

import { useEffect, useRef, useState } from 'react'
import SketchArrow from './SketchArrow'

const LOOP_VALUES = [0, 1, 2] as const

/**
 * Interactive Python loop notebook widget tied to "Break That Loop."
 * Sequentially reveals output boxes 0, 1, 2 when Run is clicked.
 */
export default function InteractiveCodeExample() {
  const [visibleCount, setVisibleCount] = useState(0)
  const [running, setRunning] = useState(false)
  const timersRef = useRef<number[]>([])

  function clearTimers() {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }

  useEffect(() => clearTimers, [])

  function handleRun() {
    clearTimers()

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion) {
      setVisibleCount(LOOP_VALUES.length)
      setRunning(false)
      return
    }

    setVisibleCount(0)
    setRunning(true)

    LOOP_VALUES.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setVisibleCount(idx + 1)
        if (idx === LOOP_VALUES.length - 1) {
          setRunning(false)
        }
      }, 150 + idx * 220)
      timersRef.current.push(id)
    })
  }

  function handleReset() {
    clearTimers()
    setRunning(false)
    setVisibleCount(0)
  }

  return (
    <section
      aria-labelledby="loop-example-heading"
      className="mt-8 rounded-md border border-border bg-surface p-6 sm:p-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-link">
            Notebook example
          </p>
          <h2
            id="loop-example-heading"
            className="mt-1 text-base font-bold tracking-tight text-primary sm:text-lg"
          >
            Trace a simple loop
          </h2>
          <p className="mt-2 max-w-[54ch] text-xs leading-relaxed text-secondary sm:text-sm">
            See each pass execute step by step before breaking out of the loop.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleRun}
              className="cwr-primary group gap-2"
            >
              <span>{visibleCount === LOOP_VALUES.length ? 'Run again' : 'Run'}</span>
              <SketchArrow />
            </button>

            {visibleCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="cwr-secondary inline-flex min-h-[44px] items-center justify-center rounded-sm border border-control bg-surface px-4 text-sm font-semibold text-primary hover:bg-surface-alt"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="rounded-md border border-border bg-surface-alt p-4">
            <pre className="overflow-x-auto font-mono text-sm leading-6 text-primary">
              <code>
                <span className="font-semibold text-link">for</span> i{' '}
                <span className="font-semibold text-link">in</span>{' '}
                <span>range</span>(3):
                {'\n    '}
                <span>print</span>(i)
              </code>
            </pre>

            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-3">
              <span className="font-mono text-xs font-semibold text-secondary">
                Output:
              </span>

              <div
                aria-live="polite"
                aria-atomic="true"
                className="flex min-h-[40px] items-center gap-2"
              >
                {visibleCount === 0 && !running ? (
                  <span className="font-mono text-xs text-secondary">
                    Click Run to see values
                  </span>
                ) : (
                  LOOP_VALUES.slice(0, visibleCount).map((value, index) => {
                    const isActiveStep =
                      running && index === visibleCount - 1

                    return (
                      <span
                        key={value}
                        className={`cwr-output-box font-mono-nums inline-flex h-10 w-10 items-center justify-center rounded-sm border-2 text-base font-bold ${
                          isActiveStep
                            ? 'border-primary bg-lesson-active text-lesson-active-text'
                            : 'border-control bg-lesson-bar text-lesson-ink'
                        }`}
                      >
                        {value}
                      </span>
                    )
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
