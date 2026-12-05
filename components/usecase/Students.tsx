'use client'
import { useEffect, useState } from 'react'
import Reveal from '@/components/Reveal'
import { PageDevice } from './Devices'
import { ProductMark } from '@/components/marks/Brand'
import { Face, When, Glyph, HeroCopy, PageEnd, mono, WHO, type Agent, type Stage } from './kit'

/* Students. The week is a load to spread: a chart that rebalances, a lock screen that catches you
   between classes, and a clock of where the day is headed. */

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const BEFORE = [1, 1, 2, 6, 0, 0, 2]
const AFTER = [3, 3, 3, 1, 0, 0, 2]

function useFlip(ms: number) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOn(true); return }
    const t = setInterval(() => setOn((v) => !v), ms)
    return () => clearInterval(t)
  }, [ms])
  return on
}

function Load() {
  const after = useFlip(4200)
  const hours = after ? AFTER : BEFORE
  return (
    <div style={{ animationDelay: '0.4s' }} className="rise relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-sky/40 via-white/0 to-sand/60 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-[1.75rem] glass p-5 sm:p-6 shadow-[0_30px_70px_-34px_rgba(15,41,66,0.5)]">
        <div className="flex items-center justify-between mb-6">
          <p className="font-display font-bold text-ink text-lg">Study load</p>
          <span className="flex rounded-full bg-ink/[0.06] p-0.5 text-[0.68rem] font-semibold">
            <span className={`rounded-full px-2.5 py-1 transition-all duration-500 ${after ? 'text-ink-soft' : 'bg-white text-ink shadow-sm'}`}>Before</span>
            <span className={`rounded-full px-2.5 py-1 transition-all duration-500 ${after ? 'bg-accent text-paper shadow-sm' : 'text-ink-soft'}`}>With your crew</span>
          </span>
        </div>
        <div className="relative h-44 flex items-end gap-2 sm:gap-3">
          <span className="absolute inset-x-0 border-t border-dashed border-ink/20" style={{ bottom: '50%' }} aria-hidden="true" />
          <span className={`absolute right-0 ${mono} text-ink-soft`} style={{ bottom: 'calc(50% + 4px)' }}>3 h</span>
          {hours.map((h, i) => (
            <span key={i} className="relative flex-1 h-full flex items-end">
              {i === 3 && <span className={`absolute left-1/2 -translate-x-1/2 -top-1 whitespace-nowrap rounded-full bg-navy text-paper px-2 py-0.5 text-[0.56rem] font-semibold transition-opacity duration-500`}>Shift 4 to 9</span>}
              {i === 4 && <span className="absolute left-1/2 -translate-x-1/2 bottom-2 whitespace-nowrap rounded-full bg-sand border border-brass/60 text-copper px-2 py-0.5 text-[0.56rem] font-semibold">Midterm</span>}
              <span
                className={`w-full rounded-t-xl transition-all duration-[900ms] ease-[cubic-bezier(0.3,0.7,0.2,1)] ${!after && i === 3 ? 'bg-gradient-to-t from-brass to-blush' : 'bg-gradient-to-t from-accent to-[#5B86D6]'}`}
                style={{ height: `${(h / 6) * 100}%`, minHeight: h ? 6 : 0 }}
              />
            </span>
          ))}
        </div>
        <div className="flex gap-2 sm:gap-3 mt-2 mb-5">
          {DAYS.map((d, i) => <span key={i} className={`flex-1 text-center ${mono} ${i === 3 ? 'text-copper' : 'text-ink-soft'}`}>{d}</span>)}
        </div>
        <div className="flex items-start gap-3 rounded-2xl bg-white/70 border border-white p-3">
          <Face agent="zoe" size={32} />
          <p className="text-sm text-ink leading-relaxed"><span className={`${mono} text-accent block mb-0.5`}>Zoe · Orchestrator</span>You work Thursday night, so chem review starts today.</p>
        </div>
      </div>
    </div>
  )
}

