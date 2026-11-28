/* The agents Zoe brings in, as a small ornament: her badge with unnamed marks fanning out on both
   sides, fainter the further out they sit, so it reads as "and more". Used wherever the site says
   the crew can grow. Decorative: the words beside it carry the meaning. */

// One side: x, y, radius, strength. The other side is the mirror.
const SIDE: [number, number, number, number][] = [
  [34, -12, 4.4, 1],
  [33, 14, 3.8, 1],
  [50, 2, 3.2, 0.85],
  [66, -8, 2.6, 0.6],
  [64, 12, 2.2, 0.45],
]
const MARKS = SIDE.flatMap(([x, y, r, k]) => [[-x, y, r, k], [x, y, r, k]])

export default function AgentFan({ className = 'h-12 w-auto' }: { className?: string }) {
  return (
    <svg viewBox="-74 -24 148 48" className={className} fill="none" aria-hidden="true">
      {MARKS.map(([x, y, , k], i) => (
        <line key={i} x1="0" y1="0" x2={x} y2={y} stroke="#3D64AE" strokeOpacity={0.34 * k} strokeWidth="0.8" />
      ))}
      {MARKS.map(([x, y, r, k], i) => (
        <g key={i} opacity={k}>
          <circle cx={x} cy={y} r={r} fill="#fff" stroke="#3D64AE" strokeOpacity="0.25" strokeWidth="0.7" />
          <circle cx={x} cy={y} r={r * 0.42} fill="#3D64AE" />
        </g>
      ))}
      <circle r="19" fill="#fff" stroke="#0F2942" strokeOpacity="0.07" />
      <image href="/brand/zoe-helm-color.svg" x="-13" y="-13" width="26" height="26" />
    </svg>
  )
}
