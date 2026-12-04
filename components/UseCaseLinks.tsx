'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { USE_CASES, type Board } from '@/lib/usecases'
import { Face, WHO, type Agent } from '@/components/usecase/kit'
import { ProductMark } from '@/components/marks/Brand'

/* Who and what Centerboard is for, shown the way it is used: every card is the product on a device
   (a laptop for the four audiences, a phone for each use case), in one row that drifts sideways,
   stops under the pointer and can be dragged. These pages are not in the Explore menu, so every
   Centerboard page carries this block; the page you are on is marked. Screens are renderings of
   intent built from the same examples as the pages they link to, not screenshots. */

type Line = { who: Agent; text: string }
type Item = {
  href: string
  label: string
  line: string
  device: 'laptop' | 'phone'
  ask: string
  replies: Line[]
  panel: { title: string; rows: [string, string][] }
}

const AUDIENCES: Item[] = [
  {
    href: '/use-cases/parents', label: 'Parents', line: 'The whole house, in one place.', device: 'laptop',
    ask: 'What does this week look like for the house?',
    replies: [
      { who: 'bob', text: 'Soccer moved to Thursday at 5, so grocery pickup is now Friday.' },
      { who: 'compass', text: 'The science project is due Monday. Two short evenings will cover it.' },
    ],
    panel: { title: 'This week at home', rows: [['Mon', 'School photos'], ['Tue', 'Dentist, 3:30'], ['Thu', 'Soccer, 5:00'], ['Fri', 'Grocery pickup'], ['Sat', 'Grandma’s birthday']] },
  },
  {
    href: '/use-cases/students', label: 'Students', line: 'Classes, deadlines, a life. One plan.', device: 'laptop',
    ask: 'Three midterms and a paper in two weeks. Help.',
    replies: [
      { who: 'compass', text: 'Paper first. Outline by Friday, draft by Tuesday, then the midterms in order.' },
      { who: 'bob', text: 'Study blocks are on your calendar, around your shifts.' },
    ],
    panel: { title: 'Two weeks out', rows: [['Oct 14', 'Chemistry midterm'], ['Oct 16', 'History paper'], ['Oct 19', 'Statistics midterm'], ['Oct 21', 'Economics midterm']] },
  },
  {
    href: '/use-cases/young-professionals', label: 'Young professionals', line: 'Do it all. Without holding it all.', device: 'laptop',
    ask: 'I want to run, cook more and still see people.',
    replies: [
      { who: 'compass', text: 'Three goals, one week: runs on Tuesday, Thursday and Saturday, two dinners in.' },
      { who: 'bob', text: 'It is all on your calendar. Friday night is left open.' },
    ],
    panel: { title: 'This week', rows: [['Tue', 'Run · 5k'], ['Wed', 'Cook · sheet-pan salmon'], ['Thu', 'Run · intervals'], ['Fri', 'Dinner with Priya'], ['Sat', 'Long run']] },
  },
  {
    href: '/use-cases/creators', label: 'Creators', line: 'Less admin. More making.', device: 'laptop',
    ask: 'Two videos a week, without the admin eating my evenings.',
    replies: [
      { who: 'compass', text: 'Shoot both on Monday. Edit Tuesday and Thursday. Post Wednesday and Saturday.' },
      { who: 'bob', text: 'Edit blocks are on your calendar. Evenings stay clear.' },
    ],
    panel: { title: 'This week', rows: [['Mon', 'Shoot both'], ['Tue', 'Edit one'], ['Wed', 'Post'], ['Thu', 'Edit two'], ['Sat', 'Post']] },
  },
]

function panelOf(b: Board): Item['panel'] {
  if (b.kind === 'weeks') return { title: b.title, rows: b.rows.slice(0, 4).map((r) => [r.when, r.what]) }
  if (b.kind === 'days') return { title: b.title, rows: b.days.slice(0, 4).map((r) => [r.d, r.what]) }
  return { title: b.title, rows: b.groups.slice(0, 4).map((g) => [g.name, g.items[0] ?? '']) }
}

