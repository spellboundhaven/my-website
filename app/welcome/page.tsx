import Link from 'next/link'
import { cookies } from 'next/headers'
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import {
  WELCOME_AUTH_COOKIE,
  isValidWelcomeAuthToken,
} from '@/lib/welcome-auth'
import WelcomeGate from './WelcomeGate'
import WelcomeGuide from './WelcomeGuide'

export const metadata: Metadata = {
  title: 'Welcome Book | Guest Guide | Spellbound Haven',
  description:
    'Your Spellbound Haven welcome book — check-in details, house tips, Wi-Fi, resort amenities, and everything you need for a smooth Disney vacation stay.',
  robots: {
    index: false,
    follow: false,
  },
}

export default async function WelcomePage() {
  const cookieStore = await cookies()
  const isAuthenticated = isValidWelcomeAuthToken(
    cookieStore.get(WELCOME_AUTH_COOKIE)?.value
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-max pt-4 pb-8 md:pb-12">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-primary-600 hover:text-primary-700 font-medium mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        {isAuthenticated ? <WelcomeGuide /> : <WelcomeGate />}
      </div>
    </div>
  )
}
