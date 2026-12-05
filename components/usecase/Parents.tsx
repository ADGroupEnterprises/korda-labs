'use client'
import { useRef, type ReactNode } from 'react'
import Reveal from '@/components/Reveal'
import { PageDevice } from './Devices'
import { useGlide, clamp01 } from '@/lib/useScrub'
import { Face, When, Glyph, HeroCopy, PageEnd, You, Says, mono, type Stage } from './kit'

/* Parents. The page is the house: first the week by person, with the clash the crew caught, then a
   walk through the rooms to show where the plan is headed. */

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
const PEOPLE = [
  { name: 'You', tone: 'bg-accent text-paper' },
  { name: 'Dana', tone: 'bg-navy text-paper' },
  { name: 'Maya', tone: 'bg-brass text-ink' },
  { name: 'Leo', tone: 'bg-sky text-ink' },
]
type Ev = { p: number; d: number; t: string; w: string; state?: 'clash' | 'ghost' | 'note' }
const EVENTS: Ev[] = [
  { p: 0, d: 0, t: '7:00', w: 'Book club' },
  { p: 0, d: 2, t: '5:30', w: 'Parent-teacher' },
  { p: 0, d: 3, t: '3:30', w: 'Dentist, Maya' },
  { p: 0, d: 3, t: '3:45', w: 'Soccer pickup', state: 'clash' },
  { p: 1, d: 1, t: 'Late', w: 'Shift' },
  { p: 1, d: 3, t: '3:45', w: 'Free. Ask her?', state: 'ghost' },
  { p: 1, d: 4, t: '7:40', w: 'Drop-off' },
  { p: 2, d: 0, t: '4:00', w: 'Piano' },
  { p: 2, d: 3, t: '3:30', w: 'Dentist' },
  { p: 2, d: 4, t: 'Due', w: 'Zoo form', state: 'note' },
  { p: 3, d: 1, t: '4:00', w: 'Soccer' },
  { p: 3, d: 2, t: 'All day', w: 'Library day' },
  { p: 3, d: 3, t: '4:00', w: 'Soccer' },
]

function Chip({ e, i }: { e: Ev; i: number }) {
  const tone = e.state === 'clash' ? 'bg-sand border-brass/60 text-copper'
    : e.state === 'ghost' ? 'board-ghost border-dashed border-accent/60 text-accent bg-sky-soft/60'
    : e.state === 'note' ? 'bg-sky-soft border-accent/20 text-ink'
    : 'bg-white border-ink/[0.07] text-ink'
  return (
    <span style={{ animationDelay: `${0.5 + i * 0.07}s` }} className={`${e.state === 'ghost' ? '' : 'rise'} relative block rounded-lg border px-1.5 py-1 text-[0.62rem] sm:text-xs leading-tight font-medium ${tone}`}>
      <span className="block font-mono text-[0.5rem] sm:text-[0.56rem] tracking-wide opacity-70">{e.t}</span>
      {e.w}
      {e.state === 'clash' && <span className="plan-pulse absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-brass" />}
    </span>
  )
}

function Board() {
  return (
    <div style={{ animationDelay: '0.4s' }} className="rise relative max-w-5xl mx-auto mt-14 sm:mt-20">
      <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-sky/35 via-white/0 to-sand/60 blur-2xl" aria-hidden="true" />
      <div className="relative rounded-[1.75rem] glass p-3 sm:p-6 shadow-[0_30px_70px_-34px_rgba(15,41,66,0.5)]">
        <div className="grid grid-cols-[2.6rem_repeat(3,minmax(0,1fr))] sm:grid-cols-[6.5rem_repeat(5,minmax(0,1fr))]">
          <span />
          {DAYS.map((d, i) => (
            <span key={d} className={`${mono} text-ink-soft pb-2 pl-1.5 ${i < 2 ? 'hidden sm:block' : ''} ${i === 3 ? 'text-copper' : ''}`}>{d}</span>
          ))}
          {PEOPLE.map((p, pi) => (
            <Row key={p.name} p={p} pi={pi} />
          ))}
        </div>
        <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl bg-white/70 border border-white p-3 sm:p-4">
          <Face agent="bob" />
          <p className="flex-1 text-sm sm:text-[0.95rem] text-ink"><span className={`${mono} text-accent block mb-0.5`}>Bob · Tasks</span>Thursday at 3:45 you are in two places. Dana is free.</p>
          <span className="flex gap-2">
            <span className="rounded-full bg-accent text-paper btn-pillow px-4 py-2 text-sm font-semibold">Ask Dana</span>
            <span className="rounded-full btn-glass px-4 py-2 text-sm font-semibold text-ink">I will take it</span>
          </span>
        </div>
      </div>
    </div>
  )
}

