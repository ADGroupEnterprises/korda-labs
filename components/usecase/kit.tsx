'use client'
import Link from 'next/link'
import type { ReactNode } from 'react'
import Footer from '@/components/Footer'
import UseCaseLinks from '@/components/UseCaseLinks'
import Reveal from '@/components/Reveal'
import { APP_SIGNUP_URL } from '@/lib/links'
import { ZoeBadge, CrewMark } from '@/components/marks/Brand'

/* Shared pieces for the audience pages. Each page has its own layout; only the small parts are
   shared. The rule for every example: Centerboard holds, the crew does, and anything not shipped
   carries a tag that says so. */

export type Agent = 'zoe' | 'compass' | 'bob' | 'research'
export const WHO: Record<Agent, { name: string; role: string }> = {
  zoe: { name: 'Zoe', role: 'Orchestrator' },
  compass: { name: 'Compass', role: 'Goals' },
  bob: { name: 'Bob', role: 'Tasks' },
  research: { name: 'Researcher', role: 'Specialist' },
}

export const mono = 'font-mono text-[0.58rem] uppercase tracking-[0.14em]'

export function Face({ agent, size = 36, className = '' }: { agent: Agent; size?: number; className?: string }) {
  return (
    <span className={`rounded-full bg-white border border-white shadow-[0_8px_20px_-10px_rgba(15,41,66,0.5)] flex items-center justify-center flex-shrink-0 ${className}`} style={{ width: size, height: size }}>
      {agent === 'zoe' ? <ZoeBadge size={size * 0.62} /> : agent === 'research' ? (
        <svg viewBox="0 0 24 24" width={size * 0.5} height={size * 0.5} fill="none" stroke="#3D64AE" strokeWidth="1.7" strokeLinecap="round"><circle cx="11" cy="11" r="6" /><path d="M15.5 15.5L20 20" /></svg>
      ) : <CrewMark agent={agent === 'compass' ? 'compass' : 'task-manager'} size={size * 0.62} />}
    </span>
  )
}

/* Today, Soon, On the roadmap, or Later. Every forward-looking example wears one.
   'Soon' is for text only (founder ruling 2026-11-28): the site says "Text soon" everywhere. */
export type Stage = 'now' | 'soon' | 'next' | 'later'
export function When({ k, dark = false }: { k: Stage; dark?: boolean }) {
  const label = k === 'now' ? 'Today' : k === 'soon' ? 'Soon' : k === 'next' ? 'On the roadmap' : 'Later'
  const cls = dark
    ? k === 'now' ? 'bg-sky text-ink border-sky' : k === 'next' || k === 'soon' ? 'border-sky/60 text-sky' : 'border-dashed border-paper/40 text-paper/70'
    : k === 'now' ? 'bg-accent text-paper border-accent' : k === 'next' || k === 'soon' ? 'border-accent/50 text-accent bg-white/60' : 'border-dashed border-ink/35 text-ink-soft bg-white/40'
  return <span className={`inline-flex items-center whitespace-nowrap font-mono text-[0.54rem] uppercase tracking-[0.14em] font-semibold rounded-full border px-2 py-[3px] ${cls}`}>{label}</span>
}

