export const WELCOME_AUTH_COOKIE = 'welcome_book_auth'

export function getWelcomeBookPassword(): string {
  return process.env.WELCOME_BOOK_PASSWORD || 'Stay-Magical-23'
}

/** Opaque cookie value set after a successful password check (server-only). */
export function getWelcomeAuthToken(): string {
  return process.env.WELCOME_BOOK_TOKEN || 'spellbound-welcome-authenticated'
}

export function isValidWelcomePassword(password: string): boolean {
  return password === getWelcomeBookPassword()
}

export function isValidWelcomeAuthToken(token: string | undefined): boolean {
  return !!token && token === getWelcomeAuthToken()
}
