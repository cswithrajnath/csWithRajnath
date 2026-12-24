'use client'

import Link from 'next/link'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type {
  AuthUser,
  ContinueLearningEntry,
  ProfileUpdatePayload,
} from '@/lib/auth'

export interface UserProfileMenuProps {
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

type ActiveDialog =
  | 'none'
  | 'sign-in'
  | 'edit-profile'
  | 'saved-items'
  | 'subscription'

function getInitials(name: string, email: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
  }
  if (parts.length === 1 && parts[0].length > 0) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  const handle = email.split('@')[0]?.trim()
  return handle ? handle.slice(0, 2).toUpperCase() : 'U'
}

function getFirstName(name: string, email: string): string {
  const trimmed = name.trim()
  if (trimmed) {
    return trimmed.split(/\s+/)[0]
  }
  return email.split('@')[0] || 'Account'
}

function UserAvatar({
  name,
  email,
  avatarUrl,
  size,
}: {
  name: string
  email: string
  avatarUrl?: string | null
  size: 'sm' | 'md'
}) {
  const [failed, setFailed] = useState(false)
  const dimClass = size === 'sm' ? 'h-7 w-7 text-[11px]' : 'h-10 w-10 text-sm'

  if (avatarUrl && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={avatarUrl}
        alt=""
        aria-hidden="true"
        onError={() => setFailed(true)}
        className={`${dimClass} shrink-0 rounded-full border border-border object-cover`}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={`${dimClass} inline-flex shrink-0 items-center justify-center rounded-full border border-[rgba(28,24,18,0.16)] bg-[var(--lesson-panel)] font-semibold tracking-tight text-[#1C1812]`}
    >
      {getInitials(name, email)}
    </span>
  )
}

function ChevronDownIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="cwr-profile-chevron shrink-0 text-secondary"
    >
      <path d="M4 6l4 4 4-4" />
    </svg>
  )
}

function PencilIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M11.3 2.7a1.4 1.4 0 0 1 2 2L5.5 12.5 2.5 13.5l1-3 7.8-7.8Z" />
      <path d="M9.8 4.2l2 2" />
    </svg>
  )
}

function SaffronBookmarkRibbonIcon() {
  return (
    <svg
      width="11"
      height="14"
      viewBox="0 0 12 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path
        d="M1.5 2.5A1.5 1.5 0 0 1 3 1h6a1.5 1.5 0 0 1 1.5 1.5V15L6 11.4 1.5 15V2.5Z"
        fill="var(--brand-saffron)"
        stroke="#1C1812"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function RightArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="cwr-dropdown-continue-arrow shrink-0"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  )
}

function BookmarkOutlineIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path d="M3.5 2.75A1.25 1.25 0 0 1 4.75 1.5h6.5a1.25 1.25 0 0 1 1.25 1.25v11.75L8 11.5l-4.5 3V2.75Z" />
    </svg>
  )
}

function CreditCardOutlineIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <rect x="1.5" y="3" width="13" height="10" rx="2" />
      <path d="M1.5 6.5h13" />
      <path d="M4.5 10h2.5" />
    </svg>
  )
}

function GraduationCapOutlineIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path d="M1.5 6L8 2.8 14.5 6 8 9.2 1.5 6Z" />
      <path d="M4 7.5v3.4c0 1.2 1.8 2.3 4 2.3s4-1.1 4-2.3V7.5" />
      <path d="M14.5 6v4" />
    </svg>
  )
}

function MonitorCodeOutlineIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <rect x="1.5" y="2.2" width="13" height="9" rx="1.6" />
      <path d="M5.5 13.8h5M8 11.2v2.6" />
      <path d="M6.2 5.2 4.7 6.7l1.5 1.5M9.8 5.2l1.5 1.5-1.5 1.5" />
    </svg>
  )
}

function LogOutOutlineIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0"
    >
      <path d="M6.2 14H3.5A1.5 1.5 0 0 1 2 12.5v-9A1.5 1.5 0 0 1 3.5 2h2.7" />
      <path d="M10.5 11.2 13.7 8l-3.2-3.2M13.5 8H6" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
    </svg>
  )
}

/**
 * Navbar user entry: displays "Sign In" when logged out, or the compact
 * Profile Bar and dropdown menu when authenticated.
 */
