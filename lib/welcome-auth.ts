export const WELCOME_AUTH_COOKIE = 'welcome_book_auth'

const DEFAULT_WELCOME_PASSWORD = 'Stay-Magical-23'

export function getWelcomeBookPassword(): string {
  const fromEnv = process.env.WELCOME_BOOK_PASSWORD?.trim()
  return fromEnv || DEFAULT_WELCOME_PASSWORD
}

/** Opaque cookie value set after a successful password check (server-only). */
export function getWelcomeAuthToken(): string {
  return process.env.WELCOME_BOOK_TOKEN?.trim() || 'spellbound-welcome-authenticated'
}

export function isValidWelcomePassword(password: string): boolean {
  const input = password.trim()
  if (!input) return false

  const expected = getWelcomeBookPassword()
  if (input === expected) return true

  // Accept common variants of the default password (hyphens / no hyphens)
  if (expected === DEFAULT_WELCOME_PASSWORD) {
    const normalizedInput = input.replace(/-/g, '')
    const normalizedExpected = DEFAULT_WELCOME_PASSWORD.replace(/-/g, '')
    if (normalizedInput === normalizedExpected) return true
  }

  return false
}

export function isValidWelcomeAuthToken(token: string | undefined): boolean {
  return !!token && token === getWelcomeAuthToken()
}
