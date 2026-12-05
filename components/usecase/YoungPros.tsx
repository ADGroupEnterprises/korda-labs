'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Reveal from '@/components/Reveal'
import { PageDevice } from './Devices'
import { useScrub, clamp01 } from '@/lib/useScrub'
import { Face, When, Glyph, HeroCopy, PageEnd, mono, WHO, type Agent, type Stage } from './kit'

/* Young professionals. The job is a fixed block on the calendar; Centerboard is for everything around
   it. A two-lane day where the crew moves the gym when work runs long, six parts of a life on one
   plan, and what you will wear later. */

type Block = { lane: 0 | 1; a: number; b: number; label: string; tone?: 'busy' | 'late' | 'moved' }

function useFlip(ms: number) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(true); return }
    const t = setInterval(() => setOn((v) => !v), ms)
    return () => clearInterval(t)
  }, [ms])
  return on
}

function Strip({ from, to, late, className = '' }: { from: number; to: number; late: boolean; className?: string }) {
  const blocks: Block[] = [
    { lane: 0, a: 9, b: 12.25, label: 'At work', tone: 'busy' },
    { lane: 0, a: 13.25, b: late ? 18.75 : 17.5, label: late ? 'At work, running late' : 'At work', tone: late ? 'late' : 'busy' },
    { lane: 1, a: 7, b: 8, label: 'Run' },
    { lane: 1, a: 12.25, b: 13.25, label: 'Lunch' },
    { lane: 1, a: late ? 19.25 : 18, b: late ? 20.25 : 19, label: 'Gym', tone: late ? 'moved' : undefined },
    { lane: 1, a: 20.5, b: 21.75, label: 'Spanish' },
  ]
  const span = to - from
  const pct = (h: number) => `${(clamp01((h - from) / span)) * 100}%`
  const hours = Array.from({ length: span + 1 }, (_, i) => from + i)
  const tone = (t?: Block['tone'], lane?: number) =>
    t === 'busy' ? 'border-ink/10 text-ink-soft bg-[repeating-linear-gradient(135deg,rgba(15,41,66,0.07)_0_6px,rgba(15,41,66,0.02)_6px_12px)]'
    : t === 'late' ? 'bg-sand border-brass text-copper'
    : t === 'moved' ? 'bg-accent text-paper border-accent shadow-[0_10px_24px_-10px_rgba(61,100,174,0.9)]'
    : lane === 0 ? 'bg-sky-soft border-accent/20 text-ink' : 'bg-white border-ink/10 text-ink'
  return (
    <div className={className}>
      {[0, 1].map((lane) => (
        <div key={lane} className="relative mb-2">
          <span className={`${mono} text-ink-soft block mb-1`}>{lane === 0 ? 'Your job' : 'Your life'}<span className="hidden sm:inline">{lane === 0 ? ' · from your calendar' : ' · kept by your crew'}</span></span>
          <div className="relative h-12 sm:h-14 rounded-xl bg-ink/[0.04]">
            {blocks.filter((b) => b.lane === lane && b.b > from && b.a < to).map((b) => (
              <span key={b.label} title={b.label} className={`absolute top-1 bottom-1 rounded-lg border px-1.5 sm:px-2 flex items-center text-[0.66rem] sm:text-xs font-semibold overflow-hidden whitespace-nowrap transition-all duration-[900ms] ease-[cubic-bezier(0.3,0.7,0.2,1)] ${tone(b.tone, lane)}`} style={{ left: pct(b.a), width: `calc(${pct(b.b)} - ${pct(b.a)} - 3px)` }}>
                {b.label}
              </span>
            ))}
          </div>
        </div>
      ))}
      <div className="relative h-5 mt-1">
        {hours.map((h, i) => (
          <span key={h} className={`absolute -translate-x-1/2 ${mono} text-ink-soft ${i % 2 ? 'hidden sm:block' : ''}`} style={{ left: `${(i / span) * 100}%` }}>{h > 12 ? h - 12 : h}{h === from ? (h < 12 ? 'a' : 'p') : ''}</span>
        ))}
      </div>
    </div>
  )
}

