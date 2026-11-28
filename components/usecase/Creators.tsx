'use client'
import { useRef } from 'react'
import Reveal from '@/components/Reveal'
import { useScrub, clamp01 } from '@/lib/useScrub'
import { Face, When, Glyph, Buttons, PageEnd, mono, type Agent, type Stage } from './kit'

/* Creators. The work is a pipeline, so the page is one: a board with a card on the move, the
   paperwork your crew takes off the desk, and a look through the glasses you might wear later. */

type Card = { t: string; meta?: string; agent?: Agent; flag?: string }
const COLS: { name: string; slot?: boolean; cards: Card[] }[] = [
  { name: 'Ideas', cards: [{ t: 'Why your wrists hurt' }, { t: 'One-bag travel setup' }] },
  { name: 'Script', slot: true, cards: [{ t: 'Standing desks: what people ask', meta: 'Brief attached · 4 sources', agent: 'research' }] },
  { name: 'Shoot', cards: [{ t: 'Cable management', meta: 'Tue · 10 to 1' }] },
  { name: 'Edit', cards: [{ t: 'Budget monitors', meta: 'Thu · 1 to 5, held', agent: 'bob', flag: 'Sponsor draft due Thu' }] },
  { name: 'Publish', cards: [{ t: 'Keyboard sounds', meta: 'Fri · 9:00 am' }] },
]