function Row({ p, pi }: { p: typeof PEOPLE[number]; pi: number }) {
  return (
    <>
      <span className="flex items-center gap-2 border-t border-ink/[0.06] py-2">
        <span className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[0.7rem] sm:text-xs font-bold ${p.tone}`}>{p.name[0]}</span>
        <span className="hidden sm:block text-sm font-semibold text-ink">{p.name}</span>
      </span>
      {DAYS.map((d, di) => (
        <span key={d} className={`min-h-[3.4rem] sm:min-h-[4.2rem] border-t border-l border-ink/[0.06] p-1 space-y-1 ${di < 2 ? 'hidden sm:block' : ''} ${di === 3 ? 'bg-sand/40' : ''}`}>
          {EVENTS.filter((e) => e.p === pi && e.d === di).map((e, i) => <Chip key={e.w} e={e} i={pi * 2 + di + i} />)}
        </span>
      ))}
    </>
  )
}

/* One room on the walk through the house. */
function Room({ place, k, title, line, children }: { place: string; k: Stage; title: string; line: string; children: ReactNode }) {
  return (
    <article className="w-[80vw] sm:w-[26rem] flex-shrink-0 rounded-[1.75rem] glass p-5 sm:p-6 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <span className={`${mono} text-ink-soft`}>{place}</span>
        <When k={k} />
      </div>
      <div className="rounded-2xl bg-white/60 border border-white h-52 sm:h-60 p-4 sm:p-5 mb-5 flex flex-col justify-center overflow-hidden">{children}</div>
      <h3 className="font-display font-bold text-ink text-xl sm:text-2xl mb-1">{title}</h3>
      <p className="text-ink-soft leading-relaxed">{line}</p>
    </article>
  )
}

const Sms = ({ you, reply }: { you: string; reply: string }) => (
  <div className="space-y-2 text-sm">
    <p className="ml-auto w-fit max-w-[85%] rounded-[16px_16px_4px_16px] bg-[#2F7CF6] text-white px-3.5 py-2">{you}</p>
    <p className="w-fit max-w-[85%] rounded-[16px_16px_16px_4px] bg-[#E9E9EB] text-black px-3.5 py-2">{reply}</p>
  </div>
)

function House() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  useGlide(ref, (rect, vh) => clamp01(-rect.top / Math.max(1, rect.height - vh)), (p, still) => {
    if (still) return
    const el = ref.current!, t = track.current!
    const max = Math.max(0, t.scrollWidth - el.clientWidth)
    t.style.transform = `translate3d(${-p * max}px, 0, 0)`
    el.style.setProperty('--p', p.toFixed(3))
  })
  return (
    <section ref={ref} className="rail relative" style={{ ['--p' as string]: 0 }}>
      <div className="rail-pin">
        <div className="px-6 max-w-6xl mx-auto w-full mb-7 sm:mb-10 flex items-end justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight">Around the house.</h2>
            <p className="text-ink-soft text-lg mt-2">Where the plan is headed, room by room.</p>
          </div>
          <span className="hidden sm:block w-40 h-[3px] rounded-full bg-ink/10 overflow-hidden mb-3" aria-hidden="true">
            <span className="block h-full bg-copper origin-left" style={{ transform: 'scaleX(var(--p))' }} />
          </span>
        </div>
        <div ref={track} className="rail-track flex gap-4 sm:gap-5 w-max px-6 lg:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] will-change-transform">
          <Room place="Car line" k="next" title="Text it in." line="No app to open. It lands on the plan.">
            <Sms you="Add milk and the zoo form" reply="Both on the list. The form is due Thursday." />
          </Room>
          <Room place="Front door" k="next" title="Crews sort the carpool." line="Yours asks the other families' crews. Nobody starts a group chat.">
            <div className="space-y-4">
              <p className="w-fit rounded-[5px_16px_16px_16px] bg-white border border-ink/[0.07] px-3.5 py-2 text-sm text-ink shadow-sm">Who can take Leo on Thursday?</p>
              <div className="flex items-center gap-3">
                <Face agent="zoe" size={44} />
                <span className="relative flex-1 h-px bg-accent/30"><span className="crew-dot absolute top-1/2 w-2 h-2 -mt-1 rounded-full bg-accent" /><span className="crew-dot crew-dot-back absolute top-1/2 w-2 h-2 -mt-1 rounded-full bg-brass" /></span>
                <Face agent="zoe" size={44} />
              </div>
              <p className="ml-auto w-fit rounded-[16px_16px_5px_16px] border border-accent/25 bg-gradient-to-b from-sky-soft to-mist px-3.5 py-2 text-sm font-medium text-ink">Sam&rsquo;s dad has Thursday.</p>
            </div>
          </Room>
          <Room place="Fridge door" k="next" title="Paper counts." line="Write it where the family looks. It still reaches the plan.">
            <div className="flex items-center justify-center gap-3">
              <div className="-rotate-3 rounded-lg bg-sand border border-white shadow-sm px-3.5 py-3 w-[46%]">
                <p className="text-base text-copper italic leading-snug" style={{ fontFamily: 'cursive' }}>dentist thu 3:30</p>
                <span className="block mt-2 h-px bg-copper/25" /><span className="block mt-2 h-px bg-copper/25 w-2/3" />
              </div>
              <svg width="22" height="12" viewBox="0 0 22 12" fill="none" className="next-nudge flex-shrink-0" aria-hidden="true"><path d="M1 6h18M15 2l4 4-4 4" stroke="#3D64AE" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <p className="rounded-xl bg-white border border-ink/[0.07] shadow-sm px-3 py-2 text-xs font-medium text-ink w-[40%]"><span className="inline-block w-1 h-3 rounded-full bg-accent mr-1.5 align-middle" />Dentist, Maya · Thu 3:30</p>
            </div>
          </Room>
          <Room place="Kitchen" k="later" title="Say it out loud." line="Hands full. The list still gets longer.">
            <div className="flex items-center gap-5">
              <span className="relative flex items-center justify-center w-20 h-20 flex-shrink-0 text-accent">
                <span className="voice-ring absolute inset-0 rounded-full border border-accent/40" /><span className="voice-ring absolute inset-0 rounded-full border border-accent/40" style={{ animationDelay: '1s' }} />
                <Glyph name="speaker" size={40} />
              </span>
              <div className="space-y-2 min-w-0">
                <p className="text-ink text-[0.95rem] italic">&ldquo;We&rsquo;re out of eggs.&rdquo;</p>
                <p className="w-fit rounded-xl bg-white border border-ink/[0.07] shadow-sm px-3 py-2 text-xs font-medium text-ink"><span className="inline-block w-1 h-3 rounded-full bg-accent mr-1.5 align-middle" />Eggs · Saturday&rsquo;s shop</p>
              </div>
            </div>
          </Room>
          <Room place="At the store" k="later" title="The list, in view." line="Glasses show what is left, in the order you walk.">
            <div className="rounded-2xl bg-gradient-to-br from-navy to-ink text-paper p-4 h-full flex flex-col justify-center">
              <p className={`${mono} text-sky flex items-center gap-2 mb-3`}><Glyph name="glasses" size={18} /> Aisle 4</p>
              {[['Eggs', true], ['Milk', false], ['Lunchbox snacks', false]].map(([t, done]) => (
                <p key={String(t)} className={`flex items-center gap-2.5 py-1 text-sm ${done ? 'text-paper/50 line-through' : ''}`}>
                  <span className={`w-3.5 h-3.5 rounded-full border ${done ? 'bg-sky border-sky' : 'border-paper/50'}`} />{t}
                </p>
              ))}
            </div>
          </Room>
          <Room place="Hallway" k="later" title="A robot that works from the plan." line="It knows Saturday is a game day, because your calendar does.">
            <div className="flex items-center gap-5">
              <span className="robot-bob w-20 h-20 rounded-3xl bg-gradient-to-br from-sky-soft to-sky flex items-center justify-center text-navy flex-shrink-0"><Glyph name="robot" size={44} /></span>
              <ul className="space-y-1.5 text-sm text-ink min-w-0">
                {[['Soccer kit in the wash', true], ['Boots by the door', true], ['Snack packed for 7:15', false]].map(([t, done]) => (
                  <li key={String(t)} className="flex items-center gap-2.5">
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center border flex-shrink-0 ${done ? 'bg-accent border-accent' : 'border-ink/25 bg-white'}`}>
                      {done && <svg width="8" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                    </span>
                    <span className={done ? 'text-ink-soft' : 'font-medium'}>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Room>
          <Room place="The whole house" k="later" title="A home that knows tomorrow." line="Early pickup, so the house gets ready before you do.">
            <ul className="space-y-2.5">
              {[['thermostat', 'Heat', '6:00 am'], ['bulb', 'Porch light', '5:30 pm'], ['lock', 'Door for Grandma', '3:00 pm']].map(([g, what, at]) => (
                <li key={what} className="flex items-center gap-3 rounded-xl bg-white border border-ink/[0.06] px-3 py-2.5">
                  <span className="text-accent"><Glyph name={g} size={20} /></span>
                  <span className="flex-1 text-sm font-medium text-ink">{what}</span>
                  <span className="font-mono text-[0.68rem] text-ink-soft">{at}</span>
                </li>
              ))}
            </ul>
          </Room>
        </div>
      </div>
    </section>
  )
}

