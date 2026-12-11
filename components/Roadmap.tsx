'use client'

/* The roadmap, told with the real things Centerboard will reach: a text thread, a writing tablet,
   a watch, your home screen, the phone itself, someone else's crew, earbuds, the house. A heading
   on the left holds its place and changes as each tool scrolls past on the right, and each tool
   plays a small scene when it arrives. Under every heading are lines from the use-case pages, so
   each item points at the jobs it would change. Illustrations of intent, not screenshots. Stages
   follow the site's labels: Soon is text only; On the roadmap; Later. No dates. */

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import { USE_CASES } from '@/lib/usecases'
import { When, Glyph, Face, type Stage } from '@/components/usecase/kit'
import { ProductMark, ZoeBadge, Zoe } from '@/components/marks/Brand'
import { APP_SIGNUP_URL } from '@/lib/links'

const SmsPhone = dynamic(() => import('@/components/showcase/Phones').then((m) => m.SmsPhone), { ssr: false })

const Check = () => <svg width="8" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>

// ─── The tools ────────────────────────────────────────────────────────────────

function TextTool() {
  return <div className="rm-pop" style={{ ['--d' as string]: '0s' }}><div className="scale-[1.15] origin-center"><SmsPhone /></div></div>
}

/* The notebook: a paper-white writing tablet, drawn to feel like the object. You write with the
   pen; Centerboard reads the page and files what it finds. */
export function NotebookTool() {
  const lines: [string, string][] = [['call the venue', 'Today'], ['order the boards', 'Thursday'], ['read ch. 7 by Fri', 'Due Friday']]
  return (
    <div className="tab-scene">
      <div className="tab-body rm-pop" style={{ ['--d' as string]: '0s' }}>
        <span className="tab-btn" aria-hidden="true" />
        <div className="tab-screen">
          {/* Tool strip, as on a writing tablet */}
          <div className="absolute left-0 top-0 bottom-0 w-9 border-r border-black/10 flex flex-col items-center gap-3 pt-4 text-[#2b2b2b]" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20l1-5L16 4l4 4L9 19l-5 1z" /></svg>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity=".45"><path d="M7 21h10M5 14l7-9 7 6-6 8H8z" /></svg>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity=".45"><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 10h16M10 4v16" /></svg>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity=".45"><path d="M9 14l-4-4 4-4M5 10h9a5 5 0 010 10h-2" /></svg>
          </div>
          <div className="absolute left-9 right-0 top-0 h-9 flex items-center justify-between px-4 text-[0.62rem] text-[#2b2b2b]/70 border-b border-black/10">
            <span>Planner · Saturday</span><span>Page 3 of 12</span>
          </div>
          <div className="absolute left-9 right-0 top-9 bottom-0 tab-ruled px-5 pt-[0.35rem]">
            <p className="tab-hand tab-line rm-write" style={{ ['--d' as string]: '0.5s' }}>Saturday</p>
            {lines.map(([l, chip], i) => (
              <p key={l} className="tab-line relative flex items-center gap-2.5">
                <svg className="rm-draw flex-shrink-0" style={{ ['--d' as string]: `${1.3 + i * 1.25}s` }} width="17" height="17" viewBox="0 0 20 20" fill="none"><path pathLength={1} d="M3.500 4.200c4.200-.600 8.700-.500 13 .100.400 4 .300 8.200-.200 12.300-4.300.500-8.500.400-12.700-.200-.500-4-.500-8.200-.100-12.200z" stroke="#232323" strokeWidth="1.6" strokeLinecap="round" /></svg>
                <span className="tab-hand rm-write" style={{ ['--d' as string]: `${1.55 + i * 1.25}s` }}>{l}</span>
                <span className="tab-read" style={{ ['--d' as string]: `${5.6 + i * 0.28}s` }} />
                <span className="ml-auto tab-chip rm-pop" style={{ ['--d' as string]: `${5.9 + i * 0.28}s` }}><ProductMark size={11} />{chip}</span>
              </p>
            ))}
          </div>
          <div className="tab-sheet rm-rise" style={{ ['--d' as string]: '7s' }}>
            <ProductMark size={16} />
            <span className="flex-1"><span className="block text-[0.78rem] font-semibold text-[#1c1c1c] leading-tight">Centerboard read this page</span><span className="block text-[0.64rem] text-[#1c1c1c]/60">3 tasks filed under Saturday</span></span>
            <span className="w-5 h-5 rounded-full bg-[#1c1c1c] text-[#f3f0e8] flex items-center justify-center"><Check /></span>
          </div>
          <span className="tab-grain" aria-hidden="true" />
        </div>
      </div>
      {/* The pen */}
      <div className="tab-pen" aria-hidden="true"><span className="tab-pen-tip" /><span className="tab-pen-band" /></div>
    </div>
  )
}

