'use client'
import { useRef } from 'react'
import { useGlide, smooth } from '@/lib/useScrub'
import { ProductMark, ZoeBadge, CrewMark } from '@/components/marks/Brand'
import { GLYPH, tones } from '@/components/AppCloud'

/* How Centerboard is built, told by scrolling: the section pins, and the picture assembles in
   five beats (backbone, apps, crew, channels, what comes next) as the page moves. In the crew beat
   the agents Zoe brings in leave from her badge, so the picture says the crew can grow. Progress glides
   toward the scroll position and is written to CSS variables once per frame; every moving part
   reads them, so there is no re-render while scrolling. A button in the bottom right says there is
   more and steps to the next beat, because a pinned screen can look like the end of the page. */

const STEPS = [
  { title: 'One place that knows you.', body: 'Your goals, plans and information. Off until you turn it on.' },
  { title: 'Connected to what you use.', body: 'Calendar, mail, notes, health and more. Each one is your call.' },
  { title: 'A small crew.', body: 'Zoe, Compass and Bob, and more agents when a job needs them. Each job goes to the AI that fits it.' },
  { title: 'Wherever you are.', body: 'Web today. Desktop and phone with Apps. Text soon.' },
  { title: 'Whatever you use.', body: 'A paper notebook. Your home. What comes after. On the horizon.' },
]

// Where each beat has settled, as a share of the scroll run: the cue button steps to these.
const STOPS = [0.25, 0.47, 0.7, 0.97]

const HOLDS = ['Goals', 'Plans', 'Calendar', 'Memory', 'Permissions']

const CREW = [
  { name: 'Zoe', role: 'Orchestrator', x: 50, y: 17, mark: <ZoeBadge size={34} /> },
  { name: 'Compass', role: 'Goals', x: 17, y: 56, mark: <CrewMark agent="compass" size={34} /> },
  { name: 'Bob', role: 'Tasks', x: 83, y: 56, mark: <CrewMark agent="task-manager" size={34} /> },
]

// The agents Zoe brings in for a bigger job: unnamed, so they are drawn as small marks, not badges.
// They leave from Zoe and settle in two wings beside her; a pill above says there are more than
// are drawn. Angles are measured up from the horizontal on each side, so no two share a line.
const ZOE = { x: 50, y: 13.6 }
const WING: [number, number, 0 | 1 | 2][] = [[-11, 12.2, 1], [8, 17.4, 0], [27, 12.6, 2], [38, 17.8, 1]]
const AGENTS = WING.flatMap(([deg, r, size]) => {
  const dx = r * Math.cos((deg * Math.PI) / 180), dy = -r * Math.sin((deg * Math.PI) / 180)
  return [{ x: ZOE.x - dx, y: ZOE.y + dy, size }, { x: ZOE.x + dx, y: ZOE.y + dy, size }]
})
const MORE = { x: 50, y: -1.6 }
const AGENT_SIZE = ['w-2.5 h-2.5 sm:w-3.5 sm:h-3.5', 'w-3 h-3 sm:w-[1.1rem] sm:h-[1.1rem]', 'w-3.5 h-3.5 sm:w-[1.4rem] sm:h-[1.4rem]']
// An agent's own 0..1: after the crew has arrived, one at a time.
const hatch = (j: number) => `clamp(0, calc(var(--s3) * 3.4 - 1.3 - ${(j * 0.1).toFixed(2)}), 1)`

const glyph = {
  web: <><rect x="3" y="4.5" width="18" height="15" rx="2.5" /><path d="M3 9h18" /></>,
  desktop: <><rect x="4" y="5" width="16" height="10.5" rx="1.8" /><path d="M2.5 19h19" /></>,
  phone: <><rect x="7.5" y="3" width="9" height="18" rx="2.4" /><path d="M11 18h2" /></>,
  text: <path d="M4.5 6.5a2.5 2.5 0 0 1 2.5-2.5h10a2.5 2.5 0 0 1 2.5 2.5v6.5a2.5 2.5 0 0 1-2.5 2.5h-5l-4 3.5v-3.5h-1a2.5 2.5 0 0 1-2.5-2.5z" />,
}

