export interface AuthUser {
  id: string
  name: string
  email: string
  avatarUrl?: string | null
}

export interface ContinueLearningEntry {
  title: string
  href: string
}

export interface ProfileUpdatePayload {
  name: string
  avatarUrl?: string
}