function Day() {
  const late = useFlip(4500)
  return (
    <div style={{ animationDelay: '0.4s' }} className="rise relative -mx-6 mt-14 sm:mt-20">
      <div className="border-y border-white/80 bg-white/45 backdrop-blur-md px-6 sm:px-10 py-6 sm:py-8 shadow-[0_30px_70px_-50px_rgba(15,41,66,0.6)]">
        <div className="flex items-center justify-between mb-4 max-w-[110rem] mx-auto">
          <p className="font-display font-bold text-ink text-lg sm:text-xl">Wednesday</p>
          <When k="now" />
        </div>
        <div className="max-w-[110rem] mx-auto">
          <Strip from={7} to={22} late={late} className="hidden sm:block" />
          <Strip from={16} to={22} late={late} className="sm:hidden" />
        </div>
      </div>
      <div className="px-6 mt-6 flex justify-center">
        <div className="flex items-start gap-3 rounded-[5px_22px_22px_22px] glass px-4 py-3 max-w-lg min-h-[4.3rem]">
          <Face agent="bob" />
          <p className="text-sm sm:text-[0.95rem] text-ink"><span className={`${mono} text-accent block mb-0.5`}>Bob · Tasks</span>
            {late ? 'Work ran long. Gym moved to 7:15. Still on.' : 'Gym at 6, Spanish at 8:30. Both fit around work today.'}
          </p>
        </div>
      </div>
    </div>
  )
}

type Area = { name: string; src: string; agent: Agent; says: string; art: ReactNode }
const dot = 'w-2.5 h-2.5 rounded-full'
const AREAS: Area[] = [
  { name: 'Health', src: 'Oura · Apple Health · Strava', agent: 'zoe', says: 'Five hours of sleep. The hard workout moves to Thursday.',
    art: <div className="flex items-end gap-2 h-14">{[7.5, 7, 6.5, 8, 7, 7.5, 5].map((h, i) => <span key={i} className={`flex-1 rounded-t-lg ${i === 6 ? 'bg-gradient-to-t from-brass to-blush' : 'bg-sky'}`} style={{ height: `${(h / 8) * 100}%` }} />)}</div> },
  { name: 'Money', src: 'Calendar · Files', agent: 'research', says: 'The lease decision is due Friday. Three places, compared.',
    art: <ul className="space-y-1.5 text-sm">{[['Elm St', '$1,780', 'laundry'], ['Near the Blue Line', '$1,850', '8 min walk'], ['Oak Ave', '$1,895', 'laundry']].map(([a, p, n]) => <li key={a} className="flex items-center justify-between rounded-lg bg-white border border-ink/[0.06] px-3 py-1.5"><span className="font-medium text-ink">{a}</span><span className="text-ink-soft"><span className="font-mono text-xs text-ink mr-2">{p}</span>{n}</span></li>)}</ul> },
  { name: 'Friends', src: 'Calendar', agent: 'bob', says: 'Priya’s birthday is the 9th. Gift reminder set for the 5th.',
    art: <div className="flex items-center gap-3"><span className="w-14 h-14 rounded-2xl bg-white border border-ink/[0.07] shadow-sm flex flex-col items-center justify-center"><span className="font-mono text-[0.5rem] uppercase text-copper">Sat</span><span className="font-display font-bold text-2xl leading-none text-ink">9</span></span><span className="rounded-full bg-sky-soft border border-accent/20 px-3 py-1.5 text-sm font-medium text-ink">Gift · the 5th</span></div> },
  { name: 'Home', src: 'Calendar · Gmail', agent: 'bob', says: 'Renter’s insurance renews on the 12th. Reminder set, and the policy is in your files.',
    art: <ul className="space-y-1.5 text-sm">{[['Renter’s insurance', 'renews the 12th'], ['Air filter', 'every 3 months'], ['Plants', 'Sundays']].map(([a, n]) => <li key={a} className="flex items-center justify-between rounded-lg bg-white border border-ink/[0.06] px-3 py-1.5"><span className="font-medium text-ink">{a}</span><span className="text-ink-soft">{n}</span></li>)}</ul> },
  { name: 'Hobbies', src: 'Goals', agent: 'compass', says: 'Saturday 9 to 11 is protected for pottery.',
    art: <div className="flex gap-1.5">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className={`flex-1 rounded-xl py-3 text-center text-xs font-semibold ${i === 5 ? 'bg-accent text-paper btn-pillow' : 'bg-ink/[0.05] text-ink-soft'}`}>{d}</span>)}</div> },
  { name: 'Learning', src: 'Goals', agent: 'compass', says: 'Spanish went quiet for nine days. Fifteen minutes at 8?',
    art: <div className="flex items-center gap-2">{Array.from({ length: 9 }).map((_, i) => <span key={i} className={`${dot} border border-ink/25`} />)}<span className={`${dot} bg-accent plan-pulse`} /><span className="ml-1 font-mono text-[0.62rem] uppercase tracking-wider text-accent">Tomorrow 8:00</span></div> },
]

