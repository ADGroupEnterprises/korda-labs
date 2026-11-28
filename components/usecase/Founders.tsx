'use client'
import { useEffect, useState } from 'react'
import Reveal from '@/components/Reveal'
import Link from 'next/link'
import { APP_SIGNUP_URL } from '@/lib/links'
import { Face, When, Glyph, PageEnd, mono, type Stage } from './kit'

/* Founders. The page reads like an operations room: a log of what the crew did today, the stack
   drawn into one picture, the decision that waits for you, and a radar of what is coming. */

const LOG: { at: string; who: string; says: string; wait?: boolean; you?: boolean }[] = [
  { at: '06:45', who: 'Zoe', says: 'Briefing ready. Board deck due Thursday. 3 issues waiting on you.' },
  { at: '08:10', who: 'Bob', says: 'Held 2:00 to 4:00 for the pricing page.' },
  { at: '09:32', who: 'Researcher', says: 'Competitor pricing: one page, in your files.' },
  { at: '11:04', who: 'Compass', says: 'Hiring: 2 of 5 interviews done.' },
  { at: '13:15', who: 'Zoe', says: 'Investor update drafted.', wait: true },
  { at: '13:16', who: 'You', says: 'Approved. Sent to 14 people.', you: true },
]

function useCount(max: number, step: number, hold: number) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(max); return }
    const t = setTimeout(() => setN((v) => (v >= max ? 0 : v + 1)), n >= max ? hold : n === 0 ? 500 : step)
    return () => clearTimeout(t)
  }, [n, max, step, hold])
  return n
}

