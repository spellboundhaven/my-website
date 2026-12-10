import Link from 'next/link'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import {
  WELCOME_AUTH_COOKIE,
  isValidWelcomeAuthToken,
} from '@/lib/welcome-auth'
import WelcomeGate from './WelcomeGate'

export const metadata: Metadata = {
  title: 'Welcome Book | Guest Guide | Spellbound Haven',
  description:
    'Your Spellbound Haven welcome book — check-in details, house tips, Wi-Fi, resort amenities, and everything you need for a smooth Disney vacation stay.',
  robots: {
    index: false,
    follow: false,
  },
}

const WELCOME_PDF_URL = '/welcome-book.pdf'

export default async function WelcomePage() {
  const cookieStore = await cookies()
  const isAuthenticated = isValidWelcomeAuthToken(
    cookieStore.get(WELCOME_AUTH_COOKIE)?.value
  )

  if (isAuthenticated) {
    redirect(WELCOME_PDF_URL)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="container-max py-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>
        </div>
      </div>

      <div className="container-max py-10 md:py-12">
        <WelcomeGate />
      </div>
    </div>
  )
}
