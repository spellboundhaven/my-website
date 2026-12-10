import Link from 'next/link'
import { cookies } from 'next/headers'
import { ArrowLeft, Download, ExternalLink } from 'lucide-react'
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
        {!isAuthenticated ? (
          <WelcomeGate />
        ) : (
          <>
            <div className="max-w-4xl mx-auto text-center mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
                Welcome Book
              </h1>
              <p className="text-gray-600 text-lg mb-6">
                Everything you need for a smooth stay at Spellbound Haven — check-in,
                house tips, Wi-Fi, and more.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={WELCOME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors"
                >
                  Open in new tab
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={WELCOME_PDF_URL}
                  download="Spellbound-Haven-Welcome-Book.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 rounded-lg font-medium transition-colors"
                >
                  Download PDF
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="overflow-hidden rounded-lg shadow-md border border-gray-200 bg-white">
                <iframe
                  title="Spellbound Haven Welcome Book"
                  src={`${WELCOME_PDF_URL}#view=FitH`}
                  className="w-full h-[75vh] min-h-[560px] border-0"
                />
              </div>
              <p className="mt-4 text-center text-sm text-gray-500">
                Having trouble viewing on mobile?{' '}
                <a
                  href={WELCOME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 underline"
                >
                  Open or download the PDF
                </a>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
