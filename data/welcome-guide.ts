export interface WelcomeTab {
  id: string
  label: string
  /** 1-based PDF page numbers shown for this tab */
  pages: number[]
}

export const welcomeGuideMeta = {
  title: 'Welcome Book',
  subtitle: 'Your guide to Spellbound Haven, your home away from home',
  pdfUrl: '/welcome-book.pdf',
  viewLabel: 'View PDF',
  downloadLabel: 'Download PDF',
}

/** Map tabs to Canva PDF pages (usually 1–2 pages each). */
export const welcomeGuideTabs: WelcomeTab[] = [
  { id: 'welcome', label: 'Welcome', pages: [2] },
  { id: 'host', label: 'Host Info', pages: [4] },
  { id: 'check-in', label: 'Check-in / Out', pages: [5] },
  { id: 'arrival', label: 'Arrival Info', pages: [6] },
  { id: 'wifi', label: 'Wi‑Fi', pages: [7] },
  { id: 'know', label: 'Things to Know', pages: [8, 9] },
  { id: 'breaker', label: 'Breaker Box', pages: [10] },
  { id: 'amenities', label: 'Amenities', pages: [11, 12] },
  { id: 'pool', label: 'Pool & Spa', pages: [13] },
  { id: 'groceries', label: 'Groceries', pages: [14] },
  { id: 'restaurants', label: 'Restaurants', pages: [15] },
  { id: 'cafes', label: 'Cafes', pages: [16] },
  { id: 'rules', label: 'House Rules', pages: [17] },
  { id: 'emergency', label: 'Emergency', pages: [18] },
  { id: 'attractions', label: 'Things to Do', pages: [19] },
  { id: 'checkout', label: 'Before You Go', pages: [20] },
  { id: 'review', label: 'Thank You', pages: [21] },
]

export function welcomePageImage(page: number): string {
  return `/images/welcome/page-${String(page).padStart(2, '0')}.jpg`
}
