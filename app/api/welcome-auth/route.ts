import { NextRequest, NextResponse } from 'next/server'
import {
  WELCOME_AUTH_COOKIE,
  getWelcomeAuthToken,
  isValidWelcomePassword,
} from '@/lib/welcome-auth'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const password = typeof body.password === 'string' ? body.password.trim() : ''

    if (!isValidWelcomePassword(password)) {
      return NextResponse.json(
        { success: false, error: 'Incorrect password. Use the guest password from your check-in message (with hyphens).' },
        { status: 401 }
      )
    }

    const response = NextResponse.json({ success: true })
    response.cookies.set(WELCOME_AUTH_COOKIE, getWelcomeAuthToken(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 30, // 30 days
    })
    return response
  } catch (error) {
    console.error('Welcome auth error:', error)
    return NextResponse.json({ success: false, error: 'Authentication failed' }, { status: 500 })
  }
}
