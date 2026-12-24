'use client'

import { THEME_STORAGE_KEY } from '@/lib/site'
import type {
  AuthUser,
  ContinueLearningEntry,
  ProfileUpdatePayload,
} from '@/lib/auth'
import { CSwithRajnathLogo } from './CSwithRajnathLogo'
import UserProfileMenu from './UserProfileMenu'

export type NavbarProps = {
  homeHref?: string
  onToggleTheme?: () => void
  user?: AuthUser | null
  continueLearning?: ContinueLearningEntry | null
  savedItemsHref?: string
  subscriptionHref?: string
  onSignIn?: () => void
  onSignOut?: () => void | Promise<void>
  onUpdateProfile?: (payload: ProfileUpdatePayload) => void | Promise<void>
  onOpenSavedItems?: () => void
  onOpenSubscription?: () => void
}

/**
 * Minimal sticky CSwithRajnath navbar: full wordmark left, theme toggle and
 * user profile menu (or Sign In action) right.
 */
export function Navbar({
  homeHref = '/',
  onToggleTheme,
  user = null,
  continueLearning = null,
  savedItemsHref,
  subscriptionHref,
  onSignIn,
  onSignOut,
  onUpdateProfile,
  onOpenSavedItems,
  onOpenSubscription,
}: NavbarProps) {
  function toggleTheme() {
    const next =
      document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Theme still flips in memory when storage is blocked.
    }
  }

  return (
    <header className="cwr-header">
      <div className="cwr-bar">
        <CSwithRajnathLogo href={homeHref} />
        <div className="cwr-actions">
          <button
            type="button"
            className="cwr-btn cwr-theme"
            onClick={onToggleTheme ?? toggleTheme}
            aria-label="Switch between light and dark themes"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="cwr-light"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
              className="cwr-dark"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
            </svg>
          </button>

          <UserProfileMenu
            user={user}
            continueLearning={continueLearning}
            savedItemsHref={savedItemsHref}
            subscriptionHref={subscriptionHref}
            onSignIn={onSignIn}
            onSignOut={onSignOut}
            onUpdateProfile={onUpdateProfile}
            onOpenSavedItems={onOpenSavedItems}
            onOpenSubscription={onOpenSubscription}
          />
        </div>
      </div>
    </header>
  )
}