function Life() {
  const [on, setOn] = useState(0)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setOn((v) => (v + 1) % AREAS.length), 4500)
    return () => clearInterval(t)
  }, [tick])
  const a = AREAS[on]
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal><h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight mb-10 sm:mb-14">One plan for all of it.</h2></Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-8 lg:gap-14 items-start">
          <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-0" role="tablist">
            {AREAS.map((x, i) => (
              <button key={x.name} role="tab" aria-selected={on === i} onClick={() => { setOn(i); setTick((t) => t + 1) }}
                className={`relative text-left font-display font-bold transition-colors duration-500 rounded-full px-4 py-2 text-sm border lg:rounded-none lg:px-0 lg:py-2.5 lg:text-[2.6rem] lg:leading-tight lg:border-0 lg:bg-transparent ${on === i ? 'bg-accent text-paper border-accent lg:text-ink' : 'bg-white/60 border-white text-ink lg:text-ink/25 hover:lg:text-ink/60'}`}>
                {x.name}
                {on === i && <span key={tick + '-' + on} className="tab-fill hidden lg:block absolute left-0 bottom-0 h-[3px] w-40 rounded-full bg-accent origin-left" />}
              </button>
            ))}
          </div>
          <div key={on} className="rise rounded-[1.75rem] glass p-6 sm:p-8 min-h-[19rem] flex flex-col">
            <div className="flex items-center justify-between gap-3 mb-6">
              <span className={`${mono} text-ink-soft`}>From {a.src}</span>
              <When k="now" />
            </div>
            <div className="rounded-2xl bg-white/60 border border-white p-4 sm:p-5 mb-5">{a.art}</div>
            <div className="mt-auto flex items-start gap-3">
              <Face agent={a.agent} />
              <p className="text-ink text-lg leading-snug"><span className={`${mono} text-accent block mb-1`}>{WHO[a.agent].name} · {WHO[a.agent].role}</span>{a.says}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const WORN: { where: string; glyph: string; k: Stage; title: string; line: string }[] = [
  { where: 'Eyes', glyph: 'glasses', k: 'later', title: 'A glance, not a screen.', line: 'Passing the pharmacy: “Your prescription is ready.”' },
  { where: 'Ears', glyph: 'earbuds', k: 'later', title: 'Ask on the walk home.', line: '“What’s left today?” “Gym at 7:15, then Spanish.”' },
  { where: 'Wrist', glyph: 'watch', k: 'later', title: 'A tap on the wrist.', line: 'Leave in ten for dinner.' },
  { where: 'Pocket', glyph: 'phone', k: 'next', title: 'Your day on the home screen.', line: 'Widgets, and a model on the phone for private things.' },
]

