'use client'

import { FormEvent, useState } from 'react'
import { Lock } from 'lucide-react'

export default function WelcomeGate() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/welcome-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await response.json()

      if (!response.ok || !data.success) {
        setError(data.error || 'Incorrect password')
        setLoading(false)
        return
      }

      // Native browser PDF view (same as opening /welcome-book.pdf directly)
      window.location.assign('/welcome-book.pdf')
    } catch {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 font-serif mb-2">
          Welcome Book
        </h1>
        <p className="text-gray-600 text-sm mb-6">
          Enter the guest password from your check-in message to view the guide.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div>
            <label htmlFor="welcome-password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="welcome-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Enter password"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !password}
            className="w-full px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium transition-colors disabled:bg-gray-400"
          >
            {loading ? 'Checking...' : 'Unlock Welcome Book'}
          </button>
        </form>
      </div>
    </div>
  )
}