function useCount(on: boolean, to: number, ms: number, delay: number) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!on) { setV(0); return }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf = 0; const t0 = performance.now() + delay
    const tick = (t: number) => { const p = Math.min(1, Math.max(0, (t - t0) / ms)); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [on, to, ms, delay])
  return v
}

function WatchTool({ on }: { on: boolean }) {
  const km = useCount(on, 5, 1800, 300)
  const c = 2 * Math.PI * 42
  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative rm-pop" style={{ ['--d' as string]: '0s' }}>
        <span className="absolute left-1/2 -translate-x-1/2 -top-16 w-[7.4rem] h-20 rounded-t-[1.6rem] bg-gradient-to-b from-[#C9773F] to-[#8A4E28]" aria-hidden="true" />
        <span className="absolute left-1/2 -translate-x-1/2 -bottom-16 w-[7.4rem] h-20 rounded-b-[1.6rem] bg-gradient-to-t from-[#C9773F] to-[#8A4E28]" aria-hidden="true" />
        <span className="absolute -right-2 top-12 w-2.5 h-7 rounded-r-md bg-[#2a2a30]" aria-hidden="true" />
        <div className="relative w-[11.5rem] h-[13.5rem] rounded-[3rem] bg-[#0d0d0f] p-2.5 shadow-[inset_0_0_0_2px_#3a3a40,0_40px_60px_-30px_rgba(20,16,12,0.7)]">
          <div className="w-full h-full rounded-[2.4rem] bg-black flex flex-col items-center justify-center text-white">
            <span className="relative inline-flex items-center justify-center w-[7rem] h-[7rem]">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90"><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="9" /><circle className="rm-ring" cx="50" cy="50" r="42" fill="none" stroke="#7FB6FF" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} style={{ ['--c' as string]: c }} /></svg>
              <span className="absolute text-center"><span className="block font-display font-bold text-[1.7rem] leading-none tabular-nums">{km.toFixed(1)}</span><span className="block text-[0.6rem] text-white/60 mt-0.5">km</span></span>
            </span>
            <span className="text-[0.66rem] font-semibold text-[#7FB6FF] mt-1.5 rm-pop" style={{ ['--d' as string]: '2s' }}>Run done</span>
          </div>
        </div>
      </div>
      <div className="mt-10 w-[17rem] rounded-2xl bg-white border border-ink/[0.07] shadow-[0_24px_40px_-26px_rgba(15,41,66,0.6)] px-4 py-3 flex items-center gap-3 rm-pop" style={{ ['--d' as string]: '2.2s' }}>
        <span className="relative w-5 h-5 rounded-full border border-ink/25 flex-shrink-0"><span className="absolute inset-0 rounded-full bg-accent text-white flex items-center justify-center rm-pop" style={{ ['--d' as string]: '2.9s' }}><Check /></span></span>
        <span className="text-[0.88rem] text-ink flex-1">Easy run · 5k</span>
        <span className="text-[0.62rem] font-semibold text-accent">Ticked itself</span>
      </div>
    </div>
  )
}

