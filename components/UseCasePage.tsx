'use client'
import Link from 'next/link'
import { useRef } from 'react'
import Footer from '@/components/Footer'
import UseCaseLinks from '@/components/UseCaseLinks'
import Reveal from '@/components/Reveal'
import { useScrub, clamp01 } from '@/lib/useScrub'
import { APP_SIGNUP_URL } from '@/lib/links'
import { ProductMark, ZoeBadge, CrewMark } from '@/components/marks/Brand'

/* The "who it is for" pages. Each one is told through a real day: the plan as it stands this
   morning, three moments with the crew, and what Centerboard holds underneath. Centerboard holds;
   the crew does. */

export type Agent = 'zoe' | 'compass' | 'bob' | 'research'
export type PlanRow = { when: string; what: string; state?: 'done' | 'flag' | 'note'; tag?: string }
export type Moment = { time: string; you?: string; agent: Agent; says: string }
export type UseCase = {
  eyebrow: string
  title: [string, string]
  lead: string
  plan: { day: string; rows: PlanRow[] }
  moments: Moment[]
  holds: string[]
  close: string
}

const WHO: Record<Agent, { name: string; role: string }> = {
  zoe: { name: 'Zoe', role: 'Orchestrator' },
  compass: { name: 'Compass', role: 'Goals' },
  bob: { name: 'Bob', role: 'Tasks' },
  research: { name: 'Researcher', role: 'Specialist' },
}

function Face({ agent, size = 36 }: { agent: Agent; size?: number }) {
  return (
    <span className="rounded-full bg-white border border-white shadow-[0_8px_20px_-10px_rgba(15,41,66,0.5)] flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
      {agent === 'zoe' ? <ZoeBadge size={size * 0.62} /> : agent === 'research' ? (
        <svg viewBox="0 0 24 24" width={size * 0.5} height={size * 0.5} fill="none" stroke="#3D64AE" strokeWidth="1.7" strokeLinecap="round"><circle cx="11" cy="11" r="6" /><path d="M15.5 15.5L20 20" /></svg>
      ) : <CrewMark agent={agent === 'compass' ? 'compass' : 'task-manager'} size={size * 0.62} />}
    </span>
  )
}