function Log() {
  const n = useCount(LOG.length, 1000, 4500)
  return (
    <div className="p-5 sm:p-8">
      <div className="flex items-center gap-2 mb-5">
        <span className="w-2.5 h-2.5 rounded-full bg-blush" /><span className="w-2.5 h-2.5 rounded-full bg-brass" /><span className="w-2.5 h-2.5 rounded-full bg-sky" />
        <span className="ml-2 font-mono text-xs text-paper/70">today.log</span>
        <span className={`ml-auto ${mono} text-sky hidden sm:block`}>Every action logged</span>
      </div>
      <ol className="space-y-3 font-mono text-[0.78rem] leading-relaxed min-h-[17rem]">
        {LOG.map((l, i) => (
          <li key={l.at} className={`grid grid-cols-[3rem_minmax(0,1fr)] sm:grid-cols-[3rem_6.2rem_minmax(0,1fr)] gap-x-3 transition-all duration-500 ${i < n ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'}`}>
            <span className="text-paper/45">{l.at}</span>
            <span className={`uppercase tracking-wider text-[0.66rem] pt-[2px] ${l.you ? 'text-brass' : 'text-sky'}`}>{l.who}</span>
            <span className="col-start-2 sm:col-start-3 text-paper/90">
              {l.says}
              {l.wait && <span className="ml-2 inline-block rounded-full bg-brass/20 border border-brass/60 text-brass px-2 py-[1px] text-[0.62rem] uppercase tracking-wider">Waiting on your say</span>}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 flex items-center gap-2 font-mono text-xs text-paper/50"><span className="log-caret w-2 h-4 bg-sky inline-block" /> listening</p>
    </div>
  )
}

const svg = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const SOURCES: { name: string; icon: React.ReactNode; says: string }[] = [
  { name: 'Linear', icon: <><circle cx="12" cy="12" r="8" {...svg} /><path d="M8.5 12.3l2.4 2.4 4.6-5" {...svg} /></>, says: '3 issues are waiting on you' },
  { name: 'Gmail', icon: <><rect x="3.5" y="6" width="17" height="12" rx="2.5" {...svg} /><path d="M4.5 8l7.5 5.5L19.5 8" {...svg} /></>, says: '2 investor replies, unanswered since Tuesday' },
  { name: 'Calendar', icon: <><rect x="4" y="5.5" width="16" height="14" rx="3" {...svg} /><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" {...svg} /></>, says: 'Board prep, Thursday 10:00' },
  { name: 'Notion', icon: <><rect x="5" y="4" width="14" height="16" rx="2.5" {...svg} /><path d="M9 9h6M9 13h6M9 17h3" {...svg} /></>, says: 'The launch plan changed yesterday' },
  { name: 'GitHub', icon: <><circle cx="7" cy="6" r="2" {...svg} /><circle cx="7" cy="18" r="2" {...svg} /><circle cx="17" cy="9" r="2" {...svg} /><path d="M7 8v8M17 11c0 3-3 3.5-8 4" {...svg} /></>, says: 'The release branch is green' },
  { name: 'Slack', icon: <path d="M4.5 6.5a2.5 2.5 0 0 1 2.5-2.5h10a2.5 2.5 0 0 1 2.5 2.5v6.5a2.5 2.5 0 0 1-2.5 2.5h-5l-4 3.5v-3.5h-1a2.5 2.5 0 0 1-2.5-2.5z" {...svg} />, says: 'Two people asked about pricing' },
]

function Stack() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-10 sm:mb-14">
          <div className="mb-4"><When k="now" /></div>
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight">Your stack, one picture.</h2>
          <p className="text-ink-soft text-lg mt-3">Six tools go in. One short list comes out.</p>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-[13rem_minmax(0,1fr)_27rem] items-stretch gap-6 lg:gap-0">
          <ul className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 lg:gap-3">
            {SOURCES.map((s, i) => (
              <li key={s.name}><Reveal delay={i * 70}><span className="flex flex-col lg:flex-row items-center gap-2 lg:gap-3 rounded-2xl glass px-3 py-3 lg:h-[3.4rem]"><svg viewBox="0 0 24 24" className="w-5 h-5 text-accent">{s.icon}</svg><span className="text-sm font-semibold text-ink">{s.name}</span></span></Reveal></li>
            ))}
          </ul>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="hidden lg:block w-full h-full" aria-hidden="true">
            {SOURCES.map((s, i) => {
              const y = ((i + 0.5) / SOURCES.length) * 100
              return <path key={s.name} d={`M0 ${y} C 55 ${y}, 45 50, 100 50`} fill="none" stroke="#3D64AE" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="5 7" vectorEffect="non-scaling-stroke" className="funnel-flow" style={{ animationDelay: `${-i * 0.35}s` }} />
            })}
          </svg>
          <span className="lg:hidden mx-auto text-accent" aria-hidden="true"><svg width="20" height="28" viewBox="0 0 20 28" fill="none"><path d="M10 2v22M3 17l7 7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          <Reveal className="self-center">
            <div className="rounded-[1.75rem] glass p-5 sm:p-6 shadow-[0_30px_70px_-34px_rgba(15,41,66,0.5)]">
              <p className="font-display font-bold text-ink text-lg mb-3">This week, in one place</p>
              <ul>
                {SOURCES.map((s) => (
                  <li key={s.name} className="flex items-baseline gap-3 py-2 border-b border-ink/[0.07] last:border-0">
                    <span className={`${mono} text-accent w-16 flex-shrink-0`}>{s.name}</span>
                    <span className="text-sm text-ink">{s.says}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-start gap-3 rounded-2xl bg-white/70 border border-white p-3">
                <Face agent="zoe" size={32} />
                <p className="text-sm text-ink"><span className={`${mono} text-accent block mb-0.5`}>Zoe · Orchestrator</span>Start with the two replies. Drafts are ready for your say.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Decide() {
  return (
    <section className="relative px-6 py-20 sm:py-24">
      <div className="max-w-xl mx-auto text-center">
        <Reveal>
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight leading-[1.05]">Nothing runs <span className="text-accent sm:block">without your say.</span></h2>
          <p className="text-ink-soft text-lg mt-4 mb-10">The crew drafts and prepares. Anything that leaves the building waits for you.</p>
        </Reveal>
        <Reveal delay={150}>
          <div className="rounded-[1.75rem] glass p-5 sm:p-6 text-left">
            <div className="flex items-start gap-3 mb-4">
              <Face agent="zoe" />
              <p className="text-ink text-lg leading-snug pt-0.5">Send the investor update to 14 people?</p>
            </div>
            <div className="rounded-2xl bg-white border border-ink/[0.06] p-4 mb-4">
              <p className="text-sm font-semibold text-ink mb-2">November update</p>
              <span className="block h-2 rounded-full bg-ink/10 mb-2" /><span className="block h-2 rounded-full bg-ink/10 w-5/6 mb-2" /><span className="block h-2 rounded-full bg-ink/10 w-2/3" />
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="approve relative rounded-full bg-accent text-paper btn-pillow px-5 py-2.5 text-sm font-semibold">Approve</span>
              <span className="rounded-full btn-glass px-5 py-2.5 text-sm font-semibold text-ink">Edit</span>
              <span className="rounded-full btn-glass px-5 py-2.5 text-sm font-semibold text-ink">Not now</span>
            </div>
            <p className="mt-4 rounded-xl bg-ink text-paper/90 font-mono text-xs px-3.5 py-2.5"><span className="text-paper/45 mr-3">13:16</span><span className="text-brass uppercase tracking-wider mr-3">You</span>Approved. Logged.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

type Blip = { name: string; glyph: string; k: Stage; r: number; a: number; line?: string }
const BLIPS: Blip[] = [
  { name: 'Web', glyph: 'widget', k: 'now', r: 62, a: 150 }, { name: 'Phone', glyph: 'phone', k: 'now', r: 62, a: 90 }, { name: 'Desktop', glyph: 'plug', k: 'now', r: 62, a: 30 },
  { name: 'Text', glyph: 'text', k: 'next', r: 122, a: 152, line: '“Move my 2 pm and tell Jamie.” “Moved to 4.”' },
  { name: 'Investor crews', glyph: 'crews', k: 'next', r: 122, a: 96, line: 'Your crew and an investor’s crew find thirty minutes.' },
  { name: 'On-phone model', glyph: 'lock', k: 'next', r: 122, a: 38, line: 'Board notes handled on the phone itself.' },
  { name: 'Car', glyph: 'car', k: 'later', r: 182, a: 163, line: 'The briefing, on the drive in.' },
  { name: 'Glasses', glyph: 'glasses', k: 'later', r: 182, a: 124, line: 'The next meeting, and the one decision it needs, on the walk over.' },
  { name: 'Voice', glyph: 'mic', k: 'later', r: 182, a: 78, line: '“What changed since Friday?” Answered while the coffee pours.' },
  { name: 'The office', glyph: 'bulb', k: 'later', r: 182, a: 28, line: 'The room is booked and the deck is up when you walk in.' },
]
const AHEAD = BLIPS.filter((b) => b.line)

function Radar() {
  const [on, setOn] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setOn((v) => (v + 1) % AHEAD.length), 2600)
    return () => clearInterval(t)
  }, [])
  const cur = AHEAD[on]
  const xy = (b: Blip) => ({ x: 200 + b.r * Math.cos((b.a * Math.PI) / 180), y: 214 - b.r * Math.sin((b.a * Math.PI) / 180) })
  return (
    <section className="relative px-6 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto rounded-[2rem] bg-gradient-to-b from-navy to-ink text-paper p-6 sm:p-10 lg:p-12 border border-white/10 shadow-[0_50px_100px_-50px_rgba(15,41,66,0.9)] overflow-hidden">
        <Reveal className="mb-8 sm:mb-10">
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight">On the horizon.</h2>
          <p className="text-paper/70 text-lg mt-3">Not here yet. What is next, and what is further out.</p>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-8 lg:gap-12 items-center">
          <svg viewBox="0 0 400 228" className="w-full h-auto" aria-hidden="true">
            {[62, 122, 182].map((r, i) => (
              <g key={r}>
                <path d={`M ${200 - r} 214 A ${r} ${r} 0 0 1 ${200 + r} 214`} fill="none" stroke="#A7D7FF" strokeOpacity={0.5 - i * 0.13} strokeWidth="1" strokeDasharray={i ? '2 5' : undefined} />
                <text x="200" y={214 - r + 13} textAnchor="middle" fontSize="7" letterSpacing="1.5" fill="#A7D7FF" fillOpacity="0.6" style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}>{['TODAY', 'NEXT', 'LATER'][i]}</text>
              </g>
            ))}
            <line x1="14" y1="214" x2="386" y2="214" stroke="#A7D7FF" strokeOpacity="0.35" />
            <g className="radar-sweep" style={{ transformOrigin: '200px 214px' }}>
              <path d="M200 214 L 200 26 A 188 188 0 0 1 248 32 Z" fill="url(#sweep)" />
              <line x1="200" y1="214" x2="200" y2="26" stroke="#A7D7FF" strokeOpacity="0.7" />
            </g>
            <defs><linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#A7D7FF" stopOpacity="0.28" /><stop offset="1" stopColor="#A7D7FF" stopOpacity="0" /></linearGradient></defs>
            {BLIPS.map((b) => {
              const p = xy(b), hot = b === cur
              return (
                <g key={b.name}>
                  {hot && <circle cx={p.x} cy={p.y} r="11" fill="none" stroke="#E0A96D" strokeOpacity="0.8" className="radar-ping" style={{ transformOrigin: `${p.x}px ${p.y}px` }} />}
                  <circle cx={p.x} cy={p.y} r={hot ? 5 : 3.2} fill={hot ? '#E0A96D' : b.k === 'now' ? '#A7D7FF' : '#FBF9F4'} fillOpacity={b.k === 'later' && !hot ? 0.55 : 1} style={{ transition: 'all 0.4s' }} />
                  <text x={p.x} y={p.y - 9} textAnchor="middle" fontSize="8" fontWeight={hot ? 700 : 500} fill="#FBF9F4" fillOpacity={hot ? 1 : 0.7}>{b.name}</text>
                </g>
              )
            })}
          </svg>
          <ul className="space-y-1.5">
            {AHEAD.map((b, i) => (
              <li key={b.name} className={`rounded-2xl px-4 py-3 border transition-all duration-500 ${on === i ? 'bg-white/10 border-white/20' : 'border-transparent'}`}>
                <p className="flex items-center gap-2.5 mb-0.5">
                  <span className={on === i ? 'text-brass' : 'text-sky'}><Glyph name={b.glyph} size={18} /></span>
                  <span className="font-display font-bold">{b.name}</span>
                  <span className="ml-auto"><When k={b.k} dark /></span>
                </p>
                <p className={`text-sm leading-relaxed transition-colors duration-500 ${on === i ? 'text-paper' : 'text-paper/55'}`}>{b.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function Founders() {
  return (
    <div className="min-h-screen">
      <section className="relative px-6 pt-20 pb-16 sm:pt-28 sm:pb-20">
        <div className="max-w-6xl mx-auto">
          <p style={{ animationDelay: '0.05s' }} className="rise text-accent eyebrow mb-4">For founders</p>
          <h1 style={{ animationDelay: '0.12s' }} className="rise text-[2.6rem] sm:text-6xl xl:text-7xl font-display font-bold tracking-tight leading-[1.02] mb-10 sm:mb-12">
            Run the company. <span className="text-accent lg:block">Your crew runs the day.</span>
          </h1>
          <div style={{ animationDelay: '0.3s' }} className="rise relative">
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-accent/30 via-white/0 to-sky/40 blur-2xl" aria-hidden="true" />
            <div className="relative rounded-[2rem] bg-gradient-to-b from-navy to-ink text-paper border border-white/10 shadow-[0_50px_100px_-50px_rgba(15,41,66,0.9)] grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] overflow-hidden">
              <div className="p-6 sm:p-9 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-white/10">
                <p className="text-paper/85 text-lg sm:text-xl leading-relaxed mb-8">Centerboard connects the tools you already live in. Your crew works the day and writes down everything it did.</p>
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                  <Link href={APP_SIGNUP_URL} className="inline-flex items-center justify-center px-7 py-3.5 text-lg font-semibold rounded-full bg-paper text-ink hover:bg-sky transition-all duration-300">Get Centerboard</Link>
                  <Link href="/products/centerboard" className="inline-flex items-center justify-center px-7 py-3.5 text-lg font-semibold rounded-full border border-paper/40 text-paper hover:bg-paper/10 transition-all duration-300">How it works</Link>
                </div>
              </div>
              <Log />
            </div>
          </div>
        </div>
      </section>
      <Stack />
      <Decide />
      <Radar />
      <PageEnd close="Back to building." />
    </div>
  )
}