const CHANNELS: { name: string; note: string; x: number; y: number; icon: keyof typeof glyph; soon?: boolean }[] = [
  { name: 'Web', note: 'Free', x: 13, y: 13, icon: 'web' },
  { name: 'Desktop', note: 'Apps', x: 87, y: 13, icon: 'desktop' },
  { name: 'Phone', note: 'Apps', x: 22, y: 91, icon: 'phone' },
  { name: 'Text', note: 'Soon', x: 78, y: 91, icon: 'text', soon: true },
]

// Further out, and further off: things Centerboard is meant to reach one day. Always drawn dashed.
const HORIZON: { name: string; note: string; x: number; y: number; icon: React.ReactNode }[] = [
  { name: 'Notebook', note: 'On the roadmap', x: 2, y: 35, icon: <><rect x="6" y="3.5" width="13" height="17" rx="2" /><path d="M9.5 3.5v17M4 8h3M4 12h3M4 16h3" /></> },
  { name: 'Home', note: 'Later', x: 98, y: 35, icon: <><path d="M4 11l8-6.5 8 6.5" /><path d="M6.5 10v9h11v-9" /><path d="M10.5 19v-5h3v5" /></> },
  { name: 'Robots', note: 'Later', x: 47, y: 107, icon: <><rect x="5.5" y="8" width="13" height="10" rx="3" /><path d="M12 8V4.5M9.5 12.5v1.5M14.5 12.5v1.5M3 12v3M21 12v3" /><circle cx="12" cy="3.6" r="1" /></> },
]

// The apps sit on a ring just outside the backbone, in the gaps between crew and channel lines.
const APPS: [string, keyof typeof tones, number][] = [
  ['cal', 'blue', -155], ['mail', 'sand', -125], ['note', 'white', -55], ['heart', 'sand', -25],
  ['check', 'blue', 40], ['pulse', 'brass', 65], ['music', 'navy', 90], ['watch', 'sky', 115], ['book', 'brass', 140],
]
const ring = (deg: number, r: number) => ({ x: 50 + r * Math.cos((deg * Math.PI) / 180), y: 50 + r * Math.sin((deg * Math.PI) / 180) })

// Lines leave from the edge of the backbone card, never from under it.
const edge = (x: number, y: number) => {
  const dx = x - 50, dy = y - 50
  const t = Math.min(24.5 / Math.abs(dx || 0.001), 16 / Math.abs(dy || 0.001))
  return { x1: 50 + dx * t, y1: 50 + dy * t }
}

// A part's own 0..1, staggered by its index within its beat.
const part = (beat: string, i: number) => `clamp(0, calc(var(${beat}) * 2.4 - ${i * 0.22}), 1)`

