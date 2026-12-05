'use client'
import Link from 'next/link'
import Reveal from '@/components/Reveal'
import { PageDevice } from './Devices'
import type { UseCase, Board } from '@/lib/usecases'
import { Face, When, Glyph, Buttons, PageEnd, You, mono, WHO } from './kit'

/* The page behind each use-case pill. One worked example, start to finish: what you say, what the
   crew says back, what you are left holding and what it keeps doing, then what comes later. The middle
   section changes shape with the job: a run of weeks, a week of days, or a set of lists. */

// Where each forward-looking item lives on the roadmap page.
const ANCHOR: Record<string, string> = { text: 'text', notebook: 'notebook', watch: 'watch', crews: 'crews', widget: 'widgets', earbuds: 'voice', mic: 'voice', speaker: 'home', thermostat: 'home', bulb: 'home', robot: 'home', lock: 'home', phone: 'on-device' }

function Exchange({ u }: { u: UseCase }) {
  return (
    <div className="relative rounded-[2rem] glass p-5 sm:p-7 space-y-4">
      <You>{u.ask}</You>
      {u.replies.map((r, i) => (
        <div key={i} className="flex items-start gap-3">
          <Face agent={r.who} />
          <div className="rounded-[5px_18px_18px_18px] bg-white/70 border border-white px-4 py-3 min-w-0">
            <p className={`${mono} text-accent mb-1 flex items-center gap-2 flex-wrap`}>
              <span>{WHO[r.who].name} · {WHO[r.who].role}</span>
              {r.k !== 'now' && <When k={r.k} />}
            </p>
            <p className="text-[0.95rem] text-ink leading-relaxed">{r.text}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function Weeks({ b }: { b: Extract<Board, { kind: 'weeks' }> }) {
  return (
    <ol className="relative">
      <span className="absolute left-[0.6rem] top-3 bottom-3 w-px bg-accent/25" aria-hidden="true" />
      {b.rows.map((r, i) => (
        <li key={r.when} className="relative pl-10 pb-8 last:pb-0">
          <span className={`absolute left-0 top-1.5 w-5 h-5 rounded-full border-2 ${i === b.rows.length - 1 ? 'bg-copper border-copper' : 'bg-paper border-accent'}`} aria-hidden="true" />
          <Reveal delay={i * 90}>
            <p className={`${mono} text-copper mb-1`}>{r.when}</p>
            <p className="font-display font-bold text-ink text-xl sm:text-2xl leading-tight">{r.what}</p>
            {r.note && <p className="text-ink-soft mt-1">{r.note}</p>}
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

function Days({ b }: { b: Extract<Board, { kind: 'days' }> }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      {b.days.map((d, i) => (
        <Reveal key={d.d} delay={i * 60}>
          <div className={`h-full rounded-2xl p-4 border ${d.note ? 'glass' : 'bg-white/40 border-white/70'}`}>
            <p className={`${mono} text-copper mb-3`}>{d.d}</p>
            <p className="font-display font-bold text-ink text-base leading-tight">{d.what}</p>
            {d.note && <p className="text-ink-soft text-sm mt-1.5">{d.note}</p>}
          </div>
        </Reveal>
      ))}
    </div>
  )
}

function Lists({ b }: { b: Extract<Board, { kind: 'lists' }> }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {b.groups.map((g, i) => (
        <Reveal key={g.name} delay={i * 80}>
          <div className="h-full rounded-3xl glass p-5">
            <p className={`${mono} text-copper mb-4`}>{g.name}</p>
            <ul className="space-y-3">
              {g.items.map((it) => (
                <li key={it} className="flex items-start gap-2.5 text-ink text-[0.95rem] leading-snug">
                  <span className="mt-[0.3rem] w-3.5 h-3.5 rounded-[5px] border-[1.5px] border-accent/60 flex-shrink-0" aria-hidden="true" />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

export default function UseCasePage({ u }: { u: UseCase }) {
  const b = u.board
  return (
    <div className="min-h-screen">
      {/* What you say, and what comes back */}
      <section className="relative px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-chart [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-12 lg:gap-16 items-center">
          <div>
            <h1 style={{ animationDelay: '0.12s' }} className="rise text-4xl sm:text-5xl xl:text-[3.5rem] font-display font-bold tracking-tight leading-[1.04] mb-5">
              {u.title[0]} <span className="text-accent">{u.title[1]}</span>
            </h1>
            <p style={{ animationDelay: '0.24s' }} className="rise text-ink-soft text-lg leading-relaxed mb-8 max-w-xl">{u.lead}</p>
            <div style={{ animationDelay: '0.36s' }} className="rise"><Buttons /></div>
          </div>
          <div style={{ animationDelay: '0.3s' }} className="rise min-w-0"><PageDevice col /></div>
        </div>
      </section>

      {/* The whole exchange, with what is live and what is coming */}
      <section className="relative px-6 py-20 sm:py-28">
        <div className="max-w-6xl mx-auto split">
          <h2 className="font-display font-bold text-ink text-4xl sm:text-6xl">You say it once. <em className="italic font-normal text-copper">The crew takes it from there.</em></h2>
          <Reveal><Exchange u={u} /></Reveal>
        </div>
      </section>

      {/* What you are left holding */}
      <section className="relative px-6 py-24 sm:py-32 sm:py-32">
        <div className="max-w-6xl mx-auto">
          <Reveal className="flex flex-wrap items-end justify-between gap-4 mb-10 sm:mb-14">
            <h2 className="font-display font-bold text-ink text-3xl sm:text-4xl tracking-tight">{b.title}</h2>
            <When k="now" />
          </Reveal>
          {b.kind === 'weeks' ? (
            <div className="max-w-2xl"><Weeks b={b} /></div>
          ) : b.kind === 'days' ? <Days b={b} /> : <Lists b={b} />}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-6 mt-14 sm:mt-20">
            {u.keeps.map((k, i) => (
              <Reveal key={k.title} delay={i * 90}>
                <div className="border-t border-ink/10 pt-5">
                  <p className="font-display font-bold text-ink text-lg mb-1">{k.title}</p>
                  <p className="text-ink-soft leading-relaxed">{k.line}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Further out */}
      <section className="relative px-6 py-24 sm:py-32">
        <div className="max-w-6xl mx-auto">
          <Reveal className="mb-10">
            <h2 className="font-display font-bold text-ink text-4xl sm:text-6xl">Where this goes.</h2>
          </Reveal>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-8">
            {u.next.map((n, i) => (
              <li key={n.name} className="border-t border-ink/10 pt-5">
                <Reveal delay={i * 90}>
                  <Link href={`/roadmap/#${ANCHOR[n.glyph] ?? 'top'}`} className="group block">
                  <span className="flex items-center gap-2.5 mb-2 text-accent"><Glyph name={n.glyph} size={24} /><When k={n.k} /></span>
                  <p className="font-display font-bold text-ink text-lg">{n.name}</p>
                  <p className="text-ink-soft leading-relaxed mt-0.5">{n.line}</p>
                  <span className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-copper">On the roadmap <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span></span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-14">
            <Link href="/roadmap" className="inline-flex items-center gap-2.5 px-8 py-4 text-lg font-semibold rounded-full bg-ink text-paper btn-pillow">See the whole roadmap <span aria-hidden="true">→</span></Link>
          </Reveal>
        </div>
      </section>

      <PageEnd close={u.close} />
    </div>
  )
}