function ForYou() {
  const slots = [false, true, false, false, false, true, false]
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <Reveal>
          <div className="flex items-center gap-3 mb-4"><When k="now" /></div>
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight leading-[1.05]">And something<br /><span className="text-accent">for you.</span></h2>
          <p className="text-ink-soft text-lg mt-4 max-w-sm">Compass keeps your own goals on the plan, not only everyone else&rsquo;s.</p>
        </Reveal>
        <div className="space-y-3">
          <Reveal><You>I want to run twice a week again.</You></Reveal>
          <Reveal delay={250}><Says agent="compass">Two slots that miss every pickup: Tuesday 6:15 am and Saturday 8.</Says></Reveal>
          <Reveal delay={500}>
            <div className="ml-12 flex gap-1.5">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={i} className={`flex-1 rounded-xl py-2.5 text-center text-xs font-semibold border ${slots[i] ? 'bg-accent text-paper border-accent btn-pillow' : 'bg-white/70 border-ink/[0.06] text-ink-soft'}`}>{d}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default function Parents() {
  return (
    <div className="min-h-screen">
      <section className="relative px-6 pt-20 pb-20 sm:pt-28 sm:pb-28">
        <HeroCopy center eyebrow="For parents" title={['The whole house,', 'in one place.']} lead="Four people, one week. Centerboard holds the family's plans. Your crew catches what is about to collide." />
        <Board />
      </section>
      <section className="relative px-6 pb-20 sm:pb-28 overflow-hidden"><PageDevice /></section>
      <House />
      <ForYou />
      <PageEnd close="A crew for the home front." />
    </div>
  )
}
