'use client'
import { useState } from 'react'

/* What private means here, as cards that float around a centre. Pick one and it flies to the
   middle and opens; the one that was open goes back to its place (a dashed outline keeps the
   place). The closed face of each card is a button, and the open card has previous and next
   buttons, so it works by tap, click or keyboard. Positions: x/y are the desktop home as a share
   of the stage; mx/my are the phone home (two loose columns under the open card). */

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
const GLYPH: Record<string, React.ReactNode> = {
  tag: <><path d="M3.5 11.6V5a1.5 1.5 0 0 1 1.5-1.5h6.6a1.5 1.5 0 0 1 1 .4l7.5 7.5a1.5 1.5 0 0 1 0 2.2l-6.5 6.5a1.5 1.5 0 0 1-2.2 0L3.9 12.6a1.5 1.5 0 0 1-.4-1z" /><circle cx="8" cy="8" r="1.3" /></>,
  book: <><path d="M12 6.6C10 5.3 7.5 5 4.5 5.4v12.4c3-.4 5.5-.1 7.5 1.2 2-1.3 4.5-1.6 7.5-1.2V5.4c-3-.4-5.5-.1-7.5 1.2z" /><path d="M12 6.6V19" /></>,
  toggle: <><rect x="2.8" y="7.2" width="18.4" height="9.6" rx="4.8" /><circle cx="7.8" cy="12" r="2.5" /></>,
  bounds: <><rect x="4" y="4" width="16" height="16" rx="3.5" strokeDasharray="3 2.7" /><circle cx="12" cy="12" r="2.2" /></>,
  log: <><path d="M9 7h10.5M9 12h10.5M9 17h10.5" /><path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" strokeWidth="2.4" /></>,
  cube: <><path d="M12 3.4l7.6 4.3v8.6L12 20.6l-7.6-4.3V7.7z" /><path d="M4.7 7.9L12 12l7.3-4.1M12 12v8.4" /></>,
  key: <><circle cx="8" cy="15.5" r="3.6" /><path d="M10.6 12.9L19.5 4M15.5 8l2.6 2.6M18 5.5l1.8 1.8" /></>,
  out: <><path d="M12.5 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h6" /><path d="M10 12h10.5M16.8 8.2l3.7 3.8-3.7 3.8" /></>,
  home: <><path d="M3.8 11.2L12 4.5l8.2 6.7" /><path d="M6.2 9.8v9.7h11.6V9.8" /><rect x="9.9" y="13.4" width="4.2" height="3.6" rx="0.9" /><path d="M10.8 13.4v-.9a1.2 1.2 0 0 1 2.4 0v.9" /></>,
}

type Item = { title: string; desc: string; glyph: string; apps?: boolean; x: number; y: number; mx: number; my: number; r: number; k: number; dur: number }
const col = [25.5, 74.5]
const row = (n: number, right = false) => 20.7 + n * 4.75 + (right ? 0.95 : 0)

const ITEMS: Item[] = [
  { title: 'Never sold', desc: 'Your data is not for sale, to anyone.', glyph: 'tag', x: 50, y: 8.6, mx: col[0], my: row(0), r: -2, k: 1, dur: 6.5 },
  { title: 'Never used for training', desc: 'Your conversations and data are never used to train a model.', glyph: 'book', x: 12.5, y: 16.5, mx: col[1], my: row(0, true), r: 3, k: 0.95, dur: 7.4 },
  { title: 'Off until you turn it on', desc: 'Nothing runs on its own until you switch it on.', glyph: 'toggle', x: 87.9, y: 19, mx: col[0], my: row(1), r: -3, k: 1.03, dur: 5.8 },
  { title: 'You set the boundaries', desc: 'Choose the folders, sites and services each agent can touch.', glyph: 'bounds', x: 21.5, y: 44.6, mx: col[1], my: row(1, true), r: -2.5, k: 1.03, dur: 8.2 },
  { title: 'On the record', desc: 'Every action is logged, and you can review it.', glyph: 'log', x: 78.5, y: 47, mx: col[0], my: row(2), r: 2.5, k: 0.95, dur: 6.9 },
  { title: 'Bring your own models', desc: 'Use OpenAI, Anthropic, Gemini, or a model on your own machine.', glyph: 'cube', x: 11.5, y: 71.5, mx: col[1], my: row(2, true), r: 2, k: 0.92, dur: 7.8 },
  { title: 'Use a plan you already have', desc: 'Where a provider allows it, sign in with the plan you already pay for, starting with Claude.', glyph: 'key', x: 88.5, y: 74, mx: col[0], my: row(3), r: -2, k: 0.92, dur: 6.2 },
  { title: 'Leave with your work', desc: 'No lock-in. What you make is yours to take.', glyph: 'out', x: 35.5, y: 91, mx: col[1], my: row(3, true), r: 3, k: 1, dur: 7.1 },
  { title: 'Confidential stays home', desc: 'Confidential work runs only on your own computer, through Bridge.', glyph: 'home', apps: true, x: 64.5, y: 90.4, mx: 50, my: row(4) + 0.6, r: -3, k: 0.98, dur: 8.6 },
]

