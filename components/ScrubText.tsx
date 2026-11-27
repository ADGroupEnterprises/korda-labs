'use client'
import { useRef } from 'react'
import { useScrub, clamp01 } from '@/lib/useScrub'

/* A statement that inks in word by word as it crosses the screen. */
export default function ScrubText({ text, accent = 0, className = '' }: { text: string; accent?: number; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = text.split(' ')
  useScrub(ref, (rect, vh, still) => {
    const p = still ? 1 : clamp01((vh * 0.88 - rect.top) / (vh * 0.5 + rect.height))
    ref.current!.style.setProperty('--p', String(p))
  })
  return (
    <p ref={ref} className={className} style={{ ['--p' as string]: 0 }}>
      {words.map((w, i) => (
        <span
          key={i}
          style={{ opacity: `clamp(0.14, calc((var(--p) * ${words.length + 3} - ${i}) * 0.5), 1)` }}
          className={i < accent ? 'text-accent' : undefined}
        >
          {w}{' '}
        </span>
      ))}
    </p>
  )
}