function OnYou() {
  const ref = useRef<HTMLDivElement>(null)
  useScrub(ref, (rect, vh, still) => {
    ref.current!.style.setProperty('--p', String(still ? 1 : clamp01((vh * 0.7 - rect.top) / rect.height)))
  })
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="max-w-5xl mx-auto">
        <Reveal className="text-center mb-14 sm:mb-20">
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight">On you, later.</h2>
          <p className="text-ink-soft text-lg mt-3">Not here yet. The same plan, on whatever you wear.</p>
        </Reveal>
        <div ref={ref} className="relative" style={{ ['--p' as string]: 0 }}>
          <span className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 rounded-full bg-ink/10 overflow-hidden" aria-hidden="true">
            <span className="block w-full h-full bg-accent origin-top" style={{ transform: 'scaleY(var(--p))' }} />
          </span>
          <ol className="space-y-10 sm:space-y-14">
            {WORN.map((w, i) => (
              <li key={w.where} className="relative lg:grid lg:grid-cols-2 lg:gap-24 items-center">
                <span className="absolute left-6 lg:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
                  <span className="w-12 h-12 rounded-2xl bg-white border border-accent/30 shadow-[0_10px_24px_-12px_rgba(61,100,174,0.8)] flex items-center justify-center text-accent"><Glyph name={w.glyph} size={24} /></span>
                </span>
                <div className={`pl-16 lg:pl-0 ${i % 2 ? 'lg:col-start-1 lg:text-right' : 'lg:col-start-2'}`}>
                  <Reveal>
                    <div className={`flex items-center gap-2.5 mb-2 ${i % 2 ? 'lg:justify-end' : ''}`}>
                      <span className={`${mono} text-ink-soft`}>{w.where}</span><When k={w.k} />
                    </div>
                    <h3 className="font-display font-bold text-ink text-2xl sm:text-3xl mb-1.5">{w.title}</h3>
                    <p className="text-ink-soft text-lg leading-relaxed">{w.line}</p>
                  </Reveal>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] gap-5">
          <Reveal>
            <div className="h-full rounded-[1.75rem] glass p-6 sm:p-8">
              <div className="mb-3"><When k="next" /></div>
              <h3 className="font-display font-bold text-ink text-2xl sm:text-3xl leading-tight mb-2">And between friends.</h3>
              <p className="text-ink-soft text-lg mb-6">Dinner for five. The crews settle on a night, so the group chat does not have to.</p>
              <div className="space-y-4">
                <p className="w-fit rounded-[5px_18px_18px_18px] bg-white border border-ink/[0.07] px-4 py-2.5 text-ink shadow-sm">Which night works for dinner?</p>
                <div className="flex items-center gap-2">
                  <Face agent="zoe" size={48} />
                  <span className="relative flex-1 h-px bg-accent/30"><span className="crew-dot absolute top-1/2 w-2 h-2 -mt-1 rounded-full bg-accent" /><span className="crew-dot crew-dot-back absolute top-1/2 w-2 h-2 -mt-1 rounded-full bg-brass" /></span>
                  <span className="flex -space-x-3">{[0, 1, 2, 3].map((i) => <Face key={i} agent="zoe" size={40} />)}</span>
                </div>
                <p className="ml-auto w-fit rounded-[18px_18px_5px_18px] border border-accent/25 bg-gradient-to-b from-sky-soft to-mist px-4 py-2.5 font-medium text-ink">Thursday, 7 pm works for all five.</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={140}>
            <div className="h-full rounded-[1.75rem] bg-gradient-to-b from-navy to-ink text-paper p-6 sm:p-8 flex flex-col">
              <div className="mb-3"><When k="later" dark /></div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight mb-2">And back at home.</h3>
              <p className="text-paper/70 text-lg mb-6">A robot that works from your plan while you are out.</p>
              <div className="mt-auto flex items-center gap-4">
                <span className="robot-bob w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-sky flex-shrink-0"><Glyph name="robot" size={36} /></span>
                <ul className="space-y-1.5 text-sm">
                  {[['Laundry folded', true], ['Gym bag by the door', true], ['Dinner started at 6:40', false]].map(([t, done]) => (
                    <li key={String(t)} className="flex items-center gap-2.5">
                      <span className={`w-4 h-4 rounded-full flex items-center justify-center border flex-shrink-0 ${done ? 'bg-sky border-sky' : 'border-paper/40'}`}>{done && <svg width="8" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="#0F2942" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
                      <span className={done ? 'text-paper/60' : 'font-medium'}>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function YoungPros() {
  return (
    <div className="min-h-screen">
      <section className="relative px-6 pt-20 pb-20 sm:pt-28 sm:pb-24">
        <HeroCopy center eyebrow="For young professionals" title={['Do it all.', 'Without holding it all.']} lead="Health, friends, money, the things you keep meaning to do. Centerboard holds them. Your crew fits them around the job." />
        <Day />
      </section>
      <section className="relative px-6 pb-20 sm:pb-28 overflow-hidden"><PageDevice /></section>
      <Life />
      <OnYou />
      <PageEnd close="More done. Less carried." />
    </div>
  )
}
