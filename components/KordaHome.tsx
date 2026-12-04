'use client'

/* Korda Labs home: one screen, one idea, one way on. The headline, a single button to Centerboard,
   and the product itself running off the bottom of the screen between two portraits. Everything
   else about the company lives on What we believe. Nothing here scrolls on a desktop. */

import Link from 'next/link'
import dynamic from 'next/dynamic'
import ThemeSwitch from '@/components/ThemeSwitch'

const AppPhone = dynamic(() => import('@/components/showcase/Phones').then((m) => m.AppPhone), { ssr: false })

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="M2.5 7h9M8 4l3.5 3L8 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const links = [
  { label: 'What we believe', href: '/believe' },
  { label: 'Roadmap', href: '/roadmap' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
]

export default function KordaHome() {
  return (
    <section className="korda-home relative overflow-hidden flex flex-col items-center text-center px-6">
      <h1 style={{ animationDelay: '0.1s' }} className="rise font-display font-bold text-ink text-[3.1rem] sm:text-[5.25rem] lg:text-[6.75rem] mt-8 sm:mt-12 lg:mt-14 max-w-[13ch]">
        Bridging AI to the life <em className="text-copper">you already live.</em>
      </h1>

      <div style={{ animationDelay: '0.3s' }} className="rise mt-7 sm:mt-9">
        <Link href="/products/centerboard" className="group inline-flex items-center gap-2.5 px-8 py-4 text-lg font-semibold rounded-full bg-ink text-paper btn-pillow">
          Meet Centerboard
          <span className="transition-transform duration-300 group-hover:translate-x-1"><Arrow /></span>
        </Link>
      </div>

      {/* The product, between two people it is for. Runs off the bottom of the screen. */}
      <Link href="/products/centerboard" aria-label="Meet Centerboard" tabIndex={-1} style={{ animationDelay: '0.45s' }} className="rise korda-stage relative mt-10 sm:mt-12 block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/for/young-professionals.webp" alt="" width={800} height={1000} draggable={false} className="korda-side korda-side-l" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/for/creators.webp" alt="" width={800} height={1000} draggable={false} className="korda-side korda-side-r" />
        <span className="theme-light relative z-10 block korda-phone"><AppPhone /></span>
      </Link>

      <footer className="korda-foot absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 pt-16 pb-4 flex items-end justify-between gap-4 text-sm">
        <span className="text-ink-soft whitespace-nowrap">© {new Date().getFullYear()} Korda Labs</span>
        <nav aria-label="Korda Labs" className="flex items-center gap-4 sm:gap-7 font-semibold text-ink">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} className={`hover:text-copper transition-colors whitespace-nowrap ${i > 1 ? 'hidden sm:inline' : ''}`}>{l.label}</Link>
          ))}
          <ThemeSwitch className="inline-flex sm:hidden" />
        </nav>
      </footer>
    </section>
  )
}
