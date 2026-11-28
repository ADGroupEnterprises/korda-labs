'use client'
import Reveal from '@/components/Reveal'
import { Face, When, Glyph, HeroCopy, PageEnd, mono, type Stage } from './kit'

/* Freelancers. A company of one runs on paperwork: a job ticket that prints itself, a board of
   every client, your crew talking to a client's crew, and a ticker of what is on the way. */

const JOB: [string, string, string][] = [
  ['Moodboard', 'Nov 17', '2 h'],
  ['Logo routes', 'Nov 19', '4 h'],
  ['Guide draft', 'Nov 24', '5 h'],
  ['Final files', 'Nov 27', '2 h'],
]

function Ticket() {
  let i = 0
  const d = () => ({ animationDelay: `${0.5 + i++ * 0.16}s` })
  const rule = 'rise my-3 border-t border-dashed border-ink/25'
  return (
    <div className="ticket-wrap relative w-full max-w-[22rem] mx-auto lg:mx-0 lg:ml-6">
      <div className="ticket bg-white text-ink font-mono text-[0.8rem] px-6 pt-6 pb-9">
        <p style={d()} className="rise flex justify-between text-ink-soft text-[0.62rem] uppercase tracking-wider"><span>New job</span><span>10:50 am</span></p>
        <p style={d()} className="rise mt-3 font-sans italic text-ink-soft text-sm leading-snug">&ldquo;New project from Lumen: brand guide, due the 30th.&rdquo;</p>
        <hr style={d()} className={rule} />
        <p style={d()} className="rise font-display font-bold text-xl mb-3">Lumen · Brand guide</p>
        {JOB.map(([what, day, h], n) => (
          <p key={what} style={d()} className="rise flex items-baseline gap-2 py-1">
            <span className="text-ink-soft">{n + 1}</span><span className="font-semibold">{what}</span>
            <span className="flex-1 border-b border-dotted border-ink/30 translate-y-[-3px]" />
            <span className="text-ink-soft">{day}</span><span className="w-8 text-right">{h}</span>
          </p>
        ))}
        <hr style={d()} className={rule} />
        <p style={d()} className="rise flex items-baseline gap-2 py-1"><span className="font-semibold">Invoice reminder</span><span className="flex-1 border-b border-dotted border-ink/30 translate-y-[-3px]" /><span className="text-ink-soft">Dec 1</span></p>
        <p style={d()} className="rise flex items-baseline gap-2 py-1"><span className="font-semibold">Total</span><span className="flex-1 border-b border-dotted border-ink/30 translate-y-[-3px]" /><span>13 h</span></p>
        <p style={d()} className="rise mt-4 flex items-center gap-2.5 font-sans text-xs text-ink-soft"><Face agent="bob" size={26} />Planned by Bob. Nothing booked without your say.</p>
      </div>
    </div>
  )
}

const tone: Record<string, string> = {
  risk: 'bg-sand border-brass/60 text-copper',
  ok: 'bg-accent text-paper border-accent',
  plan: 'bg-white/70 border-ink/10 text-ink',
  you: 'bg-sky-soft border-accent/25 text-accent',
}
const CLIENTS: [string, string, string, string, string][] = [
  ['Acme', 'Homepage v2', 'Today', 'Three hours left', 'risk'],
  ['Northwind', 'Invoice', 'Tomorrow', 'Ready to send', 'ok'],
  ['Lumen', 'Moodboard', 'Nov 17', 'Planned', 'plan'],
  ['Harlow & Co', 'Intro call', 'Thu 2:00', 'On the calendar', 'plan'],
  ['You', 'Portfolio refresh', 'Mon 9:00', 'Kept by Compass', 'you'],
]

