'use client'
import { usePathname } from 'next/navigation'
import { USE_CASES, type Board } from '@/lib/usecases'
import { Face, WHO, type Agent } from '@/components/usecase/kit'
import { ProductMark } from '@/components/marks/Brand'

/* The product on a device, one per audience and use case. The same screen is used in the drifting
   "Centerboard for" row and on the page it links to, so what the row promises is what the page
   shows. Renderings of intent built from each page's own example, not screenshots. Only replies
   that are live today appear on a screen. */

type Line = { who: Agent; text: string }
export type Item = {
  href: string
  label: string
  line: string
  device: 'laptop' | 'phone'
  ask: string
  replies: Line[]
  panel: { title: string; rows: [string, string][] }
  keeps?: string[]
}

const AUDIENCES: Item[] = [
  {
    href: '/use-cases/parents', label: 'Parents', line: 'The whole house, in one place.', device: 'laptop',
    ask: 'What does this week look like for the house?',
    replies: [
      { who: 'bob', text: 'Soccer moved to Thursday at 5, so grocery pickup is now Friday.' },
      { who: 'compass', text: 'The science project is due Monday. Two short evenings will cover it.' },
    ],
    panel: { title: 'This week at home', rows: [['Mon', 'School photos'], ['Tue', 'Dentist, 3:30'], ['Wed', 'Piano lesson'], ['Thu', 'Soccer, 5:00'], ['Fri', 'Grocery pickup'], ['Sat', 'Grandma’s birthday'], ['Sun', 'Science project']] },
    keeps: ['Catches the clashes', 'Moves what has to move', 'Asks before big changes'],
  },
  {
    href: '/use-cases/students', label: 'Students', line: 'Classes, deadlines, a life. One plan.', device: 'laptop',
    ask: 'Three midterms and a paper in two weeks. Help.',
    replies: [
      { who: 'compass', text: 'Paper first. Outline by Friday, draft by Tuesday, then the midterms in order.' },
      { who: 'bob', text: 'Study blocks are on your calendar, around your shifts.' },
    ],
    panel: { title: 'Two weeks out', rows: [['Oct 14', 'Chemistry midterm'], ['Oct 16', 'History paper'], ['Oct 19', 'Statistics midterm'], ['Oct 21', 'Economics midterm'], ['Fri', 'Shift, 4 to 9'], ['Sat', 'Study block, 10 to 1']] },
    keeps: ['Spreads the load', 'Works around your shifts', 'Keeps the deadlines in view'],
  },
  {
    href: '/use-cases/young-professionals', label: 'Young professionals', line: 'Do it all. Without holding it all.', device: 'laptop',
    ask: 'I want to run, cook more and still see people.',
    replies: [
      { who: 'compass', text: 'Three goals, one week: runs on Tuesday, Thursday and Saturday, two dinners in.' },
      { who: 'bob', text: 'It is all on your calendar. Friday night is left open.' },
    ],
    panel: { title: 'This week', rows: [['Tue', 'Run · 5k'], ['Wed', 'Cook · sheet-pan salmon'], ['Thu', 'Run · intervals'], ['Fri', 'Dinner with Priya'], ['Sat', 'Long run'], ['Sun', 'Cook · big batch']] },
    keeps: ['Fits it around the job', 'Protects the open evening', 'Rebuilds a missed day'],
  },
  {
    href: '/use-cases/creators', label: 'Creators', line: 'Less admin. More making.', device: 'laptop',
    ask: 'Two videos a week, without the admin eating my evenings.',
    replies: [
      { who: 'compass', text: 'Shoot both on Monday. Edit Tuesday and Thursday. Post Wednesday and Saturday.' },
      { who: 'bob', text: 'Edit blocks are on your calendar. Evenings stay clear.' },
    ],
    panel: { title: 'This week', rows: [['Mon', 'Shoot both'], ['Tue', 'Edit one'], ['Wed', 'Post'], ['Thu', 'Edit two'], ['Fri', 'Plan next week'], ['Sat', 'Post']] },
    keeps: ['Batches the making', 'Keeps evenings clear', 'Holds the schedule'],
  },
]

function panelOf(b: Board, n: number): Item['panel'] {
  if (b.kind === 'weeks') return { title: b.title, rows: b.rows.slice(0, n).map((r) => [r.when, r.what]) }
  if (b.kind === 'days') return { title: b.title, rows: b.days.slice(0, n).map((r) => [r.d, r.what]) }
  return { title: b.title, rows: b.groups.flatMap((g) => g.items.slice(0, 2).map((x): [string, string] => [g.name, x])).slice(0, n) }
}

