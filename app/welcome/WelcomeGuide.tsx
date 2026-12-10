'use client'

import Image from 'next/image'
import { Download } from 'lucide-react'
import {
  GuideBlock,
  welcomeGuideMeta,
  welcomeGuideSections,
} from '@/data/welcome-guide'

function GuideBlockView({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <p className="text-gray-700 leading-relaxed">{block.text}</p>
    case 'list':
      return (
        <ul className="space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-gray-700 leading-relaxed">
              <span className="text-primary-600 font-bold shrink-0">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )
    case 'steps':
      return (
        <ol className="space-y-3">
          {block.items.map((item, index) => (
            <li key={item} className="flex gap-3 text-gray-700 leading-relaxed">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
                {index + 1}
              </span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ol>
      )
    case 'callout':
      return (
        <div className="rounded-xl border border-primary-100 bg-primary-50/70 p-4">
          <p className="font-semibold text-primary-900 mb-1">{block.title}</p>
          <p className="text-primary-900/80 text-sm leading-relaxed">{block.text}</p>
        </div>
      )
    case 'keyvalue':
      return (
        <dl className="space-y-3">
          {block.items.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3"
            >
              <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                {item.label}
              </dt>
              <dd className="mt-1 text-gray-900 font-medium break-words">
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-primary-700 hover:text-primary-800 underline-offset-2 hover:underline"
                  >
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'places':
      return (
        <ul className="space-y-3">
          {block.items.map((place) => (
            <li
              key={`${place.name}-${place.detail}`}
              className="rounded-xl border border-gray-200 bg-white px-4 py-3"
            >
              <p className="font-semibold text-gray-900">{place.name}</p>
              <p className="text-sm text-gray-600 mt-0.5">{place.detail}</p>
              {place.note && (
                <p className="text-sm text-primary-700 mt-1">{place.note}</p>
              )}
            </li>
          ))}
        </ul>
      )
    default:
      return null
  }
}

export default function WelcomeGuide() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 120
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <div className="pb-16">
      <header className="max-w-3xl mx-auto text-center mb-6 px-1">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-3">
          {welcomeGuideMeta.title}
        </h1>
        <p className="text-gray-600 text-base sm:text-lg mb-5">
          {welcomeGuideMeta.subtitle}
        </p>
        <a
          href={welcomeGuideMeta.pdfUrl}
          download="Spellbound-Haven-Welcome-Book.pdf"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 rounded-lg font-medium text-sm transition-colors"
        >
          <Download className="w-4 h-4" />
          {welcomeGuideMeta.pdfLabel}
        </a>
      </header>

      <nav
        aria-label="Welcome guide sections"
        className="sticky top-0 z-20 -mx-4 sm:mx-0 mb-8 border-y border-gray-200 bg-gray-50/95 backdrop-blur supports-[backdrop-filter]:bg-gray-50/80"
      >
        <div className="flex gap-2 overflow-x-auto px-4 sm:px-0 py-3 scrollbar-thin">
          {welcomeGuideSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => scrollToSection(section.id)}
              className="shrink-0 rounded-full border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:border-primary-400 hover:text-primary-700 transition-colors"
            >
              {section.navLabel}
            </button>
          ))}
        </div>
      </nav>

      <div className="max-w-3xl mx-auto space-y-10">
        {welcomeGuideSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-32 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8 shadow-sm"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 font-serif mb-5">
              {section.title}
            </h2>

            {section.image && (
              <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl bg-gray-100">
                <Image
                  src={section.image.src}
                  alt={section.image.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
            )}

            <div className="space-y-4">
              {section.blocks.map((block, index) => (
                <GuideBlockView key={`${section.id}-${index}`} block={block} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
