'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { TELEGRAM_URL } from '@/lib/site'

const ANNOUNCEMENT_DISMISS_KEY = 'cwr_telegram_announcement_dismissed'
const ANNOUNCEMENT_DISMISS_EVENT = 'cwr-announcement-dismiss-change'

function subscribeAnnouncementDismiss(callback: () => void) {
  window.addEventListener(ANNOUNCEMENT_DISMISS_EVENT, callback)
  return () => window.removeEventListener(ANNOUNCEMENT_DISMISS_EVENT, callback)
}

function getAnnouncementDismissedSnapshot() {
  try {
    return window.sessionStorage.getItem(ANNOUNCEMENT_DISMISS_KEY) === '1'
  } catch {
    return false
  }
}

function getServerAnnouncementSnapshot() {
  return false
}

/**
 * Slim homepage-only Telegram announcement strip directly beneath the sticky navbar.
 * Uses normal document flow, aligns its close control to the max-w-6xl content edge,
 * and remembers dismissal per browser session via sessionStorage.
 */
export default function TelegramAnnouncementBar() {
  const dismissed = useSyncExternalStore(
    subscribeAnnouncementDismiss,
    getAnnouncementDismissedSnapshot,
    getServerAnnouncementSnapshot,
  )
  const [isCollapsing, setIsCollapsing] = useState(false)

  useEffect(() => {
    if (!isCollapsing) return
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(
      () => {
        window.dispatchEvent(new Event(ANNOUNCEMENT_DISMISS_EVENT))
        setIsCollapsing(false)
      },
      reduced ? 10 : 220,
    )
    return () => window.clearTimeout(timer)
  }, [isCollapsing])

  if (dismissed && !isCollapsing) {
    return null
  }

  const handleDismiss = () => {
    try {
      window.sessionStorage.setItem(ANNOUNCEMENT_DISMISS_KEY, '1')
    } catch {
      // Collapse cleanly in memory even when sessionStorage is blocked.
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      window.dispatchEvent(new Event(ANNOUNCEMENT_DISMISS_EVENT))
      return
    }
    setIsCollapsing(true)
  }

  const finishCollapse = () => {
    if (!isCollapsing) return
    window.dispatchEvent(new Event(ANNOUNCEMENT_DISMISS_EVENT))
    setIsCollapsing(false)
  }

  return (
    <div
      className={`cwr-announcement-wrap${isCollapsing ? ' cwr-announcement-collapsing' : ''}`}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget) {
          finishCollapse()
        }
      }}
    >
      <div
        role="region"
        aria-label="Community announcement"
        className="cwr-announcement-bar"
      >
        <div className="cwr-announcement-inner cwr-theme-swap">
          <span aria-hidden="true" className="cwr-announcement-spacer" />

          <div className="cwr-announcement-content">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/telegram-mark.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="cwr-light h-4 w-4 shrink-0"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/telegram-saffron.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="cwr-dark h-4 w-4 shrink-0"
            />
            <span>Be part of our learning community.</span>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cwr-announcement-link"
            >
              <span>Join Telegram</span>
              <span
                aria-hidden="true"
                className="cwr-announcement-arrow inline-block"
              >
                ↗
              </span>
            </a>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss announcement"
            className="cwr-announcement-close"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M3 3l8 8M11 3l-8 8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