const Chevron = ({ back = false }: { back?: boolean }) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={back ? { transform: 'scaleX(-1)' } : undefined}><path d="M5 2.8L9.2 7 5 11.2" /></svg>
)

export default function PrivacyDeck() {
  const [open, setOpen] = useState(0)
  const n = ITEMS.length
  return (
    <div className="pv-stage">
      <span className="pv-glow" aria-hidden="true" />
      <svg className="pv-orbit" viewBox="0 0 1000 480" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <ellipse cx="500" cy="240" rx="415" ry="196" stroke="#3D64AE" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="2 7" vectorEffect="non-scaling-stroke" />
        <ellipse cx="500" cy="240" rx="250" ry="118" stroke="#3D64AE" strokeOpacity="0.12" strokeWidth="1" strokeDasharray="2 7" vectorEffect="non-scaling-stroke" />
      </svg>
      {ITEMS.map((it, i) => {
        const home = { ['--x' as string]: `${it.x}%`, ['--y' as string]: `${it.y}%`, ['--mx' as string]: `${it.mx}%`, ['--my' as string]: `${it.my}rem`, ['--r' as string]: `${it.r}deg` }
        const on = open === i
        return (
          <div key={it.title} className="contents">
            <span className="pv-ghost" data-on={on ? '1' : '0'} style={home} aria-hidden="true" />
            <div className="pv-card glass" data-on={on ? '1' : '0'} style={{ ...home, ['--k' as string]: it.k, ['--dur' as string]: `${it.dur}s`, ['--dl' as string]: `${-i * 0.9}s` }}>
              <button type="button" className="pv-small" aria-pressed={on} tabIndex={on ? -1 : 0} onClick={() => setOpen(i)}>
                <svg viewBox="0 0 24 24" className={`w-[1.15rem] h-[1.15rem] flex-none ${it.apps ? 'text-copper' : 'text-accent'}`} {...stroke}>{GLYPH[it.glyph]}</svg>
                <span className="pv-small-title">{it.title}</span>
              </button>
              <div className="pv-big" aria-hidden={!on}>
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${it.apps ? 'bg-oak text-copper' : 'bg-sky-soft text-accent'}`}>
                    <svg viewBox="0 0 24 24" className="w-[1.35rem] h-[1.35rem]" {...stroke}>{GLYPH[it.glyph]}</svg>
                  </span>
                  <span className={`font-mono text-[0.6rem] font-semibold uppercase tracking-[0.14em] rounded-full px-2.5 py-1 ${it.apps ? 'bg-oak text-copper' : 'bg-ink/[0.05] text-ink-soft'}`}>{it.apps ? 'Apps plan' : 'Every plan'}</span>
                </div>
                <h3 className="font-display font-bold text-[1.4rem] leading-[1.12] mb-1.5">{it.title}</h3>
                <p className="text-[0.95rem] leading-[1.45] text-ink-soft">{it.desc}</p>
                <div className="mt-auto flex items-center justify-between">
                  <span className="font-mono text-[0.68rem] tracking-[0.08em] text-ink-soft">{i + 1} / {n}</span>
                  <span className="flex gap-1.5">
                    <button type="button" className="pv-step" tabIndex={on ? 0 : -1} aria-label="Previous card" onClick={() => setOpen((i + n - 1) % n)}><Chevron back /></button>
                    <button type="button" className="pv-step" tabIndex={on ? 0 : -1} aria-label="Next card" onClick={() => setOpen((i + 1) % n)}><Chevron /></button>
                  </span>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