export default function ScrollStory() {
  const ref = useRef<HTMLElement>(null)
  const cue = useRef<HTMLButtonElement>(null)
  const cueLabel = useRef<HTMLSpanElement>(null)
  const cueCount = useRef<HTMLSpanElement>(null)
  const beat = useRef(-1)

  useGlide(ref, (rect, vh) => -rect.top / Math.max(1, rect.height - vh), (p, still) => {
    const el = ref.current!
    const raw = still ? 1 : p
    const set = (k: string, v: number) => el.style.setProperty(k, v.toFixed(3))
    set('--s1', smooth((raw + 0.2) / 0.22))
    const apps = smooth((raw - 0.13) / 0.16), pull = smooth((raw - 0.5) / 0.08)
    set('--s2', still ? 0 : apps * (1 - pull)) // apps come out, then are drawn back in to clear the stage
    set('--s3', smooth((raw - 0.33) / 0.16))
    set('--s4', smooth((raw - 0.57) / 0.17))
    set('--s5', smooth((raw - 0.8) / 0.16))
    const to2 = smooth((raw - 0.11) / 0.08), to3 = smooth((raw - 0.31) / 0.08), to4 = smooth((raw - 0.52) / 0.08), to5 = smooth((raw - 0.77) / 0.08)
    set('--a1', still ? 1 : 1 - to2)
    set('--a2', still ? 1 : to2 * (1 - to3))
    set('--a3', still ? 1 : to3 * (1 - to4))
    set('--a4', still ? 1 : to4 * (1 - to5))
    set('--a5', still ? 1 : to5)
    set('--bar', Math.min(1, Math.max(0, raw)))

    // The cue: up while the story is pinned, and it names the beat you are on.
    const on = !still && raw > -0.04 && raw < 0.99
    const now = !on ? -1 : raw < 0.15 ? 0 : raw < 0.35 ? 1 : raw < 0.56 ? 2 : raw < 0.81 ? 3 : 4
    if (now !== beat.current && cue.current) {
      beat.current = now
      cue.current.dataset.on = on ? '1' : '0'
      cue.current.tabIndex = on ? 0 : -1
      if (on) {
        if (cueCount.current) cueCount.current.textContent = `${now + 1} / ${STEPS.length}`
        if (cueLabel.current) cueLabel.current.textContent = now === STEPS.length - 1 ? 'More below' : 'Keep scrolling'
      }
    }
  })

  // The cue is also a button: it moves the page to the next beat, and past the story after the last.
  const next = () => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY, run = el.offsetHeight - window.innerHeight
    const to = beat.current >= STOPS.length ? top + el.offsetHeight - 80 : top + run * STOPS[Math.max(0, beat.current)]
    window.scrollTo({ top: to, behavior: 'smooth' })
  }

  return (
    <section ref={ref} id="how-it-is-built" className="story relative px-6" style={{ ['--s1' as string]: 0, ['--s2' as string]: 0, ['--s3' as string]: 0, ['--s4' as string]: 0, ['--s5' as string]: 0, ['--a5' as string]: 0, ['--a1' as string]: 1, ['--a2' as string]: 0, ['--a3' as string]: 0, ['--a4' as string]: 0, ['--bar' as string]: 0 }}>
      <div className="story-pin max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] gap-6 lg:gap-16 items-center">
        {/* The three beats */}
        <div className="relative lg:pl-7">
          <span className="hidden lg:block absolute left-0 top-1 bottom-1 w-[3px] rounded-full bg-ink/10 overflow-hidden" aria-hidden="true">
            <span className="block w-full h-full bg-copper origin-top" style={{ transform: 'scaleY(var(--bar))' }} />
          </span>
          <ol className="story-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} style={{ ['--a' as string]: `var(--a${i + 1})` }} className="story-step lg:py-3">
                <h2 className="font-display font-bold text-ink text-4xl sm:text-5xl lg:text-[2.75rem] leading-[1.04] mb-2">{s.title}</h2>
                <p className="text-ink-soft text-lg leading-relaxed max-w-md">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* The picture */}
        <div className="relative w-full max-w-[21rem] sm:max-w-[30rem] lg:max-w-none mx-auto aspect-square" style={{ transform: 'scale(calc(1 - 0.2 * var(--s5)))' }} aria-hidden="true">
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full overflow-visible" fill="none">
            {CREW.map((c, i) => (
              <line key={c.name} {...edge(c.x, c.y)} x2={c.x} y2={c.y} pathLength={1} stroke="#3D64AE" strokeOpacity="0.45" strokeWidth="0.45" strokeDasharray="1" style={{ strokeDashoffset: `calc(1 - ${part('--s3', i)})` }} />
            ))}
            {AGENTS.map((a, j) => (
              <line key={j} x1={ZOE.x} y1={ZOE.y} x2={a.x} y2={a.y} pathLength={1} stroke="#3D64AE" strokeOpacity="0.38" strokeWidth="0.28" strokeDasharray="1" style={{ strokeDashoffset: `calc(1 - ${hatch(j)})` }} />
            ))}
            <line x1={ZOE.x} y1={ZOE.y} x2={MORE.x} y2={MORE.y} pathLength={1} stroke="#3D64AE" strokeOpacity="0.38" strokeWidth="0.28" strokeDasharray="1" style={{ strokeDashoffset: `calc(1 - ${hatch(AGENTS.length)})` }} />
            {CHANNELS.map((c, i) => (
              <line key={c.name} {...edge(c.x, c.y)} x2={c.x} y2={c.y} pathLength={1} stroke="#3D64AE" strokeOpacity="0.55" strokeWidth="0.55" strokeDasharray={c.soon ? '0.03 0.03' : '1'} style={c.soon ? { opacity: part('--s4', i) } : { strokeDashoffset: `calc(1 - ${part('--s4', i)})` }} />
            ))}
            {HORIZON.map((h, i) => (
              <line key={h.name} {...edge(h.x, h.y)} x2={h.x} y2={h.y} pathLength={1} stroke="#27405A" strokeOpacity="0.3" strokeWidth="0.35" strokeDasharray="0.025 0.025" style={{ opacity: part('--s5', i) }} />
            ))}
            <circle cx="50" cy="50" r="36" stroke="#3D64AE" strokeOpacity="0.14" strokeWidth="0.3" strokeDasharray="0.6 1.4" style={{ opacity: 'var(--s3)', transformOrigin: '50px 50px', transform: 'rotate(calc(var(--bar) * 80deg))' }} />
          </svg>

          {/* Apps */}
          {APPS.map(([g, tone, deg], i) => {
            const at = ring(deg, 30), from = ring(deg, 12)
            const k = part('--s2', i * 0.6)
            return (
              <span key={deg} className={`absolute w-8 h-8 sm:w-11 sm:h-11 rounded-[0.7rem] sm:rounded-2xl bg-gradient-to-br ${tones[tone]} flex items-center justify-center ring-1 ring-inset ring-white/60 shadow-[0_10px_22px_-12px_rgba(15,41,66,0.55)]`} style={{ left: `calc(${from.x}% + (${at.x - from.x}%) * ${k})`, top: `calc(${from.y}% + (${at.y - from.y}%) * ${k})`, opacity: k, transform: `translate(-50%, -50%) scale(calc(0.4 + 0.6 * ${k}))` }}>
                <svg viewBox="0 0 24 24" className="w-[52%] h-[52%]">{GLYPH[g]}</svg>
              </span>
            )
          })}

          {/* Backbone */}
          <div className="absolute left-1/2 top-1/2 w-[46%] z-10" style={{ opacity: 'var(--s1)', transform: 'translate(-50%, -50%) scale(calc(0.82 + 0.18 * var(--s1)))' }}>
            <div className="rounded-[1.6rem] bg-paper"><div className="rounded-[1.6rem] glass p-3 sm:p-4 shadow-[0_24px_60px_-28px_rgba(15,41,66,0.45)]">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shadow-sm"><ProductMark size={18} /></span>
                <span className="font-display font-bold text-ink text-sm sm:text-base">Centerboard</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {HOLDS.map((h, i) => (
                  <span key={h} className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white/80 border border-ink/[0.07] text-[0.62rem] sm:text-xs font-medium text-ink" style={{ opacity: part('--s1', i + 1), transform: `translateY(calc((1 - ${part('--s1', i + 1)}) * 8px))` }}>{h}</span>
                ))}
              </div>
            </div></div>
          </div>

          {/* The agents Zoe brings in */}
          {AGENTS.map((a, j) => (
            <span key={j} className={`absolute rounded-full bg-white shadow-[0_5px_12px_-5px_rgba(15,41,66,0.55)] ring-1 ring-accent/20 flex items-center justify-center ${AGENT_SIZE[a.size]}`} style={{ left: `calc(${ZOE.x}% + (${(a.x - ZOE.x).toFixed(2)}%) * ${hatch(j)})`, top: `calc(${ZOE.y}% + (${(a.y - ZOE.y).toFixed(2)}%) * ${hatch(j)})`, opacity: `min(1, calc(${hatch(j)} * 2.5))`, transform: `translate(-50%, -50%) scale(calc(0.3 + 0.7 * ${hatch(j)}))` }}>
              <span className="w-[42%] h-[42%] rounded-full bg-gradient-to-br from-[#6C96E0] to-[#3D64AE]" />
            </span>
          ))}
          <span className="absolute whitespace-nowrap rounded-full bg-white ring-1 ring-accent/25 shadow-[0_6px_14px_-6px_rgba(61,100,174,0.6)] px-2 py-[0.2rem] sm:px-2.5 sm:py-1 text-[0.56rem] sm:text-[0.7rem] font-semibold leading-none text-accent" style={{ left: `${MORE.x}%`, top: `calc(${ZOE.y}% + (${(MORE.y - ZOE.y).toFixed(2)}%) * ${hatch(AGENTS.length)})`, opacity: `min(1, calc(${hatch(AGENTS.length)} * 2.5))`, transform: `translate(-50%, -50%) scale(calc(0.5 + 0.5 * ${hatch(AGENTS.length)}))` }}>+ more agents</span>

          {/* Crew */}
          {CREW.map((c, i) => (
            <div key={c.name} className="absolute" style={{ left: `${c.x}%`, top: `${c.y}%`, opacity: part('--s3', i), transform: `translate(-50%, -50%) scale(calc(0.5 + 0.5 * ${part('--s3', i)}))` }}>
              <div className="flex flex-col items-center gap-1">
                <span className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white border border-white shadow-[0_12px_30px_-14px_rgba(15,41,66,0.5)] flex items-center justify-center">{c.mark}</span>
                <span className="text-[0.66rem] sm:text-xs font-semibold text-ink leading-none">{c.name}</span>
                <span className="font-mono text-[0.5rem] sm:text-[0.56rem] uppercase tracking-[0.14em] text-ink-soft leading-none">{c.role}</span>
              </div>
            </div>
          ))}

          {/* Channels */}
          {CHANNELS.map((c, i) => (
            <div key={c.name} className="absolute" style={{ left: `${c.x}%`, top: `${c.y}%`, opacity: part('--s4', i), transform: `translate(calc(-50% + (1 - ${part('--s4', i)}) * ${(c.x - 50) * 0.9}px), calc(-50% + (1 - ${part('--s4', i)}) * ${(c.y - 50) * 0.9}px))` }}>
              <div className={`flex items-center gap-2.5 rounded-2xl pl-2 pr-3 py-2 sm:pl-2.5 sm:pr-4 sm:py-2.5 ${c.soon ? 'border border-dashed border-accent/50 bg-paper' : 'bg-white border border-accent/25 shadow-[0_16px_36px_-16px_rgba(61,100,174,0.6)]'}`}>
                <span className={`w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${c.soon ? 'bg-sky-soft text-accent' : 'bg-gradient-to-br from-[#5B86D6] to-[#3D64AE] text-white'}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="w-[58%] h-[58%]">{glyph[c.icon]}</svg>
                </span>
                <span className="leading-tight">
                  <span className="block text-xs sm:text-base font-semibold text-ink">{c.name}</span>
                  <span className="block font-mono text-[0.5rem] sm:text-[0.56rem] uppercase tracking-[0.12em] text-ink-soft whitespace-nowrap">{c.note}</span>
                </span>
              </div>
            </div>
          ))}

          {/* On the horizon */}
          {HORIZON.map((h, i) => (
            <div key={h.name} className="absolute" style={{ left: `${h.x}%`, top: `${h.y}%`, opacity: part('--s5', i), transform: `translate(-50%, -50%) scale(calc(0.7 + 0.3 * ${part('--s5', i)}))` }}>
              <div className="flex items-center gap-2 rounded-2xl border border-dashed border-ink/30 bg-paper px-2.5 py-2 sm:px-3 sm:py-2.5">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#49617B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">{h.icon}</svg>
                <span className="leading-tight">
                  <span className="block text-xs sm:text-sm font-semibold text-ink">{h.name}</span>
                  <span className="block font-mono text-[0.5rem] sm:text-[0.56rem] uppercase tracking-[0.12em] text-ink-soft whitespace-nowrap">{h.note}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button ref={cue} type="button" onClick={next} data-on="0" tabIndex={-1} className="story-cue" aria-label="Keep scrolling. Go to the next step.">
        <span className="story-cue-text">
          <span ref={cueLabel}>Keep scrolling</span>
          <span ref={cueCount} className="story-cue-count">1 / 5</span>
        </span>
        <span className="story-cue-arrow" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2.5v10.5M3.5 8.8L8 13.2l4.5-4.4" /></svg>
        </span>
      </button>
    </section>
  )
}
