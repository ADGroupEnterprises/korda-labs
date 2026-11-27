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
