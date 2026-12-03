'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import Reveal from '@/components/Reveal'
import { PILLS } from '@/lib/usecases'

/* Who and what Centerboard is for. Four audience cards drawn in the site's own colours (no stock
   photographs), then a row of use-case pills you can scroll sideways. These pages are not in the
   Explore menu, so every Centerboard page carries this block; the page you are on is marked. */

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

// One small scene per audience, in line. Each sits in the top of its card.
const ART: Record<string, ReactNode> = {
  parents: (
    <svg viewBox="0 0 120 96" {...line}>
      <path d="M14 50L60 14l46 36" /><path d="M24 44v38h72V44" /><path d="M50 82V60h20v22" />
      <rect x="32" y="52" width="11" height="11" rx="1.5" /><rect x="77" y="52" width="11" height="11" rx="1.5" />
      <path d="M82 22v-9h8v15" /><path d="M4 82h112" opacity=".5" />
    </svg>
  ),
  students: (
    <svg viewBox="0 0 120 96" {...line}>
      <path d="M60 28c-12-8-28-9-42-5v52c14-4 30-3 42 5 12-8 28-9 42-5V23c-14-4-30-3-42 5z" /><path d="M60 28v52" />
      <path d="M28 38c8-1.5 16-.5 23 3M28 50c8-1.5 16-.5 23 3M69 41c7-3.5 15-4.5 23-3M69 53c7-3.5 15-4.5 23-3" opacity=".6" />
      <path d="M92 10l5 9 9 1-7 6 2 9-9-5-8 5 2-9-7-6 9-1z" opacity=".55" />
    </svg>
  ),
  'young-professionals': (
    <svg viewBox="0 0 120 96" {...line}>
      <circle cx="60" cy="58" r="20" /><path d="M4 58h112" />
      <path d="M60 24v-9M34 32l-6-7M86 32l6-7M22 46l-9-3M98 46l9-3" opacity=".6" />
      <path d="M22 70h76M34 80h52M48 90h24" opacity=".5" />
    </svg>
  ),
  creators: (
    <svg viewBox="0 0 120 96" {...line}>
      <rect x="18" y="30" width="84" height="52" rx="9" /><circle cx="60" cy="56" r="15" /><circle cx="60" cy="56" r="6" opacity=".6" />
      <path d="M42 30l6-12h24l6 12" /><path d="M88 42h5" /><path d="M10 14l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" opacity=".55" />
    </svg>
  ),
}

const cards = [
  { key: 'parents', label: 'Parents', line: 'The whole house, in one place.', href: '/use-cases/parents', bg: 'linear-gradient(155deg, #B5713F 0%, #8A4E28 46%, #3D2817 100%)', ink: false },
  { key: 'students', label: 'Students', line: 'Classes, deadlines, a life. One plan.', href: '/use-cases/students', bg: 'linear-gradient(155deg, #6C93DB 0%, #3D64AE 48%, #27405A 100%)', ink: false },
  { key: 'young-professionals', label: 'Young professionals', line: 'Do it all. Without holding it all.', href: '/use-cases/young-professionals', bg: 'linear-gradient(165deg, #FBE7D6 0%, #CFE6FB 44%, #A7D7FF 100%)', ink: true },
  { key: 'creators', label: 'Creators', line: 'Less admin. More making.', href: '/use-cases/creators', bg: 'linear-gradient(155deg, #3A5878 0%, #27405A 48%, #0F2942 100%)', ink: false },
] as const

export default function UseCaseLinks() {
  const path = (usePathname() || '').replace(/\/$/, '')
  return (
    <section className="px-6 pt-16 pb-28 sm:pt-24">
      <div className="max-w-5xl mx-auto border-t border-ink/[0.07] pt-14 sm:pt-16">
        <h2 className="font-display font-bold text-ink text-2xl sm:text-4xl mb-6 sm:mb-8">Centerboard for</h2>
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-start lg:pb-7">
            {cards.map((c, i) => {
              const on = path === c.href
              const fg = c.ink ? 'text-ink' : 'text-paper'
              return (
                <Link key={c.href} href={c.href} aria-current={on ? 'page' : undefined} style={{ background: c.bg }} className={`for-card group relative block overflow-hidden rounded-[1.4rem] sm:rounded-[1.9rem] aspect-[4/5] ${i % 2 ? 'lg:mt-7' : ''}`}>
                  <span className={`absolute -right-10 -top-10 w-40 h-40 rounded-full blur-2xl ${c.ink ? 'bg-white/70' : 'bg-white/15'}`} aria-hidden="true" />
                  <span className={`for-art absolute left-[14%] right-[14%] top-[13%] ${c.ink ? 'text-accent' : 'text-paper/90'}`} aria-hidden="true">{ART[c.key]}</span>
                  {on ? (
                    <span className="absolute left-3 top-3 sm:left-4 sm:top-4 rounded-full bg-paper text-walnut text-[0.68rem] sm:text-xs font-semibold px-2.5 py-1">You are here</span>
                  ) : (
                    <span className={`for-go absolute right-3 top-3 sm:right-4 sm:top-4 w-8 h-8 sm:w-9 sm:h-9 rounded-full backdrop-blur-sm flex items-center justify-center ${c.ink ? 'bg-ink/10 text-ink' : 'bg-white/20 text-paper'}`} aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 10.5l7-7M5 3.5h5.5V9" /></svg>
                    </span>
                  )}
                  <span className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                    <span className={`block font-display font-bold text-lg sm:text-[1.6rem] leading-[1.05] ${fg}`}>{c.label}</span>
                    <span className={`block text-xs sm:text-sm leading-snug mt-1 sm:mt-1.5 ${c.ink ? 'text-ink/75' : 'text-paper/85'}`}>{c.line}</span>
                  </span>
                </Link>
              )
            })}
          </div>
        </Reveal>

        {/* Use cases: one row, scrolls sideways */}
        <Reveal delay={120}>
          <nav aria-label="More ways to use Centerboard" className="pill-row mt-8 sm:mt-10 -mx-6 px-6">
            <ul className="flex gap-2.5 w-max pr-10">
              {PILLS.map((p) => {
                const on = path === p.href
                return (
                  <li key={p.href}>
                    <Link href={p.href} aria-current={on ? 'page' : undefined} className={`inline-flex items-center whitespace-nowrap rounded-full px-4 sm:px-5 py-2.5 text-sm sm:text-[0.95rem] font-semibold transition-colors ${on ? 'bg-copper text-paper' : 'glass text-ink hover:text-copper'}`}>
                      {p.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </Reveal>
      </div>
    </section>
  )
}