const NOTES: { agent: Agent; at: string; says: string }[] = [
  { agent: 'zoe', at: '7:30 am', says: 'Econ is due Wednesday. Chem review starts today, 4 to 5:30.' },
  { agent: 'bob', at: '11:05 am', says: 'History paper moved to the 21st. Your draft block is now the 17th.' },
  { agent: 'research', at: '2:40 pm', says: 'Five sources for the history paper, in your files.' },
  { agent: 'compass', at: 'Sunday', says: 'The gym went quiet for two weeks. Tuesday after lab?' },
]

function LockScreen() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        <Reveal className="lg:order-2 lg:pl-8">
          <div className="mb-4"><When k="now" /></div>
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight leading-[1.05]">It finds you<br /><span className="text-accent">between classes.</span></h2>
          <p className="text-ink-soft text-lg mt-4 max-w-sm">Four nudges in a day. You never opened Centerboard.</p>
        </Reveal>
        <div className="relative mx-auto w-[17.5rem] lg:order-1">
          <div className="rounded-[2.7rem] bg-ink p-2 shadow-[0_40px_80px_-30px_rgba(15,41,66,0.7)]">
            <div className="relative rounded-[2.2rem] overflow-hidden bg-gradient-to-b from-[#1B3350] via-[#3D64AE] to-[#A7D7FF] h-[35rem] px-3 pt-12 pb-4 text-white">
              <span className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-full bg-black" aria-hidden="true" />
              <p className="text-center text-sm font-medium opacity-90">Tuesday, November 17</p>
              <p className="text-center font-display font-bold text-6xl leading-none mt-1 mb-6">2:41</p>
              <div className="space-y-2">
                {NOTES.map((n, i) => (
                  <Reveal key={n.at} delay={300 + i * 380}>
                    <div className="rounded-2xl bg-white/25 border border-white/30 backdrop-blur-md px-3 py-2.5">
                      <p className="flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-wide opacity-90 mb-0.5">
                        <span className="w-4 h-4 rounded-[5px] bg-white flex items-center justify-center"><ProductMark size={10} /></span>
                        {WHO[n.agent].name}<span className="ml-auto font-normal normal-case opacity-80">{n.at}</span>
                      </p>
                      <p className="text-[0.78rem] leading-snug">{n.says}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const STOPS: { at: string; hour: number; where: string; glyph: string; k: Stage; line: string }[] = [
  { at: '8:10 am', hour: 8.17, where: 'Walking to class', glyph: 'earbuds', k: 'later', line: '“Two things today: econ at 9, lab at 2.”' },
  { at: '10:00 am', hour: 10, where: 'In lecture', glyph: 'glasses', k: 'later', line: 'The deadline on the slide lands in your plan.' },
  { at: '1:00 pm', hour: 13, where: 'In lab', glyph: 'notebook', k: 'next', line: 'Write “read ch. 7 by Fri”. It becomes a task.' },
  { at: '3:30 pm', hour: 15.5, where: 'Group project', glyph: 'crews', k: 'next', line: 'Four calendars. The crews find the one free hour.' },
  { at: '6:00 pm', hour: 18, where: 'On the bus', glyph: 'text', k: 'next', line: '“What’s due tomorrow?” “Econ set, 9 am.”' },
  { at: '11:00 pm', hour: 23, where: 'In your room', glyph: 'lock', k: 'next', line: 'Private notes handled on the phone itself.' },
]
const deg = (h: number) => ((h - 7) / 17) * 360

function Stop({ s, i, on }: { s: typeof STOPS[number]; i: number; on: boolean }) {
  return (
    <div className={`rounded-2xl p-4 border transition-all duration-500 ${on ? 'glass border-accent/40 shadow-[0_18px_40px_-22px_rgba(61,100,174,0.7)] -translate-y-0.5' : 'bg-white/40 border-white/60'}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[0.68rem] font-bold transition-colors duration-500 ${on ? 'bg-accent text-paper' : 'bg-ink/10 text-ink-soft'}`}>{i + 1}</span>
        <span className={`${mono} text-ink-soft`}>{s.at} · {s.where}</span>
        <span className="ml-auto"><When k={s.k} /></span>
      </div>
      <p className="text-ink leading-snug">{s.line}</p>
    </div>
  )
}

function Dial() {
  const [on, setOn] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setOn((v) => (v + 1) % STOPS.length), 2600)
    return () => clearInterval(t)
  }, [])
  const cur = STOPS[on]
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-12 sm:mb-16">
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight">A day on campus, later.</h2>
          <p className="text-ink-soft text-lg mt-3">Not here yet. Where the same plan follows you next.</p>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-10 items-center">
          <div className="hidden lg:flex flex-col gap-4">{[5, 4, 3].map((i) => <Stop key={i} s={STOPS[i]} i={i} on={on === i} />)}</div>
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full" aria-hidden="true">
              <circle cx="100" cy="100" r="86" fill="rgba(255,255,255,0.55)" stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
              {Array.from({ length: 34 }).map((_, i) => (
                <line key={i} x1="100" y1="20" x2="100" y2={i % 2 ? 23 : 26} stroke="#27405A" strokeOpacity="0.25" strokeWidth="1" transform={`rotate(${(i / 34) * 360} 100 100)`} />
              ))}
              <line x1="100" y1="46" x2="100" y2="26" stroke="#3D64AE" strokeWidth="2.5" strokeLinecap="round" style={{ transformOrigin: '100px 100px', transform: `rotate(${deg(cur.hour)}deg)`, transition: 'transform 0.9s cubic-bezier(0.3,0.7,0.2,1)' }} />
              {STOPS.map((s, i) => {
                const a = (deg(s.hour) - 90) * (Math.PI / 180), x = 100 + 86 * Math.cos(a), y = 100 + 86 * Math.sin(a)
                return (
                  <g key={s.at}>
                    <circle cx={x} cy={y} r={on === i ? 9 : 7} fill={on === i ? '#3D64AE' : '#fff'} stroke="#3D64AE" strokeWidth="1.5" style={{ transition: 'all 0.5s' }} />
                    <text x={x} y={y + 3} textAnchor="middle" fontSize="8" fontWeight="700" fill={on === i ? '#fff' : '#3D64AE'}>{i + 1}</text>
                  </g>
                )
              })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-accent mb-2"><Glyph name={cur.glyph} size={26} /></span>
              <p className="font-display font-bold text-ink text-2xl leading-none">{cur.at}</p>
              <p className={`${mono} text-ink-soft mt-1.5`}>{cur.where}</p>
            </div>
          </div>
          <div className="hidden lg:flex flex-col gap-4">{[0, 1, 2].map((i) => <Stop key={i} s={STOPS[i]} i={i} on={on === i} />)}</div>
          <div className="lg:hidden flex flex-col gap-3">{STOPS.map((s, i) => <Stop key={i} s={s} i={i} on={on === i} />)}</div>
        </div>
        <Reveal className="mt-12 flex flex-wrap items-center justify-center gap-2.5">
          <span className={`${mono} text-ink-soft mr-1`}>And, later, the rest of campus</span>
          {['Your course site', 'The campus calendar', 'Your library account'].map((t) => (
            <span key={t} className="rounded-full border border-dashed border-ink/30 bg-white/40 px-3.5 py-1.5 text-sm text-ink">{t}</span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

export default function Students() {
  return (
    <div className="min-h-screen">
      <section className="relative px-6 pt-20 pb-20 sm:pt-28 sm:pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-14 lg:gap-10 items-center">
          <HeroCopy eyebrow="For students" title={['Classes, deadlines, a life.', 'One plan.']} lead="Centerboard holds your due dates, shifts and study plan. Your crew spreads the load before the week tips over." />
          <Load />
        </div>
      </section>
      <section className="relative px-6 pb-20 sm:pb-28 overflow-hidden"><PageDevice /></section>
      <LockScreen />
      <Dial />
      <PageEnd close="Pass the class. Keep the life." />
    </div>
  )
}
