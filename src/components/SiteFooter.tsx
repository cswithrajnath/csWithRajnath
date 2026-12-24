import Link from 'next/link'
import { AUTHOR_NAME, SITE_NAME, TELEGRAM_URL, YOUTUBE_URL } from '@/lib/site'

/** Minimal site footer aligned with the 6xl outer grid. */
export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border bg-header">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-secondary">
          <strong className="font-semibold text-primary">{SITE_NAME}</strong>
          {' · '}
          {AUTHOR_NAME}
        </p>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:gap-x-5"
        >
          <Link
            href="/school"
            className="inline-flex min-h-[44px] items-center font-medium text-link underline underline-offset-4"
          >
            School
          </Link>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center font-medium text-link underline underline-offset-4"
          >
            YouTube
            <span aria-hidden="true" className="cwr-arrow-shift cwr-arrow-ne ml-1 inline-block">
              ↗
            </span>
          </a>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cwr-theme-swap inline-flex min-h-[44px] items-center gap-1.5 font-medium text-link underline underline-offset-4"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/telegram-light.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="cwr-light h-4 w-4 shrink-0"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/telegram-dark.svg"
              alt=""
              width={16}
              height={16}
              aria-hidden="true"
              className="cwr-dark h-4 w-4 shrink-0"
            />
            <span>Telegram</span>
            <span aria-hidden="true" className="cwr-arrow-shift cwr-arrow-ne inline-block">
              ↗
            </span>
          </a>
        </nav>
      </div>
    </footer>
  )
}