function Tile({ c }: { c: Card }) {
  return (
    <div className="rounded-xl bg-white border border-ink/[0.07] shadow-sm p-3">
      <p className="text-sm font-semibold text-ink leading-snug">{c.t}</p>
      {c.meta && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-ink-soft">{c.agent && <Face agent={c.agent} size={20} />}{c.meta}</p>}
      {c.flag && <p className="mt-2 w-fit rounded-full bg-sand border border-brass/60 text-copper px-2 py-0.5 text-[0.62rem] font-semibold">{c.flag}</p>}
    </div>
  )
}

function Pipeline() {
  return (
    <div style={{ animationDelay: '0.4s' }} className="rise relative mt-14 sm:mt-20">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-sky/35 via-white/0 to-sand/60 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-[1.75rem] glass p-4 sm:p-6 shadow-[0_30px_70px_-34px_rgba(15,41,66,0.5)]">
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold text-ink text-lg">This week</p>
          <When k="now" />
        </div>
        <div className="grid grid-flow-col auto-cols-[11.5rem] lg:auto-cols-fr gap-3 overflow-x-auto lg:overflow-visible pb-2 -mx-1 px-1">
          {COLS.map((col, ci) => (
            <div key={col.name} className="relative rounded-2xl bg-ink/[0.035] p-2.5 min-h-[15rem]">
              <p className={`${mono} text-ink-soft flex items-center justify-between px-1 mb-2.5`}>{col.name}<span>{col.cards.length + (ci === 0 ? 1 : 0)}</span></p>
              <div className="space-y-2.5">
                {ci === 0 && (
                  <div className="pipe-move relative z-10 h-[4.6rem] rounded-xl bg-white border border-accent/40 shadow-[0_14px_30px_-14px_rgba(61,100,174,0.8)] p-3">
                    <p className="text-sm font-semibold text-ink leading-snug">Desk tour under $300</p>
                    <p className="pipe-tag mt-1.5 flex items-center gap-1.5 text-xs text-accent font-medium"><Face agent="research" size={20} />Brief ready</p>
                  </div>
                )}
                {col.slot && <div className="h-[4.6rem] rounded-xl border border-dashed border-accent/40" />}
                {col.cards.map((c) => <Tile key={c.t} c={c} />)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Desk() {
  const ref = useRef<HTMLDivElement>(null)
  useScrub(ref, (rect, vh, still) => {
    ref.current!.style.setProperty('--p', String(still ? 1 : clamp01((vh * 0.85 - rect.top) / (vh * 0.55))))
  })
  const paper = 'fan-doc w-full max-w-[19rem] lg:w-[18rem] mx-auto rounded-2xl bg-white border border-ink/[0.06] shadow-[0_24px_50px_-24px_rgba(15,41,66,0.55)] p-5'
  return (
    <section className="relative px-6 py-24 sm:py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-12 sm:mb-16">
          <div className="mb-4"><When k="now" /></div>
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight">Off your desk.</h2>
          <p className="text-ink-soft text-lg mt-3">You make. Your crew looks things up, chases and schedules.</p>
        </Reveal>
        <div ref={ref} className="fan relative space-y-6 lg:space-y-0 lg:h-[23rem]" style={{ ['--p' as string]: 0 }}>
          <div className={paper} style={{ ['--dx' as string]: '-19.5rem', ['--r0' as string]: '-7deg', ['--r1' as string]: '-3deg', ['--rm' as string]: '-1.5deg' }}>
            <p className={`${mono} text-accent flex items-center gap-2 mb-3`}><Face agent="research" size={22} />Brief · Researcher</p>
            <p className="font-display font-bold text-ink text-lg leading-snug mb-3">Standing desks: what people ask</p>
            <ul className="space-y-1.5 text-sm text-ink">{['Is one worth it under $400?', 'How long should I stand?', 'Does it fix back pain?'].map((q) => <li key={q} className="flex gap-2"><span className="text-accent">·</span>{q}</li>)}</ul>
            <p className="mt-4 pt-3 border-t border-ink/[0.07] text-xs text-ink-soft">6 questions · 4 sources</p>
          </div>
          <div className={`${paper} lg:z-10`} style={{ ['--dx' as string]: '0rem', ['--r0' as string]: '2deg', ['--r1' as string]: '0deg', ['--rm' as string]: '1deg' }}>
            <p className={`${mono} text-accent flex items-center gap-2 mb-3`}><Face agent="bob" size={22} />Partners · Bob</p>
            <ul className="text-sm">
              {[['Northdesk', 'Draft', 'Thu', true], ['Lumen Audio', 'Final cut', 'Dec 2', false], ['Oak & Iron', 'Invoice', 'Dec 5', false]].map(([n, w, d, hot]) => (
                <li key={String(n)} className="flex items-center gap-2 py-2.5 border-b border-ink/[0.07] last:border-0">
                  <span className={`w-2 h-2 rounded-full ${hot ? 'bg-brass plan-pulse' : 'bg-ink/15'}`} />
                  <span className="font-semibold text-ink flex-1">{n}</span><span className="text-ink-soft">{w}</span><span className={`font-mono text-xs w-12 text-right ${hot ? 'text-copper font-semibold' : 'text-ink-soft'}`}>{d}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-ink-soft">Northdesk wants a draft the day you edit.</p>
          </div>
          <div className={paper} style={{ ['--dx' as string]: '19.5rem', ['--r0' as string]: '8deg', ['--r1' as string]: '3deg', ['--rm' as string]: '-1deg' }}>
            <p className={`${mono} text-accent mb-3`}>Shot list · from your script</p>
            <ul className="space-y-2 text-sm text-ink">
              {[['Wide, whole desk', true], ['Cable mess, close', true], ['Hands on keyboard', false], ['Monitor arm, side', false], ['Outro at the window', false]].map(([t, done]) => (
                <li key={String(t)} className="flex items-center gap-2.5">
                  <span className={`w-4 h-4 rounded-[5px] flex items-center justify-center border flex-shrink-0 ${done ? 'bg-accent border-accent' : 'border-ink/25'}`}>{done && <svg width="8" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
                  <span className={done ? 'text-ink-soft line-through' : ''}>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

const NEXT: { glyph: string; name: string; k: Stage; line: string }[] = [
  { glyph: 'camera', name: 'Camera and drive', k: 'later', line: 'Footage lands. The edit task opens itself.' },
  { glyph: 'robot', name: 'Camera rig', k: 'later', line: 'It moves to the next shot on your list by itself.' },
  { glyph: 'share', name: 'Your channels', k: 'later', line: 'One publish time, everywhere you post.' },
  { glyph: 'crews', name: 'Sponsor crews', k: 'next', line: 'Your crew and theirs agree the draft date.' },
  { glyph: 'text', name: 'Text', k: 'next', line: 'An idea at a red light goes to the backlog.' },
  { glyph: 'notebook', name: 'Notebook', k: 'next', line: 'A storyboard on paper becomes the shot list.' },
]

function Street() {
  const corner = 'absolute w-7 h-7 border-white/80'
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto">
        <Reveal className="mb-10 sm:mb-14">
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight">Later, from the street.</h2>
          <p className="text-ink-soft text-lg mt-3">Not here yet. An idea should not have to wait for a keyboard.</p>
        </Reveal>
        <Reveal>
          <div className="relative rounded-[2rem] overflow-hidden aspect-[4/5] sm:aspect-[16/8] shadow-[0_40px_80px_-40px_rgba(15,41,66,0.7)]" style={{ background: 'linear-gradient(180deg, #7FB2EE 0%, #A7D7FF 38%, #DCEEFF 62%, #FBEBDC 62%, #F2D9C4 100%)' }}>
            {/* the wall and the mural: plain shapes in the site's own colours */}
            <span className="absolute left-0 right-0 top-[62%] h-px bg-ink/10" aria-hidden="true" />
            <span className="absolute left-[26%] sm:left-[34%] right-0 top-[16%] h-[46%] bg-[#F7F1E8] shadow-[-30px_0_60px_-30px_rgba(15,41,66,0.35)]" aria-hidden="true" />
            <span className="absolute left-[26%] sm:left-[34%] right-0 top-[16%] h-2 bg-ink/10" aria-hidden="true" />
            <span className="absolute right-[7%] top-[23%] w-[58%] sm:w-[50%] h-[33%] rounded-sm overflow-hidden" aria-hidden="true" style={{ background: 'repeating-linear-gradient(115deg, #3D64AE 0 9%, #F2B8AE 9% 18%, #E0A96D 18% 27%, #FBF9F4 27% 34%, #27405A 34% 45%, #A7D7FF 45% 56%)' }} />
            <span className="absolute right-[7%] top-[23%] w-[58%] sm:w-[50%] h-[33%] ring-2 ring-white hud-box" aria-hidden="true" />
            <span className={`${corner} left-5 top-5 border-l-2 border-t-2 rounded-tl-lg`} /><span className={`${corner} right-5 top-5 border-r-2 border-t-2 rounded-tr-lg`} />
            <span className={`${corner} left-5 bottom-5 border-l-2 border-b-2 rounded-bl-lg`} /><span className={`${corner} right-5 bottom-5 border-r-2 border-b-2 rounded-br-lg`} />
            <p className={`absolute left-8 top-8 sm:left-10 sm:top-9 ${mono} text-white flex items-center gap-2`}><Glyph name="glasses" size={18} />Glasses <When k="later" dark /></p>
            <p className={`absolute right-8 top-8 sm:right-10 sm:top-9 ${mono} text-white/90`}>5th St · 4:12 pm</p>
            <p className="hud-1 absolute left-6 right-6 sm:right-auto sm:left-10 bottom-[5.5rem] sm:bottom-12 w-fit max-w-[18rem] rounded-[18px_18px_18px_5px] bg-white/85 backdrop-blur px-4 py-2.5 text-ink italic shadow-lg">&ldquo;Idea: the mural on 5th.&rdquo;</p>
            <p className="hud-2 absolute left-6 sm:left-auto right-6 sm:right-10 bottom-8 sm:bottom-12 w-fit flex items-center gap-2.5 rounded-full bg-ink/85 backdrop-blur text-paper pl-1.5 pr-4 py-1.5 text-sm shadow-lg"><Face agent="zoe" size={30} />Saved to Ideas, with the photo.</p>
          </div>
        </Reveal>
        <ul className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {NEXT.map((n, i) => (
            <li key={n.name} className="border-t border-ink/10 pt-5">
              <Reveal delay={i * 90}>
                <span className="flex items-center gap-2.5 mb-2 text-accent"><Glyph name={n.glyph} size={24} /><When k={n.k} /></span>
                <p className="font-display font-bold text-ink text-lg">{n.name}</p>
                <p className="text-ink-soft leading-relaxed mt-0.5">{n.line}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function Creators() {
  return (
    <div className="min-h-screen">
      <section className="relative px-6 pt-20 pb-20 sm:pt-28 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] gap-8 lg:gap-14 items-end">
            <div>
              <p style={{ animationDelay: '0.05s' }} className="rise text-accent eyebrow mb-4">For creators</p>
              <h1 style={{ animationDelay: '0.12s' }} className="rise text-[2.6rem] sm:text-6xl xl:text-7xl font-display font-bold tracking-tight leading-[1.02]">
                Make the thing.
                <br />
                <span className="text-accent">Your crew runs the rest.</span>
              </h1>
            </div>
            <div style={{ animationDelay: '0.26s' }} className="rise lg:pb-2">
              <p className="text-ink-soft text-lg sm:text-xl leading-relaxed mb-7">Centerboard holds the pipeline, from idea to publish. Your crew keeps every piece moving.</p>
              <Buttons />
            </div>
          </div>
          <Pipeline />
        </div>
      </section>
      <Desk />
      <Street />
      <PageEnd close="Less admin. More making." />
    </div>
  )
}
