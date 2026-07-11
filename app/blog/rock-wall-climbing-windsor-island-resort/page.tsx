import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'New Rock Wall Climbing at Windsor Island Resort Clubhouse | Spellbound Haven',
  description: 'Windsor Island Resort just added a new rock wall climbing attraction at the clubhouse. Get day pass pricing, what is included, and tips for families staying nearby.',
  keywords: 'Windsor Island Resort rock wall, Windsor Island climbing wall, Windsor Island Resort clubhouse, Orlando resort amenities, family activities Windsor Island Resort',
}

export default function RockWallClimbingWindsorIslandResort() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="container-max py-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </Link>
        </div>
      </div>

      <article className="container-max py-12">
        <div className="max-w-3xl mx-auto">
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-serif">
              New Rock Wall Climbing Adventure at Windsor Island Resort
            </h1>
            <div className="flex items-center gap-4 text-gray-600">
              <time>July 11, 2026</time>
              <span>•</span>
              <span>5 min read</span>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
            <figure className="mb-8">
              <img
                src="/images/blog/climbing-wall.jpg"
                alt="New Rock Wall Climbing attraction flyer at Windsor Island Resort with day pass pricing"
                className="mx-auto w-full max-w-md rounded-xl shadow-md"
              />
              <figcaption className="text-center text-sm text-gray-500 mt-2">
                The new Rock Wall Climbing attraction is now open at the Windsor Island Resort Clubhouse.
              </figcaption>
            </figure>

            <p className="lead text-xl text-gray-700 mb-6">
              There is an exciting new reason to spend a day at the resort: <strong>Windsor Island Resort</strong> has added a brand-new <strong>Rock Wall Climbing</strong> attraction at the clubhouse. It is a fun, active way for kids and adults to challenge themselves, burn off some energy, and make unforgettable memories—all just steps from your vacation home at <strong>Spellbound Haven</strong>.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">What Is the New Rock Wall Climbing Attraction?</h2>
            <p className="text-gray-700 mb-4">
              The new climbing wall is located at the <strong>Windsor Island Resort Clubhouse</strong>, the same social hub where you will find the resort pool, lazy river, water slides, and other family amenities. The colorful, ocean-themed wall is designed for climbers of different ages and skill levels, so the whole family can join in and cheer each other on.
            </p>
            <p className="text-gray-700 mb-6">
              Whether your kids want to race to the top or your teens are looking for a real challenge, the rock wall is a great addition to an active resort day between—or instead of—Walt Disney World® park visits.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Rock Wall Climbing Pricing</h2>
            <p className="text-gray-700 mb-4">
              The climbing wall is available with an <strong>Unlimited Climbing Day Pass</strong>, so you can climb as many times as you like throughout the day:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li><strong>Ages 4–15:</strong> $7 per day</li>
              <li><strong>Ages 16 &amp; older:</strong> $12 per day</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">What&apos;s Included</h3>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li><strong>Shoe rentals are included</strong> with every climb—no need to bring special gear</li>
              <li>Harness and safety equipment for a secure, supervised climb</li>
              <li>Unlimited climbs all day with your day pass</li>
            </ul>

            <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">Optional Add-On</h3>
            <p className="text-gray-700 mb-4">
              Climbing socks are available for purchase if you would like your own pair to keep:
            </p>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li><strong>Ages 4–15:</strong> $3</li>
              <li><strong>Ages 16 &amp; older:</strong> $5</li>
            </ul>
            <h3 className="text-2xl font-bold text-gray-900 mt-6 mb-3">Before You Climb: Waiver Required</h3>
            <p className="text-gray-700 mb-4">
              All participants must <strong>complete and sign a waiver before climbing</strong>. Guests without a signed waiver will not be permitted to participate, so plan a few extra minutes at the clubhouse to get everyone signed in—especially if you have several climbers in your group.
            </p>
            <p className="text-gray-700 mb-6">
              <strong>Good to know:</strong> Pricing and availability are set by the resort and can change. Stop by the clubhouse when you arrive to confirm current hours, waiver requirements, and day pass details.
            </p>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Why Families Will Love It</h2>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li><strong>Active fun for all ages:</strong> A perfect activity for kids and teens who still have energy to spare</li>
              <li><strong>Affordable:</strong> An unlimited day of climbing costs less than a single theme-park snack</li>
              <li><strong>No gear needed:</strong> Shoe rentals are included, so you can climb on a whim</li>
              <li><strong>Right at the resort:</strong> No driving—just walk or take a short golf-cart ride to the clubhouse</li>
              <li><strong>Great photos:</strong> The ocean-themed wall makes for memorable vacation pictures</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Tips for Your Climbing Day</h2>
            <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
              <li><strong>Wear comfortable clothes:</strong> Athletic wear or shorts work best for climbing</li>
              <li><strong>Go early or late:</strong> Climb in the morning or evening to avoid the mid-afternoon rush when families return from the parks</li>
              <li><strong>Pair it with a pool day:</strong> Combine climbing with the lazy river and water slides for a full resort day</li>
              <li><strong>Bring water:</strong> Florida heat means staying hydrated is a must, even indoors</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mt-8 mb-4">Enjoy It All From Spellbound Haven</h2>
            <p className="text-gray-700 mb-4">
              When you stay at <strong>Spellbound Haven</strong>, the new rock wall—along with the resort pool, lazy river, water slides, mini-golf, sports courts, and playground—is all part of your <strong>free access to Windsor Island Resort amenities</strong>. You get the privacy and comfort of a luxury 10-bedroom villa with your own heated pool and spa, plus a Marvel-themed arcade game room and magical kids-themed bedrooms, just 9 miles from Walt Disney World®.
            </p>
            <p className="text-gray-700 mb-6">
              It is the best of both worlds: relax at your private home base, then head to the clubhouse for a climbing adventure whenever the family is ready.
            </p>

            <div className="bg-primary-50 border-l-4 border-primary-600 p-6 my-8">
              <p className="text-lg font-semibold text-primary-900 mb-2">
                Ready to Climb the Walls (in a Good Way)?
              </p>
              <p className="text-primary-800 mb-4">
                Book Spellbound Haven and enjoy private luxury plus the newest Windsor Island Resort amenities—including the new rock wall climbing attraction.
              </p>
              <Link
                href="/#availability"
                className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Check Availability
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}