// Shown on a laptop; the rest are on a phone. Half and half, so the row alternates.
const ON_LAPTOP = new Set(['planning-a-trip', 'moving-home', 'hosting-an-event', 'a-side-project'])

const CASES: Item[] = [
  {
    href: '/use-cases/daily-planning', label: 'Daily planning', line: 'Wake up to a day that already fits.', device: 'phone',
    ask: 'Plan my day.',
    replies: [{ who: 'bob', text: 'Run at 7, the letter draft at 9, the venue call at 4. Lunch is clear.' }],
    panel: { title: 'Today', rows: [['7:00', 'Easy run · 5k'], ['9:00', 'Read the letter draft'], ['4:00', 'Venue call']] },
  },
  ...USE_CASES.map((u): Item => {
    const live = u.replies.filter((r) => r.k === 'now')
    const laptop = ON_LAPTOP.has(u.slug)
    return {
      href: `/use-cases/${u.slug}`, label: u.pill, line: u.title[0], device: laptop ? 'laptop' : 'phone',
      ask: u.ask,
      replies: live.slice(0, laptop ? 2 : 1).map((r) => ({ who: r.who as Agent, text: r.text })),
      panel: panelOf(u.board, laptop ? 7 : 4),
      keeps: u.keeps.map((k) => k.title),
    }
  }),
]

// Laptop, phone, laptop, phone: eight of each.
export const ITEMS: Item[] = (() => {
  const laptops = [...AUDIENCES, ...CASES.filter((c) => c.device === 'laptop')]
  const phones = CASES.filter((c) => c.device === 'phone')
  const mixed = [0, 4, 1, 5, 2, 6, 3, 7].map((i) => laptops[i]).filter(Boolean)
  const out: Item[] = []
  mixed.forEach((l, i) => { out.push(l); if (phones[i]) out.push(phones[i]) })
  return out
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

export function PhoneScreen({ it }: { it: Item }) {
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

function Keeps({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-1.5">
      {items.map((k) => (
        <li key={k} className="flex items-center gap-2 rounded-xl bg-white/70 border border-ink/[0.06] px-3 py-2 text-[0.68rem] text-ink">
          <span className="w-3.5 h-3.5 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0" aria-hidden="true">
            <svg width="7" height="7" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          {k}
        </li>
      ))}
    </ul>
  )
}

export function LaptopScreen({ it }: { it: Item }) {
  return (
    <div className="dev dev-laptop theme-light text-left">
      <div className="dev-lid">
        <div className="dev-screen overflow-hidden bg-[#F6F3EC] flex">
          <div className="dev-rail flex-none w-9 flex flex-col items-center gap-2.5 py-3.5 border-r border-ink/[0.06] bg-white/50" aria-hidden="true">
            <ProductMark size={16} />
            {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`w-4 h-4 rounded-[5px] ${i === 0 ? 'bg-accent/80' : 'bg-ink/10'}`} />)}
          </div>
          <div className="flex-1 min-w-0 grid grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
            <div className="flex flex-col gap-2.5 p-3.5 min-h-0 border-r border-ink/[0.06]">
              <p className="text-[0.68rem] font-semibold text-ink mb-1 truncate">{it.label}</p>
              <Bubble>{it.ask}</Bubble>
              {it.replies.map((r, i) => <div key={r.text} className={i > 0 ? 'max-sm:hidden' : ''}><Reply r={r} /></div>)}
              <div className="mt-auto"><Composer /></div>
            </div>
            <div className="p-3.5 bg-gradient-to-b from-[#E9F0FA] to-[#F6F3EC] min-h-0 overflow-hidden">
              <Panel p={it.panel} className="shadow-[0_18px_30px_-22px_rgba(15,41,66,0.5)]" />
              {it.keeps && <Keeps items={it.keeps} />}
            </div>
          </div>
        </div>
      </div>
      <div className="dev-base" />
    </div>
  )
}


/* The device for the page you are on, shown whole. */
export function PageDevice({ className = '' }: { className?: string }) {
  const path = (usePathname() || '').replace(/\/$/, '')
  const it = ITEMS.find((i) => i.href === path)
  if (!it) return null
  return (
    <div className={`page-device flex justify-center ${className}`}>
      {it.device === 'laptop' ? <LaptopScreen it={it} /> : <PhoneScreen it={it} />}
    </div>
  )
}
