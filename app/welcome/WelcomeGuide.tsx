'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Download, ExternalLink } from 'lucide-react'
import {
  welcomeGuideMeta,
  welcomeGuideTabs,
  welcomePageImage,
} from '@/data/welcome-guide'

export default function WelcomeGuide() {
  const [activeId, setActiveId] = useState(welcomeGuideTabs[0]?.id ?? 'welcome')
  const activeTab =
    welcomeGuideTabs.find((tab) => tab.id === activeId) ?? welcomeGuideTabs[0]

  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 font-serif">
          {welcomeGuideMeta.title}
        </h1>
        <p className="text-gray-600 mt-1">{welcomeGuideMeta.subtitle}</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <a
            href={welcomeGuideMeta.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg font-medium text-sm transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            {welcomeGuideMeta.viewLabel}
          </a>
          <a
            href={welcomeGuideMeta.pdfUrl}
            download="Spellbound-Haven-Welcome-Book.pdf"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 rounded-lg font-medium text-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            {welcomeGuideMeta.downloadLabel}
          </a>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4 md:gap-6 md:items-start">
        {/* Tabs: horizontal on mobile, left column on desktop */}
        <nav
          aria-label="Welcome book sections"
          className="md:w-56 md:shrink-0 md:sticky md:top-4"
        >
          <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-1 md:pb-0 -mx-1 px-1">
            {welcomeGuideTabs.map((tab) => {
              const isActive = tab.id === activeTab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveId(tab.id)}
                  className={`shrink-0 md:w-full text-left rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors border ${
                    isActive
                      ? 'bg-primary-600 text-white border-primary-600'
                      : 'bg-white text-gray-700 border-gray-200 hover:border-primary-300 hover:text-primary-700'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </nav>

        {/* PDF page images for the active tab */}
        <div className="flex-1 min-w-0 space-y-4">
          <h2 className="text-xl font-semibold text-gray-900 font-serif md:sr-only">
            {activeTab.label}
          </h2>
          {activeTab.pages.map((page) => (
            <div
              key={page}
              className="mx-auto w-full max-w-full md:max-w-[50%] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
            >
              <Image
                src={welcomePageImage(page)}
                alt={`${activeTab.label} — page ${page}`}
                width={810}
                height={1508}
                className="w-full h-auto"
                priority={page === activeTab.pages[0]}
                sizes="(max-width: 768px) 100vw, 400px"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
