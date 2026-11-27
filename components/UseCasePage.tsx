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
export type Next =
  | { kind: 'crew'; title: string; line: string; theirs: string; ask: string; result: string }
  | { kind: 'text'; title: string; line: string; you: string; reply: string }
  | { kind: 'notebook'; title: string; line: string; written: string; becomes: string }
  | { kind: 'widget'; title: string; line: string; rows: string[] }
  | { kind: 'phone'; title: string; line: string }
  | { kind: 'home'; title: string; line: string }
export type UseCase = {
  eyebrow: string
  title: [string, string]
  lead: string
  plan: { day: string; rows: PlanRow[] }
  moments: Moment[]
  holds: string[]
  next: Next[]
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

/* Where it is going: small pictures of things that are planned, never passed off as shipped. */
function NextArt({ n }: { n: Next }) {
  if (n.kind === 'crew') return (
    <div className="h-full flex flex-col justify-center gap-6 sm:gap-8 py-2">
      <p className="next-pop w-fit max-w-[80%] rounded-[5px_18px_18px_18px] bg-white border border-ink/[0.07] px-4 py-2.5 text-sm sm:text-base text-ink shadow-sm">{n.ask}</p>
      <div className="flex items-center justify-center gap-3 sm:gap-6">
        <div className="flex flex-col items-center gap-2"><Face agent="zoe" size={72} /><span className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-ink-soft">Your crew</span></div>
        <span className="relative flex-1 h-px bg-accent/30" aria-hidden="true">
          <span className="crew-dot absolute top-1/2 w-2.5 h-2.5 -mt-[5px] rounded-full bg-accent" />
          <span className="crew-dot crew-dot-back absolute top-1/2 w-2.5 h-2.5 -mt-[5px] rounded-full bg-brass" />
        </span>
        <div className="flex flex-col items-center gap-2"><Face agent="zoe" size={72} /><span className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-ink-soft text-center">{n.theirs}</span></div>
      </div>
      <p className="next-pop ml-auto w-fit max-w-[80%] rounded-[18px_18px_5px_18px] border border-accent/25 bg-gradient-to-b from-sky-soft to-mist px-4 py-2.5 text-sm sm:text-base font-medium text-ink" style={{ animationDelay: '1.1s' }}>{n.result}</p>
    </div>
  )
  if (n.kind === 'text') return (
    <div className="h-full flex flex-col justify-center gap-2 text-sm">
      <p className="next-pop ml-auto w-fit max-w-[85%] rounded-[16px_16px_4px_16px] bg-[#2F7CF6] text-white px-3.5 py-2">{n.you}</p>
      <p className="next-pop w-fit max-w-[85%] rounded-[16px_16px_16px_4px] bg-[#E9E9EB] text-black px-3.5 py-2" style={{ animationDelay: '0.9s' }}>{n.reply}</p>
    </div>
  )
  if (n.kind === 'notebook') return (
    <div className="h-full flex items-center justify-center gap-3">
      <div className="-rotate-3 rounded-lg bg-sand border border-white shadow-sm px-3.5 py-3 w-[46%]">
        <p className="text-[0.95rem] text-copper italic leading-snug" style={{ fontFamily: 'cursive' }}>{n.written}</p>
        <span className="block mt-2 h-px bg-copper/25" /><span className="block mt-2 h-px bg-copper/25 w-2/3" />
      </div>
      <svg width="22" height="12" viewBox="0 0 22 12" fill="none" className="next-nudge flex-shrink-0" aria-hidden="true"><path d="M1 6h18M15 2l4 4-4 4" stroke="#3D64AE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <p className="rounded-xl bg-white border border-ink/[0.07] shadow-sm px-3 py-2 text-xs font-medium text-ink w-[40%]"><span className="inline-block w-1 h-3 rounded-full bg-accent mr-1.5 align-middle" />{n.becomes}</p>
    </div>
  )
  if (n.kind === 'widget') return (
    <div className="h-full flex items-center justify-center">
      <div className="rounded-[1.4rem] bg-ink text-paper p-4 w-44 shadow-[0_18px_40px_-18px_rgba(15,41,66,0.7)]">
        <p className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-sky mb-2">Today</p>
        {n.rows.map((r) => <p key={r} className="flex items-center gap-2 py-1 text-xs"><span className="w-1 h-3.5 rounded-full bg-sky" />{r}</p>)}
      </div>
    </div>
  )
  if (n.kind === 'phone') return (
    <div className="h-full flex items-center justify-center gap-4">
      <div className="w-16 h-28 rounded-[1.1rem] bg-ink p-1 shadow-lg"><div className="w-full h-full rounded-[0.85rem] bg-gradient-to-b from-navy to-ink flex items-center justify-center">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#A7D7FF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>
      </div></div>
      <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-ink-soft leading-relaxed">Runs on<br />the phone.<br />Stays there.</p>
    </div>
  )
  return (
    <div className="h-full flex items-center justify-center">
      <svg width="92" height="76" viewBox="0 0 92 76" fill="none" stroke="#3D64AE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 36L46 8l36 28" /><path d="M20 32v34h52V32" /><path d="M40 66V48h12v18" />
        <circle className="plan-pulse" style={{ transformOrigin: '30px 44px' }} cx="30" cy="44" r="2.5" fill="#E0A96D" stroke="none" /><circle className="plan-pulse" style={{ transformOrigin: '62px 44px', animationDelay: '0.6s' }} cx="62" cy="44" r="2.5" fill="#E0A96D" stroke="none" /></svg>
    </div>
  )
}

function NextUp({ items }: { items: Next[] }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 lg:grid-rows-2 gap-4 sm:gap-5">
      {items.map((n, i) => (
        <Reveal key={n.title} delay={i * 110} className={i === 0 ? 'lg:col-span-3 lg:row-span-2' : 'lg:col-span-2'}>
          <article className={`group h-full rounded-[1.75rem] glass p-6 sm:p-7 flex flex-col transition-transform duration-500 hover:-translate-y-1 ${i === 0 ? 'lg:p-9' : ''}`}>
            <div className={`rounded-2xl bg-white/55 border border-white p-5 mb-6 ${i === 0 ? 'min-h-[13rem] lg:flex-1' : 'min-h-[9.5rem]'}`}><NextArt n={n} /></div>
            <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-accent mb-2">{n.kind === 'home' ? 'Later' : 'On the roadmap'}</p>
            <h3 className={`font-display font-bold text-ink mb-1.5 ${i === 0 ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{n.title}</h3>
            <p className="text-ink-soft leading-relaxed">{n.line}</p>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

export default function UseCasePage({ eyebrow, title, lead, plan, moments, holds, next, close }: UseCase) {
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

      {/* Where it is going */}
      <section className="relative px-6 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight mb-3">And where it is going.</h2>
            <p className="text-ink-soft text-lg mb-10 sm:mb-14">Not here yet. <Link href="/roadmap" className="text-accent font-semibold hover:text-ink transition-colors">See the roadmap</Link></p>
          </Reveal>
          <NextUp items={next} />
        </div>
      </section>

      {/* Close */}
      <section className="relative px-6 pt-16 pb-8 text-center">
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
