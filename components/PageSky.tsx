'use client'
import dynamic from 'next/dynamic'

const TideCanvas = dynamic(() => import('@/components/TideCanvas'), { ssr: false })

/* The blue-and-white sky behind the top of every page. It sits under the page content and fades
   out into the paper, so each page opens on the same water. */
export default function PageSky() {
  return (
    <div className="page-sky pointer-events-none absolute inset-x-0 top-0 -z-10 h-[52rem] sm:h-[60rem] [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" aria-hidden="true">
      <TideCanvas className="absolute inset-0 w-full h-full" />
    </div>
  )
}