const PHONES: Item[] = [
  {
    href: '/use-cases/daily-planning', label: 'Daily planning', line: 'Wake up to a day that already fits.', device: 'phone',
    ask: 'Plan my day.',
    replies: [{ who: 'bob', text: 'Run at 7, the letter draft at 9, the venue call at 4. Lunch is clear.' }],
    panel: { title: 'Today', rows: [['7:00', 'Easy run · 5k'], ['9:00', 'Read the letter draft'], ['4:00', 'Venue call']] },
  },
  ...USE_CASES.map((u): Item => {
    const live = u.replies.filter((r) => r.k === 'now')
    return {
      href: `/use-cases/${u.slug}`, label: u.pill, line: u.title[0], device: 'phone',
      ask: u.ask,
      replies: live.slice(0, 1).map((r) => ({ who: r.who as Agent, text: r.text })),
      panel: panelOf(u.board),
    }
  }),
]

// One laptop, then three phones, and round again.
const ITEMS: Item[] = (() => {
  const out: Item[] = []
  const phones = [...PHONES]
  AUDIENCES.forEach((a) => { out.push(a); out.push(...phones.splice(0, 3)) })
  return out.concat(phones)
})()

function Bubble({ children }: { children: React.ReactNode }) {
  return <p className="ml-auto w-fit max-w-[88%] rounded-[14px_14px_4px_14px] bg-accent text-white px-3 py-2 text-[0.7rem] leading-snug">{children}</p>
}
function Reply({ r }: { r: Line }) {
  return (
    <div className="flex items-start gap-1.5">
      <Face agent={r.who} size={20} className="mt-0.5" />
      <div className="rounded-[4px_14px_14px_14px] bg-white border border-ink/[0.07] px-3 py-2 min-w-0">
        <p className="text-[0.58rem] font-semibold text-accent mb-0.5">{WHO[r.who].name}</p>
        <p className="text-[0.7rem] text-ink leading-snug">{r.text}</p>
      </div>
    </div>
  )
}
function Panel({ p, className = '' }: { p: Item['panel']; className?: string }) {
  return (
    <div className={`rounded-2xl bg-white border border-ink/[0.07] p-3 ${className}`}>
      <p className="font-display font-bold text-[0.9rem] text-ink mb-2 leading-tight">{p.title}</p>
      <ul>
        {p.rows.map(([a, b]) => (
          <li key={a + b} className="flex items-baseline gap-2 py-[5px] border-t border-ink/[0.06] first:border-t-0">
            <span className="text-[0.58rem] font-semibold text-accent w-[3.4rem] flex-shrink-0 truncate">{a}</span>
            <span className="text-[0.68rem] text-ink truncate">{b}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
function Composer() {
  return (
    <div className="flex items-center gap-2 rounded-full bg-white border border-ink/[0.08] pl-3 pr-1.5 py-1.5">
      <span className="text-[0.66rem] text-ink-soft flex-1">Ask anything</span>
      <span className="w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center" aria-hidden="true">
        <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8.5v-7M2 4.5l3-3 3 3" /></svg>
      </span>
    </div>
  )
}

function PhoneScreen({ it }: { it: Item }) {
  return (
    <div className="dev dev-phone theme-light text-left">
      <div className="dev-screen relative overflow-hidden bg-[#F6F3EC] flex flex-col">
        <span className="absolute left-1/2 -translate-x-1/2 top-2 w-[4.6rem] h-[1.3rem] rounded-full bg-black z-10" aria-hidden="true" />
        <div className="flex items-center gap-1.5 px-3.5 pt-10 pb-2">
          <ProductMark size={15} />
          <span className="text-[0.68rem] font-semibold text-ink truncate">{it.label}</span>
        </div>
        <div className="flex-1 flex flex-col gap-2 px-3 min-h-0">
          <Bubble>{it.ask}</Bubble>
          {it.replies.map((r) => <Reply key={r.text} r={r} />)}
          <Panel p={it.panel} />
        </div>
        <div className="px-3 pb-3 pt-2"><Composer /></div>
      </div>
    </div>
  )
}

function LaptopScreen({ it }: { it: Item }) {
  return (
    <div className="dev dev-laptop theme-light text-left">
      <div className="dev-lid">
        <div className="dev-screen overflow-hidden bg-[#F6F3EC] grid grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
          <div className="flex flex-col gap-2.5 p-3.5 min-h-0 border-r border-ink/[0.06]">
            <div className="flex items-center gap-1.5 mb-1">
              <ProductMark size={15} />
              <span className="text-[0.68rem] font-semibold text-ink">Centerboard</span>
            </div>
            <Bubble>{it.ask}</Bubble>
            {it.replies.map((r, i) => <div key={r.text} className={i > 0 ? 'max-sm:hidden' : ''}><Reply r={r} /></div>)}
            <div className="mt-auto"><Composer /></div>
          </div>
          <div className="p-3.5 bg-gradient-to-b from-[#E9F0FA] to-[#F6F3EC]">
            <Panel p={it.panel} className="shadow-[0_18px_30px_-22px_rgba(15,41,66,0.5)]" />
          </div>
        </div>
      </div>
      <div className="dev-base" />
    </div>
  )
}

function Card({ it, on, hidden }: { it: Item; on: boolean; hidden?: boolean }) {
  return (
    <Link href={it.href} aria-current={on ? 'page' : undefined} aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined} draggable={false} className="dev-card group">
      {it.device === 'laptop' ? <LaptopScreen it={it} /> : <PhoneScreen it={it} />}
      <span className={`block text-center mt-5 ${it.device === 'laptop' ? '' : 'max-w-[15rem] mx-auto'}`}>
        <span className="font-display font-bold text-ink text-2xl leading-tight group-hover:text-copper transition-colors">{it.label}</span>
        {on && <span className="ml-2 align-middle rounded-full bg-copper text-paper text-[0.68rem] font-semibold px-2.5 py-1">You are here</span>}
      </span>
    </Link>
  )
}

export default function UseCaseLinks() {
  const path = (usePathname() || '').replace(/\/$/, '')
  const row = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = row.current, tr = track.current
    if (!el || !tr) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = 0, last = 0, raf = 0, hover = false, active = false, moved = false, seen = false, focus = false
    let startX = 0, startOff = 0
    const half = () => tr.scrollWidth / 2
    const put = () => {
      const h = half()
      if (h > 0) x = ((x % h) + h) % h
      tr.style.transform = `translate3d(${-x}px,0,0)`
    }
    const frame = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 0
      last = t
      if (seen && !hover && !active && !focus) { x += dt * 0.045; put() }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting }, { rootMargin: '200px' })
    io.observe(el)

    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hover = true }
    const leave = () => { hover = false }
    const down = (e: PointerEvent) => { if (e.pointerType === 'mouse' && e.button !== 0) return; active = true; moved = false; startX = e.clientX; startOff = x }
    const move = (e: PointerEvent) => {
      if (!active) return
      const dx = e.clientX - startX
      if (!moved && Math.abs(dx) < 6) return
      moved = true
      el.classList.add('dragging')
      x = startOff - dx
      put()
    }
    const up = () => { if (!active) return; active = false; setTimeout(() => el.classList.remove('dragging'), 0) }
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }
    // Keyboard: stop the drift and bring the focused card into view.
    const fin = (e: FocusEvent) => {
      focus = true
      const a = e.target as HTMLElement
      const r = a.getBoundingClientRect(), b = el.getBoundingClientRect()
      x += r.left - b.left - (b.width - r.width) / 2
      put()
      el.scrollLeft = 0
    }
    const fout = () => { focus = false }
    el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave)
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
    el.addEventListener('click', click, true)
    el.addEventListener('focusin', fin); el.addEventListener('focusout', fout)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave)
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up)
      el.removeEventListener('click', click, true)
      el.removeEventListener('focusin', fin); el.removeEventListener('focusout', fout)
    }
  }, [])

  return (
    <section className="pt-20 pb-28 sm:pt-28 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="font-display font-bold text-ink text-5xl sm:text-7xl">Centerboard for</h2>
      </div>

      <div ref={row} className="dev-row mt-8 sm:mt-12">
        <div ref={track} className="dev-track">
          {ITEMS.map((it) => <Card key={it.href} it={it} on={path === it.href} />)}
          {ITEMS.map((it) => <Card key={`b-${it.href}`} it={it} on={false} hidden />)}
        </div>
      </div>
    </section>
  )
}
