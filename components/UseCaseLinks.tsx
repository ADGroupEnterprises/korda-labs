'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Reveal from '@/components/Reveal'

/* Who Centerboard is for, as four photo cards. These pages are not in the Explore menu, so every
   Centerboard page carries this row; the page you are on is marked. Photographs are from Unsplash
   under the Unsplash License: see PHOTO_CREDITS.md at the repo root. */
const cards = [
  { label: 'Parents', line: 'The whole house, in one place.', href: '/use-cases/parents', img: '/for/parents.webp', alt: 'A kitchen table with bread, fruit and tulips, wooden chairs pulled in around it.' },
  { label: 'Students', line: 'Classes, deadlines, a life. One plan.', href: '/use-cases/students', img: '/for/students.webp', alt: 'A library aisle of full bookshelves under a row of hanging bulbs.' },
  { label: 'Young professionals', line: 'Do it all. Without holding it all.', href: '/use-cases/young-professionals', img: '/for/young-professionals.webp', alt: 'A runner on a wet road at first light, seen from behind.' },
  { label: 'Creators', line: 'Less admin. More making.', href: '/use-cases/creators', img: '/for/creators.webp', alt: 'A small camera on a tripod and a microphone on a desk by a window.' },
] as const

export default function UseCaseLinks() {
  const path = (usePathname() || '').replace(/\/$/, '')
  return (
    <section className="px-6 pt-16 pb-28 sm:pt-24">
      <div className="max-w-5xl mx-auto border-t border-ink/[0.07] pt-14 sm:pt-16">
        <div className="flex items-end justify-between gap-6 mb-6 sm:mb-8">
          <h2 className="font-display font-bold text-ink text-2xl sm:text-4xl">Centerboard for</h2>
          <Link href="/use-cases/daily-planning" className="text-sm sm:text-base font-semibold text-copper underline decoration-copper/30 underline-offset-4 hover:decoration-copper transition-colors whitespace-nowrap pb-1">
            Daily planning
          </Link>
        </div>
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-start lg:pb-7">
            {cards.map((c, i) => {
              const on = path === c.href
              return (
                <Link key={c.href} href={c.href} aria-current={on ? 'page' : undefined} className={`for-card group relative block overflow-hidden rounded-[1.4rem] sm:rounded-[1.9rem] aspect-[4/5] bg-walnut ${i % 2 ? 'lg:mt-7' : ''}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.alt} width={800} height={1000} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#1F140C]/90 via-[#1F140C]/25 to-transparent" aria-hidden="true" />
                  {on ? (
                    <span className="absolute left-3 top-3 sm:left-4 sm:top-4 rounded-full bg-copper text-paper text-[0.68rem] sm:text-xs font-semibold px-2.5 py-1">You are here</span>
                  ) : (
                    <span className="for-go absolute right-3 top-3 sm:right-4 sm:top-4 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 backdrop-blur-sm text-paper flex items-center justify-center" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 10.5l7-7M5 3.5h5.5V9" /></svg>
                    </span>
                  )}
                  <span className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                    <span className="block font-display font-bold text-paper text-lg sm:text-[1.6rem] leading-[1.05]">{c.label}</span>
                    <span className="block text-paper/85 text-xs sm:text-sm leading-snug mt-1 sm:mt-1.5">{c.line}</span>
                  </span>
                </Link>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