function Handset({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="dev-phone rm-pop" style={{ ['--d' as string]: '0s', width: '15.5rem' }}>
      <div className={`relative overflow-hidden rounded-[2.15rem] h-[29rem] ${dark ? 'bg-[#0A1626]' : ''}`}>
        <span className="absolute left-1/2 -translate-x-1/2 top-2 w-[4.6rem] h-[1.3rem] rounded-full bg-black z-10" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}

function WidgetsTool() {
  return (
    <Handset>
      <div className="absolute inset-0 bg-gradient-to-b from-[#A7D7FF] via-[#DCEEFF] to-[#FBEBDC]" />
      <div className="relative pt-12 px-4 grid grid-cols-2 gap-2.5">
        <div className="col-span-2 rounded-[1.4rem] bg-white/90 shadow-sm p-3.5 rm-pop" style={{ ['--d' as string]: '0.5s' }}>
          <p className="text-[0.56rem] font-semibold uppercase tracking-[0.12em] text-accent mb-1.5">Today</p>
          {['Long run · 9–11', 'Call the venue · 2 pm', 'Dinner with Priya · 7:30'].map((t) => <p key={t} className="flex items-center gap-2 py-[3px] text-[0.72rem] text-ink"><span className="w-1 h-3.5 rounded-full bg-accent" />{t}</p>)}
        </div>
        <div className="rounded-[1.4rem] bg-[#0F2942] text-white p-3.5 aspect-square flex flex-col justify-between rm-pop" style={{ ['--d' as string]: '0.8s' }}>
          <p className="text-[0.56rem] font-semibold uppercase tracking-[0.12em] text-[#A7D7FF]">Goal</p>
          <p><span className="block font-display font-bold text-[1.6rem] leading-none">62%</span><span className="block text-[0.6rem] text-white/70 mt-1">Half marathon</span></p>
        </div>
        <div className="rounded-[1.4rem] bg-white/90 p-3.5 aspect-square flex flex-col justify-between rm-pop" style={{ ['--d' as string]: '1.1s' }}>
          <p className="text-[0.56rem] font-semibold uppercase tracking-[0.12em] text-accent">Crew</p>
          <p><span className="flex -space-x-1.5 mb-1.5"><Face agent="zoe" size={22} /><Face agent="compass" size={22} /><Face agent="bob" size={22} /></span><span className="block text-[0.6rem] text-ink-soft">3 jobs running</span></p>
        </div>
        {Array.from({ length: 8 }).map((_, i) => <span key={i} className="hidden" />)}
      </div>
      <div className="absolute bottom-4 inset-x-5 grid grid-cols-4 gap-3 rm-pop" style={{ ['--d' as string]: '1.4s' }} aria-hidden="true">
        {['#3D64AE', '#E0A96D', '#3FA672', '#0F2942'].map((c, i) => <span key={c} className="aspect-square rounded-[0.9rem] flex items-center justify-center" style={{ background: i === 0 ? '#fff' : c }}>{i === 0 && <ProductMark size={22} />}</span>)}
      </div>
    </Handset>
  )
}

function OnDeviceTool() {
  return (
    <Handset dark>
      <div className="relative h-full flex flex-col text-white px-4 pt-11 pb-5">
        <p className="flex items-center justify-center gap-1.5 text-[0.6rem] font-semibold text-[#A7D7FF] rm-pop" style={{ ['--d' as string]: '0.4s' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.500a1.500 1.500 0 00-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500l8 2.500z" /></svg>
          Airplane mode · nothing leaves this phone
        </p>
        <div className="flex-1 flex items-center justify-center">
          <span className="relative w-24 h-24 flex items-center justify-center">
            <span className="absolute inset-0 rounded-[1.6rem] border border-[#7FB6FF]/50 rm-pulse" />
            <span className="absolute inset-0 rounded-[1.6rem] border border-[#7FB6FF]/50 rm-pulse" style={{ animationDelay: '0.9s' }} />
            <span className="relative w-16 h-16 rounded-[1.1rem] border-2 border-[#7FB6FF] flex items-center justify-center bg-[#10203A]"><span className="w-7 h-7 rounded-md bg-[#7FB6FF]" /></span>
          </span>
        </div>
        <p className="ml-auto w-fit max-w-[88%] rounded-[14px_14px_4px_14px] bg-[#3D64AE] px-3 py-2 text-[0.72rem] leading-snug rm-pop" style={{ ['--d' as string]: '0.9s' }}>Go through my private notes and list what is due.</p>
        <p className="mt-2 w-fit max-w-[88%] rounded-[4px_14px_14px_14px] bg-white/10 border border-white/10 px-3 py-2 text-[0.72rem] leading-snug rm-pop" style={{ ['--d' as string]: '2.1s' }}>Three things. I read them here, on the phone.</p>
      </div>
    </Handset>
  )
}

function CrewsTool() {
  const Cal = ({ who, d }: { who: string; d: string }) => (
    <div className="rounded-2xl bg-white border border-ink/[0.07] shadow-[0_24px_40px_-26px_rgba(15,41,66,0.6)] p-3 w-[9.5rem] rm-pop" style={{ ['--d' as string]: d }}>
      <p className="flex items-center gap-2 mb-2"><span className="w-8 h-8 rounded-xl bg-[#F3F7FC] flex items-center justify-center"><ZoeBadge size={20} /></span><span className="text-[0.7rem] font-semibold text-ink">{who}</span></p>
      <div className="grid grid-cols-7 gap-[3px]">{Array.from({ length: 14 }).map((_, i) => <span key={i} className={`relative aspect-square rounded-[4px] overflow-hidden ${i % 3 === 0 ? 'bg-ink/20' : 'bg-ink/[0.07]'}`}><span className={i === 10 ? 'absolute inset-0 bg-accent rm-pop' : 'absolute inset-0 bg-accent/50 rm-scan'} style={{ ['--d' as string]: i === 10 ? '2.5s' : `${0.9 + i * 0.1}s` }} /></span>)}</div>
    </div>
  )
  return (
    <div className="flex flex-col items-center gap-7">
      <div className="flex items-center gap-2">
        <Cal who="Your crew" d="0.2s" />
        <span className="relative w-20 h-6" aria-hidden="true"><span className="absolute inset-x-0 top-1/2 h-px bg-accent/40" />{[0, 1, 2].map((i) => <span key={i} className="absolute top-1/2 -mt-1 w-2 h-2 rounded-full bg-accent rm-travel" style={{ animationDelay: `${i * 0.5}s` }} />)}</span>
        <Cal who="Sam’s crew" d="0.5s" />
      </div>
      <p className="rounded-full bg-white border border-ink/[0.07] shadow-[0_24px_40px_-26px_rgba(15,41,66,0.6)] px-5 py-3 font-display text-ink text-[1.15rem] rm-pop" style={{ ['--d' as string]: '2.6s' }}>“Thursday, 7 pm works for both.”</p>
    </div>
  )
}

const THEMES = [
  { name: 'Harbor', a: '#3D64AE', b: '#DCEEFF', c: '#0F2942', bg: '#FBF9F4' },
  { name: 'Dusk', a: '#7A5AA6', b: '#EEE6F7', c: '#2A2140', bg: '#FAF7FD' },
  { name: 'Moss', a: '#4C7A5A', b: '#E6F1E6', c: '#1E3326', bg: '#F8FBF6' },
  { name: 'Ember', a: '#B5623C', b: '#FBEBDC', c: '#3D2817', bg: '#FFFAF4' },
]
function ThemesTool() {
  return (
    <div className="relative w-[26rem] max-w-full h-[19rem] rm-pop" style={{ ['--d' as string]: '0s' }}>
      {THEMES.map((t, i) => (
        <div key={t.name} className="rm-theme absolute inset-0 rounded-[1.4rem] overflow-hidden shadow-[0_40px_60px_-34px_rgba(20,16,12,0.6)] border border-black/5 flex" style={{ background: t.bg, animationDelay: `${i * 2.2}s` }}>
          <div className="w-12 flex flex-col items-center gap-2 py-3" style={{ background: t.b }}>
            <span className="w-7 h-7 rounded-lg" style={{ background: t.c }} />
            {[0, 1, 2, 3].map((k) => <span key={k} className="w-5 h-5 rounded-md" style={{ background: t.a, opacity: k === 0 ? 1 : 0.25 }} />)}
          </div>
          <div className="flex-1 p-4">
            <p className="font-display font-bold text-[1.4rem] leading-none mb-3" style={{ color: t.c }}>{t.name}</p>
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl p-3" style={{ background: t.b }}><span className="block h-2 rounded-full w-3/4 mb-2" style={{ background: t.a }} /><span className="block h-2 rounded-full w-1/2" style={{ background: t.c, opacity: 0.25 }} /></div>
              <div className="rounded-xl p-3" style={{ background: t.c }}><span className="block font-display font-bold text-white text-[1.3rem] leading-none">62%</span><span className="block h-1.5 rounded-full mt-2 bg-white/25"><span className="block h-full w-3/5 rounded-full" style={{ background: t.b }} /></span></div>
              <div className="col-span-2 rounded-xl p-3 bg-white border border-black/5 space-y-2">{[80, 60, 70].map((w) => <span key={w} className="flex items-center gap-2"><span className="w-3 h-3 rounded-full border-2" style={{ borderColor: t.a }} /><span className="h-1.5 rounded-full" style={{ width: `${w}%`, background: t.c, opacity: 0.18 }} /></span>)}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

function VoiceTool() {
  return (
    <div className="flex flex-col items-center gap-6 text-ink">
      <div className="flex items-start gap-9 rm-pop" style={{ ['--d' as string]: '0s' }} aria-hidden="true">
        {[1, -1].map((dir) => (
          <span key={dir} className="relative block w-[4.6rem] h-[8.5rem]" style={{ transform: `scaleX(${dir}) rotate(-8deg)` }}>
            <span className="absolute left-[1.9rem] top-[2.4rem] w-[1.25rem] h-[6rem] rounded-full bg-gradient-to-r from-white to-[#E3E6EC] shadow-[0_18px_24px_-14px_rgba(15,41,66,0.6)]" />
            <span className="absolute left-0 top-0 w-[4.3rem] h-[4.3rem] rounded-[50%_50%_46%_54%] bg-gradient-to-br from-white to-[#DDE1E8] shadow-[0_20px_30px_-16px_rgba(15,41,66,0.6)]" />
            <span className="absolute left-[0.5rem] top-[1.5rem] w-[1.1rem] h-[1.4rem] rounded-full bg-[#2a2f3a]" />
            <span className="absolute left-[2.15rem] bottom-0 w-[0.75rem] h-[0.3rem] rounded-full bg-[#B9BEC8]" />
          </span>
        ))}
      </div>
      <div className="flex items-center gap-1.5 h-12" aria-hidden="true">{Array.from({ length: 19 }).map((_, i) => <span key={i} className="w-1.5 rounded-full bg-accent rm-wave" style={{ height: `${30 + ((i * 37) % 70)}%`, animationDelay: `${(i % 6) * 0.12}s` }} />)}</div>
      <p className="rounded-[1.4rem] bg-white border border-ink/[0.07] shadow-[0_24px_40px_-26px_rgba(15,41,66,0.6)] px-5 py-3 font-display text-ink text-[1.15rem] max-w-[20rem] text-center rm-pop" style={{ ['--d' as string]: '1.2s' }}>“What’s left today?” “Gym at 7:15, then Spanish.”</p>
    </div>
  )
}

function HomeTool() {
  const things: [string, string, string][] = [['speaker', 'Kitchen', '“What is next?”'], ['bulb', 'Bedroom', 'Lights dim at 10:15'], ['thermostat', 'Hall', 'It says what needs doing']]
  return (
    <div className="grid grid-cols-3 gap-3 w-[27rem] max-w-full">
      {things.map(([g, room, line], i) => (
        <div key={g} className="rounded-[1.6rem] bg-white border border-ink/[0.07] shadow-[0_24px_40px_-26px_rgba(15,41,66,0.6)] p-4 text-center rm-pop" style={{ ['--d' as string]: `${0.2 + i * 0.5}s` }}>
          <span className="relative inline-flex items-center justify-center w-20 h-20">
            <span className="absolute inset-2 rounded-full bg-[#FBEBDC] rm-glow" style={{ animationDelay: `${0.8 + i * 0.5}s` }} />
            <Glyph name={g} size={54} className="relative text-ink [stroke-width:1.2]" />
          </span>
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-accent mt-2">{room}</p>
          <p className="font-display text-ink text-[0.95rem] leading-tight mt-1">{line}</p>
        </div>
      ))}
    </div>
  )
}

// ─── The scenes ───────────────────────────────────────────────────────────────

type Scene = { id: string; k: Stage; title: string; body: string; glyphs: string[]; tint: string; Tool: (p: { on: boolean }) => React.ReactNode }
const SCENES: Scene[] = [
  { id: 'text', k: 'soon', title: 'Text your crew.', body: 'Send a text, get the work back. No app to open.', glyphs: ['text'], tint: 'from-[#DCEEFF] to-[#F3F7FC]', Tool: TextTool },
  { id: 'notebook', k: 'next', title: 'A notebook you can write in.', body: 'A paper-feel tablet for your desk. Write it by hand. Centerboard reads the page and files it in the right place.', glyphs: ['notebook'], tint: 'from-[#FBEBDC] to-[#F4E7DA]', Tool: NotebookTool },
  { id: 'watch', k: 'next', title: 'On your wrist.', body: 'What you did counts without you logging it.', glyphs: ['watch'], tint: 'from-[#F4E7DA] to-[#DCEEFF]', Tool: WatchTool },
  { id: 'widgets', k: 'next', title: 'Your day, on your home screen.', body: 'Today, your goals and your crew as widgets. Yours to arrange.', glyphs: ['widget', 'phone'], tint: 'from-[#E7F0FA] to-[#FBEBDC]', Tool: WidgetsTool },
  { id: 'on-device', k: 'next', title: 'AI in your pocket.', body: 'Run the AI on the phone itself, so private work never leaves it.', glyphs: ['lock', 'phone'], tint: 'from-[#27405A] to-[#0F2942]', Tool: OnDeviceTool },
  { id: 'crews', k: 'next', title: 'Your Zoe, meet their Zoe.', body: 'Crews that settle things between people, with permission. Two calendars, one dinner, no thread.', glyphs: ['crews'], tint: 'from-[#DCEEFF] to-[#E7F0FA]', Tool: CrewsTool },
  { id: 'themes', k: 'next', title: 'Make it yours.', body: 'Pick the colours, the type and the mood. Centerboard should look like you.', glyphs: [], tint: 'from-[#F3F7FC] to-[#F4E7DA]', Tool: ThemesTool },
  { id: 'voice', k: 'later', title: 'In your ear.', body: 'Ask out loud on the walk home. Hear the answer.', glyphs: ['earbuds', 'mic'], tint: 'from-[#FBEBDC] to-[#DCEEFF]', Tool: VoiceTool },
  { id: 'home', k: 'later', title: 'Around the house.', body: 'The speaker, the lights and the thermostat join the plan.', glyphs: ['speaker', 'bulb', 'thermostat', 'robot'], tint: 'from-[#F4E7DA] to-[#FBEBDC]', Tool: HomeTool },
]

function usesFor(glyphs: string[]) {
  const out: { label: string; href: string; line: string }[] = []
  USE_CASES.forEach((u) => { const n = u.next.find((x) => glyphs.includes(x.glyph)); if (n) out.push({ label: u.pill, href: `/use-cases/${u.slug}`, line: n.line }) })
  return out.slice(0, 3)
}
const USES = SCENES.map((s) => usesFor(s.glyphs))

function Copy({ s, i, big = false }: { s: Scene; i: number; big?: boolean }) {
  return (
    <div className="rm-copy">
      <p className="flex items-center gap-3 mb-5">
        <span className="font-display text-copper text-xl">{String(i + 1).padStart(2, '0')}<span className="text-ink-soft"> / {String(SCENES.length).padStart(2, '0')}</span></span>
        <When k={s.k} />
      </p>
      <h2 className={`font-display font-bold text-ink ${big ? 'text-5xl xl:text-7xl' : 'text-4xl sm:text-5xl'} mb-5`}>{s.title}</h2>
      <p className="text-lg text-ink-soft leading-relaxed max-w-md">{s.body}</p>
      {USES[i].length > 0 && (
        <ul className="mt-8 max-w-md">
          {USES[i].map((u) => (
            <li key={u.href} className="border-t border-ink/10 py-3">
              <Link href={u.href} className="group block">
                <span className="text-xs font-semibold text-accent group-hover:text-copper transition-colors">{u.label} →</span>
                <span className="block font-display text-ink text-[1.15rem] leading-snug mt-0.5">{u.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Roadmap() {
  const [active, setActive] = useState(0)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const els = Array.from(wrap.current?.querySelectorAll<HTMLElement>('.rm-scene') ?? [])
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        e.target.classList.toggle('in', e.isIntersecting)
        if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
      })
    }, { rootMargin: '-42% 0px -42% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <section id="top" className="relative px-6 pt-16 sm:pt-24 pb-10 sm:pb-16 text-center overflow-hidden">
        <h1 style={{ animationDelay: '0.1s' }} className="rise font-display font-bold text-ink text-[3.4rem] sm:text-[6rem] lg:text-[8rem] leading-[0.95]">
          What&rsquo;s <em className="italic font-normal text-copper">next.</em>
        </h1>
        <p style={{ animationDelay: '0.25s' }} className="rise text-lg sm:text-xl text-ink-soft max-w-xl mx-auto mt-7 leading-relaxed">
          Centerboard starts in the app. Then it goes where you already are: your texts, your notebook, your wrist, your home. No dates yet.
        </p>
        <div style={{ animationDelay: '0.4s' }} className="rise mt-10 flex justify-center gap-4 sm:gap-6 text-ink" aria-hidden="true">
          {['text', 'notebook', 'watch', 'widget', 'crews', 'earbuds', 'speaker'].map((g, i) => <span key={g} className="rm-float w-12 h-12 sm:w-14 sm:h-14 rounded-2xl glass flex items-center justify-center" style={{ animationDelay: `${i * 0.25}s` }}><Glyph name={g} size={24} /></span>)}
        </div>
      </section>

      <section ref={wrap} className="relative px-6">
        <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* Held on the left: the heading for whichever tool is on screen */}
          <div className="hidden lg:block">
            <div className="sticky top-0 h-screen flex items-center">
              <div className="flex gap-7 w-full">
                <div className="flex flex-col items-center gap-2.5 pt-2" aria-hidden="true">
                  {SCENES.map((s, i) => <span key={s.id} className={`w-2 rounded-full transition-all duration-500 ${i === active ? 'h-9 bg-copper' : 'h-2 bg-ink/20'}`} />)}
                </div>
                <div key={active} className="rm-swap flex-1 min-w-0"><Copy s={SCENES[active]} i={active} big /></div>
              </div>
            </div>
          </div>

          {/* Scrolling past on the right: the tools */}
          <div>
            {SCENES.map((s, i) => (
              <div key={s.id} id={s.id} data-i={i} className="rm-scene scroll-mt-24 py-10 lg:py-0 lg:min-h-screen flex flex-col justify-center">
                <div className="lg:hidden mb-8"><Copy s={s} i={i} /></div>
                <div className={`theme-light rm-stage relative rounded-[2.5rem] bg-gradient-to-br ${s.tint} min-h-[30rem] lg:h-[40rem] lg:max-h-[78vh] flex items-center justify-center overflow-hidden p-6`}>
                  <span className="rm-blob rm-blob-a" aria-hidden="true" /><span className="rm-blob rm-blob-b" aria-hidden="true" />
                  <div className={`rm-tool relative ${['notebook', 'crews', 'themes', 'home'].includes(s.id) ? 'rm-wide' : ''}`}><s.Tool on={active === i} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 pt-24 pb-28 text-center">
        <div className="flex justify-center mb-8"><Zoe pose="point-left" className="w-36 h-auto" /></div>
        <h2 className="font-display font-bold text-ink text-5xl sm:text-7xl max-w-3xl mx-auto">All of it builds on <em className="italic font-normal text-copper">what works today.</em></h2>
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={APP_SIGNUP_URL} className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full bg-accent text-paper btn-pillow">Get Centerboard</a>
          <Link href="/products/centerboard" className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full btn-glass text-ink">See it today</Link>
        </div>
      </section>
    </>
  )
}