/* The plan as it stands this morning. Rows arrive one by one; the flagged row lands last. */
function PlanCard({ plan }: { plan: UseCase['plan'] }) {
  return (
    <div className="plan-card relative w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-sky/40 via-white/0 to-sand/60 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-[1.75rem] glass p-5 sm:p-6 shadow-[0_30px_70px_-34px_rgba(15,41,66,0.5)]">
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold text-ink text-lg">{plan.day}</p>
          <span className="flex items-center gap-1.5 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-ink-soft"><ProductMark size={14} /> Centerboard</span>
        </div>
        <ul className="space-y-2">
          {plan.rows.map((r, i) => (
            <li key={r.what} style={{ animationDelay: `${0.35 + i * 0.22}s` }} className={`rise rounded-2xl px-3.5 py-3 border ${r.state === 'flag' ? 'bg-sand/70 border-brass/50' : 'bg-white/80 border-ink/[0.06]'}`}>
              <div className="flex items-center gap-3">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border ${r.state === 'done' ? 'bg-accent border-accent' : r.state === 'flag' ? 'border-brass bg-white' : 'border-ink/20 bg-white'}`}>
                  {r.state === 'done' && <svg width="10" height="10" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  {r.state === 'flag' && <span className="w-1.5 h-1.5 rounded-full bg-brass plan-pulse" />}
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em] text-ink-soft w-[4.6rem] flex-shrink-0">{r.when}</span>
                <span className={`text-sm font-medium ${r.state === 'done' ? 'text-ink-soft line-through' : 'text-ink'}`}>{r.what}</span>
              </div>
              {r.tag && <p className={`mt-1.5 ml-8 text-xs ${r.state === 'flag' ? 'text-copper' : 'text-accent'}`}>{r.tag}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* Three moments down a line that fills as you scroll. */
function Day({ moments }: { moments: Moment[] }) {
  const ref = useRef<HTMLDivElement>(null)
  useScrub(ref, (rect, vh, still) => {
    ref.current!.style.setProperty('--p', String(still ? 1 : clamp01((vh * 0.62 - rect.top) / rect.height)))
  })
  return (
    <div ref={ref} className="relative" style={{ ['--p' as string]: 0 }}>
      <span className="absolute left-[1.05rem] sm:left-[7.5rem] top-2 bottom-2 w-[2px] rounded-full bg-ink/10 overflow-hidden" aria-hidden="true">
        <span className="block w-full h-full bg-accent origin-top" style={{ transform: 'scaleY(var(--p))' }} />
      </span>
      <ol className="space-y-12 sm:space-y-16">
        {moments.map((m, i) => (
          <li key={m.time} className="relative pl-12 sm:pl-[10.5rem]">
            <span className="absolute left-[0.55rem] sm:left-[7rem] top-1 w-[1.1rem] h-[1.1rem] rounded-full bg-paper border-2 border-accent" aria-hidden="true" />
            <p className="sm:absolute sm:left-0 sm:top-0.5 sm:w-24 sm:text-right font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-soft mb-3 sm:mb-0">{m.time}</p>
            <Reveal delay={i * 60}>
              <div className="max-w-xl space-y-3">
                {m.you && (
                  <p className="ml-auto w-fit max-w-[90%] rounded-[18px_18px_5px_18px] border border-accent/20 bg-gradient-to-b from-sky-soft to-mist px-4 py-2.5 text-[0.95rem] text-ink">{m.you}</p>
                )}
                <div className="flex items-start gap-3">
                  <Face agent={m.agent} />
                  <div className="rounded-[5px_18px_18px_18px] glass px-4 py-3">
                    <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-accent mb-1">{WHO[m.agent].name} · {WHO[m.agent].role}</p>
                    <p className="text-[0.95rem] text-ink leading-relaxed">{m.says}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function UseCasePage({ eyebrow, title, lead, plan, moments, holds, close }: UseCase) {
  return (
    <div className="min-h-screen">
      {/* Hero: the pitch, and this morning's plan */}
      <section className="relative px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-14 lg:gap-10 items-center">
          <div>
            <p style={{ animationDelay: '0.05s' }} className="rise text-accent eyebrow mb-4">{eyebrow}</p>
            <h1 style={{ animationDelay: '0.12s' }} className="rise text-[2.6rem] sm:text-6xl xl:text-7xl font-display font-bold tracking-tight leading-[1.02] mb-6">
              {title[0]}
              <br />
              <span className="text-accent">{title[1]}</span>
            </h1>
            <p style={{ animationDelay: '0.24s' }} className="rise text-ink-soft text-lg sm:text-xl leading-relaxed max-w-xl mb-9">{lead}</p>
            <div style={{ animationDelay: '0.36s' }} className="rise flex flex-col sm:flex-row gap-3">
              <Link href={APP_SIGNUP_URL} className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full bg-accent text-paper btn-pillow transition-all duration-300">Get Centerboard</Link>
              <Link href="/products/centerboard" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full btn-glass text-ink hover:text-accent transition-all duration-300">How it works</Link>
            </div>
          </div>
          <PlanCard plan={plan} />
        </div>
      </section>

      {/* A day */}
      <section className="relative px-6 py-20 sm:py-28">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight mb-14 sm:mb-20">A day with your crew.</h2>
          </Reveal>
          <Day moments={moments} />
        </div>
      </section>

      {/* What Centerboard holds */}
      <section className="relative px-6 py-20 sm:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="font-display font-bold text-ink text-3xl sm:text-4xl tracking-tight mb-8">All of it, in one place.</h2>
          </Reveal>
          <ul className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {holds.map((h, i) => (
              <li key={h}><Reveal delay={i * 70}><span className="inline-block rounded-full glass px-4 py-2 sm:px-5 sm:py-2.5 text-sm sm:text-base font-medium text-ink">{h}</span></Reveal></li>
            ))}
          </ul>
          <Reveal delay={holds.length * 70}>
            <p className="mt-8 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-ink-soft">Off until you turn it on · Never sold · Never trained on</p>
          </Reveal>
        </div>
      </section>

      {/* Close */}
      <section className="relative px-6 pt-10 pb-24 text-center">
        <Reveal>
          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-5xl mb-4">{close}</h2>
          <p className="text-ink-soft mb-8">Free on web.</p>
          <Link href={APP_SIGNUP_URL} className="inline-flex items-center justify-center px-10 py-4 text-lg font-semibold rounded-full bg-accent text-paper btn-pillow transition-all duration-300">Get Centerboard</Link>
        </Reveal>
      </section>

      <UseCaseLinks />
      <Footer />
    </div>
  )
}