const G: Record<string, ReactNode> = {
  phone: <><rect x="7.5" y="3" width="9" height="18" rx="2.4" /><path d="M11 18h2" /></>,
  watch: <><rect x="7" y="7" width="10" height="10" rx="3" /><path d="M9 7l.8-3h4.4l.8 3M9 17l.8 3h4.4l.8-3M12 10v2.3l1.5 1" /></>,
  earbuds: <path d="M8 5a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3v6M16 5a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3v6" />,
  glasses: <><rect x="2.5" y="9.5" width="8" height="6" rx="2.6" /><rect x="13.5" y="9.5" width="8" height="6" rx="2.6" /><path d="M10.5 12h3M2.5 11.5L1.2 8.5M21.5 11.5l1.3-3" /></>,
  speaker: <><rect x="7" y="3" width="10" height="18" rx="5" /><circle cx="12" cy="14" r="2.6" /><path d="M12 7.6h.01" /></>,
  robot: <><rect x="6" y="7.5" width="12" height="9" rx="3" /><path d="M12 7.5V4.6M9.6 11.6v1.4M14.4 11.6v1.4M4 11v3M20 11v3M9 16.5V20M15 16.5V20" /><circle cx="12" cy="3.6" r="1" /></>,
  thermostat: <><circle cx="12" cy="12" r="8" /><path d="M12 12l3-4M8.5 16.5h7" /></>,
  bulb: <><path d="M9 17h6M10 20h4" /><path d="M12 3.5a5.5 5.5 0 0 0-3.4 9.8c.6.5.9 1.1.9 1.7h5c0-.6.3-1.2.9-1.7A5.5 5.5 0 0 0 12 3.5z" /></>,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  car: <><path d="M4 15.5l1.6-5a2 2 0 0 1 1.9-1.4h9a2 2 0 0 1 1.9 1.4l1.6 5v3H4z" /><circle cx="7.6" cy="18.5" r="1.5" /><circle cx="16.4" cy="18.5" r="1.5" /></>,
  notebook: <><rect x="6" y="3.5" width="13" height="17" rx="2" /><path d="M9.5 3.5v17M4 8h3M4 12h3M4 16h3" /></>,
  camera: <><rect x="3" y="7" width="18" height="12" rx="2.5" /><circle cx="12" cy="13" r="3.5" /><path d="M8 7l1.5-2.5h5L16 7" /></>,
  text: <path d="M4.5 6.5a2.5 2.5 0 0 1 2.5-2.5h10a2.5 2.5 0 0 1 2.5 2.5v6.5a2.5 2.5 0 0 1-2.5 2.5h-5l-4 3.5v-3.5h-1a2.5 2.5 0 0 1-2.5-2.5z" />,
  crews: <><circle cx="8.5" cy="12" r="4.5" /><circle cx="15.5" cy="12" r="4.5" /></>,
  widget: <><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="7" rx="2" /><rect x="4" y="13" width="16" height="7" rx="2" /></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v3.5" /></>,
  plug: <><path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5" /></>,
  share: <><circle cx="6" cy="12" r="2.5" /><circle cx="17.5" cy="6" r="2.5" /><circle cx="17.5" cy="18" r="2.5" /><path d="M8.2 10.9l7-3.7M8.2 13.1l7 3.7" /></>,
  invoice: <><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></>,
}
export function Glyph({ name, size = 22, className = '' }: { name: keyof typeof G | string; size?: number; className?: string }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{G[name]}</svg>
}

export function Buttons({ center = false }: { center?: boolean }) {
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${center ? 'justify-center' : ''}`}>
      <Link href={APP_SIGNUP_URL} className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full bg-accent text-paper btn-pillow transition-all duration-300">Get Centerboard</Link>
      <Link href="/products/centerboard" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full btn-glass text-ink hover:text-accent transition-all duration-300">How it works</Link>
    </div>
  )
}

export function HeroCopy({ eyebrow, title, lead, center = false }: { eyebrow: string; title: [string, string]; lead: string; center?: boolean }) {
  return (
    <div className={center ? 'text-center max-w-3xl mx-auto' : ''}>
      <p style={{ animationDelay: '0.05s' }} className="rise text-copper eyebrow mb-4">{eyebrow}</p>
      <h1 style={{ animationDelay: '0.12s' }} className="rise text-[2.6rem] sm:text-6xl xl:text-7xl font-display font-bold tracking-tight leading-[1.02] mb-6">
        {title[0]}
        <br />
        <span className="text-accent">{title[1]}</span>
      </h1>
      <p style={{ animationDelay: '0.24s' }} className={`rise text-ink-soft text-lg sm:text-xl leading-relaxed mb-9 ${center ? 'max-w-xl mx-auto' : 'max-w-xl'}`}>{lead}</p>
      <div style={{ animationDelay: '0.36s' }} className="rise"><Buttons center={center} /></div>
    </div>
  )
}

/* Something you say, and something a crew member says back. */
export function You({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`ml-auto w-fit max-w-[90%] rounded-[18px_18px_5px_18px] border border-accent/20 bg-gradient-to-b from-sky-soft to-mist px-4 py-2.5 text-[0.95rem] text-ink ${className}`}>{children}</p>
}
export function Says({ agent, children, className = '' }: { agent: Agent; children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <Face agent={agent} />
      <div className="rounded-[5px_18px_18px_18px] glass px-4 py-3 min-w-0">
        <p className={`${mono} text-accent mb-1`}>{WHO[agent].name} · {WHO[agent].role}</p>
        <p className="text-[0.95rem] text-ink leading-relaxed">{children}</p>
      </div>
    </div>
  )
}

export function PageEnd({ close }: { close: string }) {
  return (
    <>
      <section className="relative px-6 pt-24 pb-8 text-center">
        <Reveal>
          <h2 className="font-display font-bold tracking-tight text-3xl sm:text-5xl mb-4">{close}</h2>
          <p className="text-ink-soft mb-8">Free on web.</p>
          <Link href={APP_SIGNUP_URL} className="inline-flex items-center justify-center px-10 py-4 text-lg font-semibold rounded-full bg-accent text-paper btn-pillow transition-all duration-300">Get Centerboard</Link>
        </Reveal>
      </section>
      <UseCaseLinks />
      <Footer />
    </>
  )
}
