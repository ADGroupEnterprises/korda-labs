'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { ITEMS, LaptopScreen, PhoneScreen, type Item } from '@/components/usecase/Devices'

/* Who and what Centerboard is for, shown the way it is used: every card is the product on a device
   (half on a laptop, half on a phone, turn about), in one row that drifts sideways,
   stops under the pointer and can be dragged. These pages are not in the Explore menu, so every
   Centerboard page carries this block; the page you are on is marked. Screens are renderings of
   intent built from the same examples as the pages they link to, not screenshots. */

function Card({ it, on, hidden, n }: { it: Item; on: boolean; hidden?: boolean; n: number }) {
  return (
    <Link href={it.href} aria-current={on ? 'page' : undefined} aria-hidden={hidden || undefined} tabIndex={hidden ? -1 : undefined} draggable={false} className="dev-card group">
      {it.device === 'laptop' ? <LaptopScreen it={it} offset={n} /> : <PhoneScreen it={it} offset={n} />}
      <span className={`block text-center mt-5 ${it.device === 'laptop' ? '' : 'max-w-[15rem] mx-auto'}`}>
        <span className="font-display font-bold text-ink text-2xl leading-tight group-hover:text-copper transition-colors">{it.label}</span>
        {on && <span className="ml-2 align-middle rounded-full bg-copper text-paper text-[0.68rem] font-semibold px-2.5 py-1">You are here</span>}
      </span>
    </Link>
  )
}

export default function UseCaseLinks() {
  const path = (usePathname() || '').replace(/\/$/, '')
  const row = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = row.current, tr = track.current
    if (!el || !tr) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let x = 0, last = 0, raf = 0, hover = false, active = false, moved = false, seen = false, focus = false
    let startX = 0, startOff = 0
    const half = () => tr.scrollWidth / 2
    const put = () => {
      const h = half()
      if (h > 0) x = ((x % h) + h) % h
      tr.style.transform = `translate3d(${-x}px,0,0)`
    }
    const frame = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 0
      last = t
      if (seen && !hover && !active && !focus) { x += dt * 0.045; put() }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting }, { rootMargin: '200px' })
    io.observe(el)

    const enter = (e: PointerEvent) => { if (e.pointerType === 'mouse') hover = true }
    const leave = () => { hover = false }
    const down = (e: PointerEvent) => { if (e.pointerType === 'mouse' && e.button !== 0) return; active = true; moved = false; startX = e.clientX; startOff = x }
    const move = (e: PointerEvent) => {
      if (!active) return
      const dx = e.clientX - startX
      if (!moved && Math.abs(dx) < 6) return
      moved = true
      el.classList.add('dragging')
      x = startOff - dx
      put()
    }
    const up = () => { if (!active) return; active = false; setTimeout(() => el.classList.remove('dragging'), 0) }
    const click = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }
    // Keyboard: stop the drift and bring the focused card into view.
    const fin = (e: FocusEvent) => {
      focus = true
      const a = e.target as HTMLElement
      const r = a.getBoundingClientRect(), b = el.getBoundingClientRect()
      x += r.left - b.left - (b.width - r.width) / 2
      put()
      el.scrollLeft = 0
    }
    const fout = () => { focus = false }
    el.addEventListener('pointerenter', enter); el.addEventListener('pointerleave', leave)
    el.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up)
    el.addEventListener('click', click, true)
    el.addEventListener('focusin', fin); el.addEventListener('focusout', fout)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      el.removeEventListener('pointerenter', enter); el.removeEventListener('pointerleave', leave)
      el.removeEventListener('pointerdown', down)
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up)
      el.removeEventListener('click', click, true)
      el.removeEventListener('focusin', fin); el.removeEventListener('focusout', fout)
    }
  }, [])

  return (
    <section className="pt-20 pb-28 sm:pt-28 overflow-x-clip">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="font-display font-bold text-ink text-5xl sm:text-7xl">Centerboard for</h2>
      </div>

      <div ref={row} className="dev-row mt-8 sm:mt-12">
        <div ref={track} className="dev-track">
          {ITEMS.map((it, n) => <Card key={it.href} it={it} n={n} on={path === it.href} />)}
          {ITEMS.map((it, n) => <Card key={`b-${it.href}`} it={it} n={n} on={false} hidden />)}
        </div>
      </div>
    </section>
  )
}