function Clients() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="max-w-5xl mx-auto">
        <Reveal className="mb-8 sm:mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight">Every client, one glance.</h2>
          <When k="now" />
        </Reveal>
        <Reveal>
          <ul className="border-t border-ink/15">
            {CLIENTS.map(([name, what, when, state, t], i) => (
              <li key={name} style={{ animationDelay: `${i * 0.12}s` }} className="flip-row grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_7rem_11rem] items-center gap-x-4 gap-y-1 border-b border-ink/15 py-4 sm:py-5">
                <span className={`font-display font-bold tracking-tight text-2xl sm:text-4xl ${t === 'you' ? 'text-accent' : 'text-ink'}`}>{name}</span>
                <span className="order-3 sm:order-none col-span-2 sm:col-span-1 text-ink-soft sm:text-lg">{what}<span className="sm:hidden font-mono text-xs ml-2">· {when}</span></span>
                <span className="hidden sm:block font-mono text-sm text-ink">{when}</span>
                <span className={`justify-self-end rounded-full border px-3 py-1 text-xs sm:text-sm font-semibold whitespace-nowrap ${tone[t]}`}>{t === 'risk' && <span className="inline-block w-1.5 h-1.5 rounded-full bg-brass plan-pulse mr-1.5 align-middle" />}{state}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

const THREAD: [boolean, string][] = [
  [true, 'Kickoff next week? Sixty minutes.'],
  [false, 'Monday 11 or Tuesday 2.'],
  [true, 'Monday 11. The brief arrives Friday.'],
  [false, 'Confirmed.'],
]

function Handshake() {
  return (
    <section className="relative px-6 py-24 sm:py-32">
      <div className="max-w-4xl mx-auto">
        <Reveal className="text-center mb-10 sm:mb-14">
          <div className="mb-4"><When k="next" /></div>
          <h2 className="font-display font-bold text-ink text-3xl sm:text-5xl tracking-tight">Your crew meets theirs.</h2>
          <p className="text-ink-soft text-lg mt-3">Not here yet. The kickoff gets agreed without the email chain.</p>
        </Reveal>
        <div className="rounded-[1.75rem] glass p-5 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <span className="flex items-center gap-2.5"><Face agent="zoe" size={44} /><span className={`${mono} text-ink-soft`}>Your crew</span></span>
            <span className="relative flex-1 mx-4 h-px bg-accent/30"><span className="crew-dot absolute top-1/2 w-2 h-2 -mt-1 rounded-full bg-accent" /><span className="crew-dot crew-dot-back absolute top-1/2 w-2 h-2 -mt-1 rounded-full bg-brass" /></span>
            <span className="flex items-center gap-2.5"><span className={`${mono} text-ink-soft text-right`}>Lumen&rsquo;s crew</span><Face agent="zoe" size={44} className="ring-2 ring-brass/60" /></span>
          </div>
          <div className="space-y-3">
            {THREAD.map(([mine, says], i) => (
              <Reveal key={says} delay={i * 320}>
                <p className={`w-fit max-w-[80%] px-4 py-2.5 text-[0.95rem] sm:text-base text-ink ${mine ? 'rounded-[5px_18px_18px_18px] bg-white border border-ink/[0.07] shadow-sm' : 'ml-auto rounded-[18px_5px_18px_18px] border border-brass/40 bg-sand/70'}`}>{says}</p>
              </Reveal>
            ))}
            <Reveal delay={THREAD.length * 320}>
              <p className="mx-auto mt-5 w-fit flex items-center gap-2 rounded-full bg-accent text-paper btn-pillow px-5 py-2.5 text-sm font-semibold">
                <svg width="12" height="10" viewBox="0 0 10 8" fill="none"><path d="M1 4l2.5 2.5L9 1" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                On both calendars, after your OK.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

const COMING: { glyph: string; name: string; line: string; k: Stage }[] = [
  { glyph: 'text', name: 'Text', line: '“What’s due this week?”', k: 'next' },
  { glyph: 'notebook', name: 'Notebook', line: 'Call notes become tasks.', k: 'next' },
  { glyph: 'mic', name: 'Voice on site', line: 'Say the measurements. Get the quote draft.', k: 'later' },
  { glyph: 'invoice', name: 'Your invoicing app', line: 'The invoice drafts itself.', k: 'later' },
  { glyph: 'glasses', name: 'Glasses', line: 'The brief in view while you work.', k: 'later' },
  { glyph: 'watch', name: 'Watch', line: 'A nudge when a job runs over.', k: 'later' },
  { glyph: 'car', name: 'Car', line: 'Tomorrow’s jobs, in order, on the drive home.', k: 'later' },
]

function Ticker() {
  const Item = ({ c }: { c: typeof COMING[number] }) => (
    <li className="flex items-center gap-3 rounded-full glass pl-3 pr-4 py-2.5 flex-shrink-0">
      <span className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-accent"><Glyph name={c.glyph} size={20} /></span>
      <span className="whitespace-nowrap"><span className="font-display font-bold text-ink">{c.name}.</span> <span className="text-ink-soft">{c.line}</span></span>
      <When k={c.k} />
    </li>
  )
  return (
    <section className="relative pb-8 overflow-hidden">
      <p className={`${mono} text-ink-soft text-center mb-5`}>Also on the way</p>
      <div className="ticker-mask">
        <ul className="ticker flex gap-3 w-max">
          {COMING.map((c) => <Item key={c.name} c={c} />)}
          {COMING.map((c) => <Item key={c.name + '2'} c={c} />)}
        </ul>
      </div>
    </section>
  )
}

export default function Freelancers() {
  return (
    <div className="min-h-screen">
      <section className="relative px-6 pt-20 pb-20 sm:pt-28 sm:pb-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-14 lg:gap-10 items-center">
          <div className="order-2 lg:order-1"><Ticket /></div>
          <div className="order-1 lg:order-2"><HeroCopy eyebrow="For freelancers" title={['Clients, deadlines, calendar.', 'One place.']} lead="Say what the job is. Centerboard holds it, and your crew turns it into dated work and a reminder to get paid." /></div>
        </div>
      </section>
      <Clients />
      <Handshake />
      <Ticker />
      <PageEnd close="A crew for a company of one." />
    </div>
  )
}
