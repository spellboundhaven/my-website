import { NextRequest, NextResponse } from 'next/server'
import {
  WELCOME_AUTH_COOKIE,
  isValidWelcomeAuthToken,
} from '@/lib/welcome-auth'

export function middleware(request: NextRequest) {
  const token = request.cookies.get(WELCOME_AUTH_COOKIE)?.value

  if (!isValidWelcomeAuthToken(token)) {
    return NextResponse.redirect(new URL('/welcome', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/welcome-book.pdf'],
}
