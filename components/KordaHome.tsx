'use client'

/* Korda Labs home: one screen, one idea, one way on. The headline, a single button to Centerboard,
   and the product itself running off the bottom of the screen: the app in the middle, Zoe beside it,
   and the two places it goes next either side (texts, a writing tablet), each labelled with its stage. Everything
   else about the company lives on What we believe. Nothing here scrolls on a desktop. */

import Link from 'next/link'
import { When } from '@/components/usecase/kit'
import { Zoe } from '@/components/marks/Brand'
import { APPS as ALL_APPS, AppTile } from '@/components/AppCloud'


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

const Tick = ({ done = false }: { done?: boolean }) => (
  <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${done ? 'bg-accent text-white' : 'border-2 border-ink/20'}`}>
    {done && <svg width="10" height="10" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
  </span>
)

/* Apps Centerboard connects to, scattered among the objects: official logos where the maker allows a
   compatibility listing, shown whole and unaltered; a plain glyph and the name otherwise. Position
   and size are set by hand so the page looks strewn, not arranged. Official logos sit level: a
   logo is never tilted. */
const SPOTS: [string, React.CSSProperties, string][] = [
  ['Google Drive', { left: '23%', top: '4%', ['--s' as string]: '4.6rem', ['--r' as string]: '0deg' }, ''],
  ['Claude', { right: '31%', top: '2.5%', ['--s' as string]: '3.6rem', ['--r' as string]: '0deg' }, 'kt-lg'],
  ['Google Health', { left: '18.5%', top: '47%', ['--s' as string]: '3.9rem', ['--r' as string]: '0deg' }, 'kt-lg'],
  ['Todoist', { left: '1.5%', top: '63%', ['--s' as string]: '4.9rem', ['--r' as string]: '0deg' }, ''],
  ['Discord', { right: '24.5%', bottom: '11%', ['--s' as string]: '4.3rem', ['--r' as string]: '0deg' }, ''],
  ['Strava', { right: '8%', bottom: '10%', ['--s' as string]: '3.7rem', ['--r' as string]: '0deg' }, 'kt-lg'],
  ['Google Calendar', { left: '10%', top: '3.5%', ['--s' as string]: '3.6rem', ['--r' as string]: '0deg' }, 'kt-lg'],
  ['Gmail', { right: '2.5%', top: '33%', ['--s' as string]: '3.5rem', ['--r' as string]: '0deg' }, 'kt-lg'],
  ['Notion', { left: '3%', bottom: '9%', ['--s' as string]: '3.4rem', ['--r' as string]: '0deg' }, 'kt-lg'],
  ['Slack', { left: '33%', top: '60%', ['--s' as string]: '3.3rem', ['--r' as string]: '0deg' }, 'kt-lg'],
  ['Otter.ai', { left: '32%', bottom: '4%', ['--s' as string]: '3.7rem', ['--r' as string]: '0deg' }, 'kt-lg'],
]
const APPS = SPOTS.map(([name, pos, cls]) => ({ app: ALL_APPS.find((a) => a.name === name)!, pos, cls }))

export default function KordaHome() {
  const c = 2 * Math.PI * 40
  return (
    <section className="korda-home relative overflow-hidden flex flex-col items-center justify-center text-center px-6">
      {/* Things from a day with Centerboard, loose on the page: no device frames. The two that are
          not shipped carry their stage. */}
      <div className="theme-light korda-things" aria-hidden="true">
        {APPS.map(({ app, pos, cls }, i) => (
          <div key={app.name} className={`korda-thing kt-app ${cls}`} style={{ ...pos, animationDelay: `${-(i * 0.9)}s`, animationDuration: `${4.5 + (i % 3)}s` }}>
            <AppTile app={app} className="kt-tile" />
            <span className="kt-name">{app.name}</span>
          </div>
        ))}

        <div className="korda-thing kt-today">
          <span className="kt-label">Today</span>
          <div className="rounded-[1.75rem] bg-white p-5 text-left shadow-[0_30px_60px_-30px_rgba(61,40,23,0.45)] w-[17rem]">
            <p className="font-display font-bold text-ink text-[1.35rem] leading-none mb-3">Good morning</p>
            {[['Easy run · 5k', true], ['Read the holiday letter', false], ['Call the venue at 4', false]].map(([t, d]) => (
              <p key={t as string} className="flex items-center gap-3 py-2 border-t border-ink/[0.07] first:border-t-0"><Tick done={d as boolean} /><span className={`text-[0.95rem] ${d ? 'line-through text-ink-soft' : 'text-ink'}`}>{t}</span></p>
            ))}
          </div>
        </div>

        <div className="korda-thing kt-goal">
          <span className="kt-label">Goals</span>
          <div className="rounded-[1.75rem] bg-[#0F2942] text-white p-5 text-left shadow-[0_30px_60px_-30px_rgba(15,41,66,0.7)] w-[13.5rem]">
            <span className="relative inline-flex items-center justify-center w-[6.5rem] h-[6.5rem]">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90"><circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="11" /><circle cx="50" cy="50" r="40" fill="none" stroke="#A7D7FF" strokeWidth="11" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * 0.38} /></svg>
              <span className="absolute font-display font-bold text-[1.5rem]">62%</span>
            </span>
            <p className="font-display font-bold text-[1.2rem] leading-tight mt-3">Half marathon</p>
            <p className="text-[0.8rem] text-white/65 mt-0.5">April 18 · on track</p>
          </div>
        </div>

        <div className="korda-thing kt-text">
          <span className="kt-label">Texts <When k="soon" /></span>
          <div className="w-[16.5rem] space-y-2 text-left">
            <p className="ml-auto w-fit max-w-[88%] rounded-[1.4rem_1.4rem_0.4rem_1.4rem] bg-[#3D64AE] text-white px-4 py-2.5 text-[0.95rem] leading-snug shadow-[0_20px_40px_-22px_rgba(61,100,174,0.9)]">Reorder the usual groceries for Friday</p>
            <p className="w-fit max-w-[88%] rounded-[1.4rem_1.4rem_1.4rem_0.4rem] bg-white text-ink px-4 py-2.5 text-[0.95rem] leading-snug shadow-[0_20px_40px_-22px_rgba(61,40,23,0.5)]">Cart is ready. Pickup Friday at 5:30. Confirm?</p>
          </div>
        </div>

        <div className="korda-thing kt-note">
          <span className="kt-label">Notebook <When k="next" /></span>
          <div className="kt-paper w-[15rem] text-left">
            <p>Saturday</p>
            <p>☐ call the venue</p>
            <p>☐ order the boards</p>
            <p>☐ read ch. 7 by Fri</p>
          </div>
        </div>
      </div>

      <h1 style={{ animationDelay: '0.1s' }} className="rise relative z-10 font-display font-bold text-ink text-[3.3rem] sm:text-[5.5rem] lg:text-[6.75rem] max-w-[12ch]">
        Bridging AI to the life <em className="text-copper">you already live.</em>
      </h1>

      <p style={{ animationDelay: '0.22s' }} className="rise relative z-10 text-lg sm:text-xl text-ink-soft max-w-md mt-6 leading-relaxed">
        Simple, private, proven AI.
      </p>

      <div style={{ animationDelay: '0.34s' }} className="rise relative z-10 mt-8">
        <Link href="/products/centerboard" className="group inline-flex items-center gap-2.5 px-9 py-[1.1rem] text-lg font-semibold rounded-full bg-ink text-paper btn-pillow">
          Meet Centerboard
          <span className="transition-transform duration-300 group-hover:translate-x-1"><Arrow /></span>
        </Link>
      </div>

      <Zoe pose="wave-right" decorative eager className="korda-zoe" />

      <footer className="korda-foot absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 pt-16 pb-4 flex items-end justify-between gap-4 text-sm">
        <span className="text-ink-soft whitespace-nowrap">© {new Date().getFullYear()} Korda Labs</span>
        <nav aria-label="Korda Labs" className="flex items-center gap-4 sm:gap-7 font-semibold text-ink">
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} className={`hover:text-copper transition-colors whitespace-nowrap ${i > 1 ? 'hidden sm:inline' : ''}`}>{l.label}</Link>
          ))}
        </nav>
      </footer>
    </section>
  )
}
