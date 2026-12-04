'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import Reveal from '@/components/Reveal'
import { PILLS } from '@/lib/usecases'

/* Who and what Centerboard is for. Four audience cards ride a wide arc and swing along it as the
   page scrolls (the "orbit") and can be pulled round by hand, then a row of use-case pills scrolls sideways. These pages are not in
   the Explore menu, so every Centerboard page carries this block; the page you are on is marked.
   Photographs are from Unsplash under the Unsplash License: see PHOTO_CREDITS.md at the repo root. */
const cards = [
  { label: 'Parents', line: 'The whole house, in one place.', href: '/use-cases/parents', img: '/for/parents.webp', alt: 'A parent in a red sweater holding a small child in a denim jacket, outdoors in warm light.' },
  { label: 'Students', line: 'Classes, deadlines, a life. One plan.', href: '/use-cases/students', img: '/for/students.webp', alt: 'A young woman in a cream sweater holding notebooks in front of library shelves.' },
  { label: 'Young professionals', line: 'Do it all. Without holding it all.', href: '/use-cases/young-professionals', img: '/for/young-professionals.webp', alt: 'A young woman in a black blazer smiling, hand at her chin, on a city street.' },
  { label: 'Creators', line: 'Less admin. More making.', href: '/use-cases/creators', img: '/for/creators.webp', alt: 'A young woman taking a photograph with a camera, by a window in evening light.' },
] as const

export default function UseCaseLinks() {
  const path = (usePathname() || '').replace(/\/$/, '')
  const stage = useRef<HTMLDivElement>(null)
  const pills = useRef<HTMLElement>(null)
  const dragRef = useRef(0)

  // The orbit: turn the arc by how far the block has travelled up the screen. One write per frame.
  useEffect(() => {
    const el = stage.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const run = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the block's top reaches the bottom of the screen, 1 when it is near the top.
      const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.85)))
      const sweep = parseFloat(getComputedStyle(el).getPropertyValue('--sweep')) || 0
      el.style.setProperty('--orb', `${(sweep * (1 - 2 * p) + dragRef.current).toFixed(2)}deg`)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(run) }
    run()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)

    // Drag: pull the arc round by hand. The pull is added on top of the scroll position.
    let startX = 0, startDrag = 0, moved = false, active = false
    const down = (e: PointerEvent) => { if (e.pointerType === 'mouse' && e.button !== 0) return; active = true; moved = false; startX = e.clientX; startDrag = dragRef.current }
    const move = (e: PointerEvent) => {
      if (!active) return
      const dx = e.clientX - startX
      if (!moved && Math.abs(dx) < 6) return
      moved = true
      el.classList.add('dragging')
      const r = parseFloat(getComputedStyle(el).getPropertyValue('--r')) || 900
      dragRef.current = Math.max(-40, Math.min(40, startDrag + (dx / r) * 57.3))
      on()
    }
    const up = () => { if (!active) return; active = false; setTimeout(() => el.classList.remove('dragging'), 0) }
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    el.addEventListener('click', click, true)
    return () => {
      window.removeEventListener('scroll', on); window.removeEventListener('resize', on)
      el.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up)
      el.removeEventListener('click', click, true)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  // Drag the pill row sideways with a mouse (touch already scrolls it).
  useEffect(() => {
    const el = pills.current
    if (!el) return
    let startX = 0, startLeft = 0, active = false, moved = false
    const down = (e: PointerEvent) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; active = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft }
    const move = (e: PointerEvent) => {
      if (!active) return
      const dx = e.clientX - startX
      if (!moved && Math.abs(dx) < 6) return
      moved = true
      el.classList.add('dragging')
      el.scrollLeft = startLeft - dx
    }
    const up = () => { if (!active) return; active = false; setTimeout(() => el.classList.remove('dragging'), 0) }
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    el.addEventListener('click', click, true)
    return () => { el.removeEventListener('pointerdown', down); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); el.removeEventListener('click', click, true) }
  }, [])

  return (
    <section className="pt-16 pb-28 sm:pt-24 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-6">
        <div className="border-t border-ink/[0.07] pt-14 sm:pt-16">
          <h2 className="font-display font-bold text-ink text-2xl sm:text-4xl text-center">Centerboard for</h2>
        </div>
      </div>

      <div ref={stage} className="orbit mt-8 sm:mt-10">
        {cards.map((c, i) => {
          const on = path === c.href
          return (
            <div key={c.href} className="orbit-item" style={{ ['--i' as string]: i - (cards.length - 1) / 2 } as CSSProperties}>
              <Link href={c.href} aria-current={on ? 'page' : undefined} className="for-card group relative block overflow-hidden rounded-[1.4rem] sm:rounded-[1.9rem] aspect-[4/5] bg-walnut">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt={c.alt} width={800} height={1000} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 w-full h-full object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#1F140C]/90 via-[#1F140C]/20 to-transparent" aria-hidden="true" />
                {on ? (
                  <span className="absolute left-3 top-3 sm:left-4 sm:top-4 rounded-full bg-copper text-paper text-[0.68rem] sm:text-xs font-semibold px-2.5 py-1">You are here</span>
                ) : (
                  <span className="for-go absolute right-3 top-3 sm:right-4 sm:top-4 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/20 backdrop-blur-sm text-paper flex items-center justify-center" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 10.5l7-7M5 3.5h5.5V9" /></svg>
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                  <span className="block font-display font-bold text-paper text-lg sm:text-2xl leading-[1.05]">{c.label}</span>
                  <span className="block text-paper/85 text-xs sm:text-sm leading-snug mt-1 sm:mt-1.5">{c.line}</span>
                </span>
              </Link>
            </div>
          )
        })}
      </div>

      {/* Use cases: one row, scrolls sideways */}
      <div className="max-w-5xl mx-auto px-6">
        <Reveal delay={120}>
          <nav ref={pills} aria-label="More ways to use Centerboard" className="pill-row mt-2 sm:mt-4 -mx-6 px-6">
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