export default function UserProfileMenu({
  user = null,
  continueLearning = null,
  savedItemsHref,
  subscriptionHref,
  onSignIn,
  onSignOut,
  onUpdateProfile,
  onOpenSavedItems,
  onOpenSubscription,
}: UserProfileMenuProps) {
  const menuId = useId()
  const dialogTitleId = useId()
  const nameInputId = useId()
  const avatarInputId = useId()
  const errorId = useId()

  const [open, setOpen] = useState(false)
  const [activeDialog, setActiveDialog] = useState<ActiveDialog>('none')
  const [editName, setEditName] = useState('')
  const [editAvatarUrl, setEditAvatarUrl] = useState('')
  const [editError, setEditError] = useState<string | null>(null)
  const [editNotice, setEditNotice] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const wrapRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const signInBtnRef = useRef<HTMLButtonElement>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const dialogInputRef = useRef<HTMLInputElement>(null)
  const dialogCloseRef = useRef<HTMLButtonElement>(null)

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false)
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus())
    }
  }, [])

  const closeDialog = useCallback(() => {
    setActiveDialog('none')
    setEditError(null)
    setEditNotice(null)
    requestAnimationFrame(() => {
      if (user) {
        triggerRef.current?.focus()
      } else {
        signInBtnRef.current?.focus()
      }
    })
  }, [user])

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) {
        closeMenu(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu(true)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, closeMenu])

  useEffect(() => {
    if (activeDialog === 'none') return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeDialog()
      }
    }

    const focusTimer = requestAnimationFrame(() => {
      if (activeDialog === 'edit-profile') {
        dialogInputRef.current?.focus()
      } else {
        dialogCloseRef.current?.focus()
      }
    })

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      cancelAnimationFrame(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeDialog, closeDialog])

  const focusMenuAction = (index: number) => {
    const actions = dropdownRef.current?.querySelectorAll<HTMLElement>(
      '[data-dropdown-action="true"]',
    )
    if (!actions || actions.length === 0) return
    const wrapped = (index + actions.length) % actions.length
    actions[wrapped]?.focus()
  }

  const handleDropdownKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const actions = Array.from(
      dropdownRef.current?.querySelectorAll<HTMLElement>(
        '[data-dropdown-action="true"]',
      ) ?? [],
    )
    if (actions.length === 0) return

    const currentIndex = actions.indexOf(document.activeElement as HTMLElement)

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      focusMenuAction(currentIndex === -1 ? 0 : currentIndex + 1)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      focusMenuAction(
        currentIndex === -1 ? actions.length - 1 : currentIndex - 1,
      )
    } else if (event.key === 'Home') {
      event.preventDefault()
      focusMenuAction(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      focusMenuAction(actions.length - 1)
    }
  }

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (event.key === 'ArrowDown' && !open) {
      event.preventDefault()
      setOpen(true)
      requestAnimationFrame(() => focusMenuAction(0))
    }
  }

  const handleSignInClick = () => {
    if (onSignIn) {
      onSignIn()
      return
    }
    setActiveDialog('sign-in')
  }

  const handleOpenEditProfile = () => {
    if (!user) return
    setEditName(user.name)
    setEditAvatarUrl(user.avatarUrl ?? '')
    setEditError(null)
    setEditNotice(null)
    setOpen(false)
    setActiveDialog('edit-profile')
  }

  const handleEditSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const trimmedName = editName.trim()
    if (!trimmedName) {
      setEditError('Please enter your display name.')
      dialogInputRef.current?.focus()
      return
    }

    setEditError(null)

    if (!onUpdateProfile) {
      setEditNotice(
        'Profile persistence requires backend authentication setup before changes can be saved.',
      )
      return
    }

    setSaving(true)
    try {
      await onUpdateProfile({
        name: trimmedName,
        avatarUrl: editAvatarUrl.trim() || undefined,
      })
      closeDialog()
    } catch {
      setEditError('Could not save profile changes. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleSavedItemsClick = () => {
    closeMenu(false)
    if (onOpenSavedItems) {
      onOpenSavedItems()
      return
    }
    setActiveDialog('saved-items')
  }

  const handleSubscriptionClick = () => {
    closeMenu(false)
    if (onOpenSubscription) {
      onOpenSubscription()
      return
    }
    setActiveDialog('subscription')
  }

  const handleSignOutClick = async () => {
    closeMenu(false)
    if (onSignOut) {
      await onSignOut()
    }
  }

  const continueHref = continueLearning?.href || '/#start-heading'
  const continueTitle = continueLearning?.title || 'Start learning'

  return (
    <>
      {user ? (
        <div
          ref={wrapRef}
          className="cwr-profile-wrap"
          onBlur={(event) => {
            if (
              open &&
              event.relatedTarget &&
              !wrapRef.current?.contains(event.relatedTarget as Node)
            ) {
              setOpen(false)
            }
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={`${user.name} account menu`}
            onClick={() => setOpen((prev) => !prev)}
            onKeyDown={handleTriggerKeyDown}
            className="cwr-profile-trigger"
          >
            <UserAvatar
              key={user.avatarUrl ?? 'initials'}
              name={user.name}
              email={user.email}
              avatarUrl={user.avatarUrl}
              size="sm"
            />
            <span className="hidden max-w-[104px] truncate text-[14px] font-medium text-primary sm:inline">
              {getFirstName(user.name, user.email)}
            </span>
            <ChevronDownIcon />
          </button>

          {open && (
            <div
              ref={dropdownRef}
              id={menuId}
              role="menu"
              aria-label="Account menu"
              onKeyDown={handleDropdownKeyDown}
              className="cwr-profile-dropdown"
            >
              {/* 1. Profile Header */}
              <div className="cwr-dropdown-header">
                <UserAvatar
                  key={user.avatarUrl ?? 'initials-lg'}
                  name={user.name}
                  email={user.email}
                  avatarUrl={user.avatarUrl}
                  size="md"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-semibold leading-tight text-primary">
                    {user.name}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] leading-tight text-secondary">
                    {user.email}
                  </p>
                </div>
                <button
                  type="button"
                  data-dropdown-action="true"
                  onClick={handleOpenEditProfile}
                  aria-label="Edit profile"
                  className="cwr-dropdown-edit-btn"
                >
                  <PencilIcon />
                </button>
              </div>

              {/* 2. Continue Learning */}
              <Link
                href={continueHref}
                role="menuitem"
                data-dropdown-action="true"
                onClick={() => closeMenu(false)}
                className="cwr-dropdown-continue"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-link">
                  <SaffronBookmarkRibbonIcon />
                  <span>Continue learning</span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2 text-[13px] font-semibold text-primary">
                  <span className="truncate">{continueTitle}</span>
                  <RightArrowIcon />
                </div>
              </Link>

              {/* 3. Menu Items Group 1 */}
              <div className="cwr-dropdown-group">
                {savedItemsHref ? (
                  <Link
                    href={savedItemsHref}
                    role="menuitem"
                    data-dropdown-action="true"
                    onClick={() => closeMenu(false)}
                    className="cwr-dropdown-item"
                  >
                    <BookmarkOutlineIcon />
                    <span>Saved Items</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    data-dropdown-action="true"
                    onClick={handleSavedItemsClick}
                    className="cwr-dropdown-item"
                  >
                    <BookmarkOutlineIcon />
                    <span>Saved Items</span>
                  </button>
                )}

                {subscriptionHref ? (
                  <Link
                    href={subscriptionHref}
                    role="menuitem"
                    data-dropdown-action="true"
                    onClick={() => closeMenu(false)}
                    className="cwr-dropdown-item"
                  >
                    <CreditCardOutlineIcon />
                    <span>Subscription</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    role="menuitem"
                    data-dropdown-action="true"
                    onClick={handleSubscriptionClick}
                    className="cwr-dropdown-item"
                  >
                    <CreditCardOutlineIcon />
                    <span>Subscription</span>
                  </button>
                )}
              </div>

              <div role="separator" className="cwr-dropdown-divider" />

              {/* 4. Menu Items Group 2 */}
              <div className="cwr-dropdown-group">
                <Link
                  href="/school"
                  role="menuitem"
                  data-dropdown-action="true"
                  onClick={() => closeMenu(false)}
                  className="cwr-dropdown-item"
                >
                  <GraduationCapOutlineIcon />
                  <span>School</span>
                </Link>

                <div
                  role="menuitem"
                  aria-disabled="true"
                  className="cwr-dropdown-item cwr-dropdown-item-disabled"
                >
                  <MonitorCodeOutlineIcon />
                  <span className="flex-1">Beyond School</span>
                  <span className="text-[11px] font-medium text-secondary">
                    Coming soon
                  </span>
                </div>
              </div>

              <div role="separator" className="cwr-dropdown-divider" />

              {/* 5. Sign Out (always last) */}
              <div className="cwr-dropdown-group">
                <button
                  type="button"
                  role="menuitem"
                  data-dropdown-action="true"
                  onClick={handleSignOutClick}
                  className="cwr-dropdown-item cwr-dropdown-signout"
                >
                  <LogOutOutlineIcon />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <button
          ref={signInBtnRef}
          type="button"
          onClick={handleSignInClick}
          className="cwr-primary cwr-signin-btn"
        >
          Sign In
        </button>
      )}

      {activeDialog !== 'none' &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="cwr-modal-backdrop"
            onPointerDown={(event) => {
              if (event.target === event.currentTarget) {
                closeDialog()
              }
            }}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={dialogTitleId}
              className="cwr-modal-card"
            >
              <div className="flex items-start justify-between gap-3">
                <h2
                  id={dialogTitleId}
                  className="text-lg font-bold tracking-tight text-primary"
                >
                  {activeDialog === 'sign-in' && 'Sign in is coming soon'}
                  {activeDialog === 'edit-profile' && 'Edit profile'}
                  {activeDialog === 'saved-items' && 'Saved Items'}
                  {activeDialog === 'subscription' && 'Subscription'}
                </h2>
                <button
                  ref={dialogCloseRef}
                  type="button"
                  onClick={closeDialog}
                  aria-label="Close dialog"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-secondary transition-colors hover:bg-surface-alt hover:text-primary"
                >
                  <CloseIcon />
                </button>
              </div>

              {activeDialog === 'sign-in' && (
                <>
                  <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                    Learner accounts and authentication are not connected yet.
                    All Class 11 and Class 12 CBSE Computer Science lessons
                    remain publicly accessible while we build this out.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href="/school"
                      onClick={closeDialog}
                      className="cwr-primary"
                    >
                      Explore School
                    </Link>
                    <button
                      type="button"
                      onClick={closeDialog}
                      className="cwr-secondary"
                    >
                      Close
                    </button>
                  </div>
                </>
              )}

              {activeDialog === 'edit-profile' && user && (
                <form onSubmit={handleEditSubmit} noValidate className="mt-4">
                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor={nameInputId}
                        className="block text-xs font-semibold text-primary"
                      >
                        Full name
                      </label>
                      <input
                        ref={dialogInputRef}
                        id={nameInputId}
                        type="text"
                        value={editName}
                        onChange={(event) => setEditName(event.target.value)}
                        aria-invalid={Boolean(editError)}
                        aria-describedby={editError ? errorId : undefined}
                        className="cwr-field-input mt-1.5"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={avatarInputId}
                        className="block text-xs font-semibold text-primary"
                      >
                        Profile image URL
                      </label>
                      <input
                        id={avatarInputId}
                        type="url"
                        value={editAvatarUrl}
                        onChange={(event) =>
                          setEditAvatarUrl(event.target.value)
                        }
                        placeholder="https://"
                        className="cwr-field-input mt-1.5"
                      />
                    </div>

                    {editError && (
                      <p
                        id={errorId}
                        role="alert"
                        className="text-xs font-medium text-status-error"
                      >
                        {editError}
                      </p>
                    )}

                    {editNotice && (
                      <p
                        role="status"
                        className="text-xs font-medium text-status-warning"
                      >
                        {editNotice}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={saving}
                      className="cwr-primary"
                    >
                      {saving ? 'Saving...' : 'Save changes'}
                    </button>
                    <button
                      type="button"
                      onClick={closeDialog}
                      className="cwr-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {activeDialog === 'saved-items' && (
                <>
                  <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                    Bookmarked lessons and saved resources will appear here once
                    account storage is connected.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <Link
                      href="/school"
                      onClick={closeDialog}
                      className="cwr-primary"
                    >
                      Browse lessons
                    </Link>
                    <button
                      type="button"
                      onClick={closeDialog}
                      className="cwr-secondary"
                    >
                      Close
                    </button>
                  </div>
                </>
              )}

              {activeDialog === 'subscription' && (
                <>
                  <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                    Subscription management is not configured yet. Current
                    School lessons are openly available without an active
                    subscription.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={closeDialog}
                      className="cwr-secondary"
                    >
                      Close
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
