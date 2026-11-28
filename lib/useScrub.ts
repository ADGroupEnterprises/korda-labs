'use client'
import { useEffect, type RefObject } from 'react'

/* Scroll-scrubbed motion without a library. While `ref` is on screen, `onFrame` gets its
   bounding rect and the viewport height once per animation frame in which the page scrolled.
   Under reduced motion it is called once with `still = true` so the caller can show the end state. */
export function useScrub(ref: RefObject<HTMLElement>, onFrame: (rect: DOMRect, vh: number, still: boolean) => void) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still) { onFrame(el.getBoundingClientRect(), window.innerHeight, true); return }
    let raf = 0
    let live = false
    const run = () => { raf = 0; onFrame(el.getBoundingClientRect(), window.innerHeight, false) }
    const tick = () => { if (live && !raf) raf = requestAnimationFrame(run) }
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; tick() }, { rootMargin: '25% 0px' })
    io.observe(el)
    window.addEventListener('scroll', tick, { passive: true })
    window.addEventListener('resize', tick)
    run()
    return () => { io.disconnect(); window.removeEventListener('scroll', tick); window.removeEventListener('resize', tick); if (raf) cancelAnimationFrame(raf) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

export const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
export const smooth = (n: number) => { const t = clamp01(n); return t * t * (3 - 2 * t) }

/** A scrubbed value that glides. `read` turns the element's position into a target number;
    `apply` is called once per frame with a value that eases toward it and stops when it arrives.
    A mouse wheel and a keyboard move the page in jumps, so a picture tied straight to the scroll
    position jumps with them. This turns each jump into one continuous move. */
export function useGlide(ref: RefObject<HTMLElement>, read: (rect: DOMRect, vh: number) => number, apply: (value: number, still: boolean) => void, tau = 130) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(1, true); return }
    const goalNow = () => read(el.getBoundingClientRect(), window.innerHeight)
    let raf = 0, live = false, last = 0, cur = goalNow()
    apply(cur, false)
    const frame = (now: number) => {
      raf = 0
      const goal = goalNow()
      const dt = last ? Math.min(64, now - last) : 16
      last = now
      const gap = goal - cur
      cur = Math.abs(gap) < 0.0004 ? goal : cur + gap * (1 - Math.exp(-dt / tau))
      apply(cur, false)
      if (cur !== goal && live) raf = requestAnimationFrame(frame)
      else last = 0
    }
    const tick = () => { if (live && !raf) raf = requestAnimationFrame(frame) }
    const io = new IntersectionObserver(([e]) => { live = e.isIntersecting; tick() }, { rootMargin: '25% 0px' })
    io.observe(el)
    window.addEventListener('scroll', tick, { passive: true })
    window.addEventListener('resize', tick)
    return () => { io.disconnect(); window.removeEventListener('scroll', tick); window.removeEventListener('resize', tick); if (raf) cancelAnimationFrame(raf) }
  }, [])
}
