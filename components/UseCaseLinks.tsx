'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

/* One quiet row that says who Centerboard is for. These pages are not in the Explore menu, so every
   Centerboard page carries this row. The page you are on is filled in. */
const links = [
  ['Founders', '/use-cases/founders'],
  ['Freelancers', '/use-cases/freelancers'],
  ['Parents', '/use-cases/parents'],
  ['Students', '/use-cases/students'],
  ['Young professionals', '/use-cases/young-professionals'],
  ['Creators', '/use-cases/creators'],
  ['Daily planning', '/use-cases/daily-planning'],
] as const

export default function UseCaseLinks() {
  const path = (usePathname() || '').replace(/\/$/, '')
  return (
    <section className="px-6 pt-16 pb-28 sm:pt-24">
      <div className="max-w-5xl mx-auto text-center border-t border-ink/[0.07] pt-14 sm:pt-16">
        <p className="font-display font-bold text-ink text-xl sm:text-2xl mb-5">Centerboard for</p>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
          {links.map(([label, href]) => {
            const on = path === href
            return (
              <Link key={href} href={href} aria-current={on ? 'page' : undefined} className={`rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-sm sm:text-base font-semibold transition-all duration-300 ${on ? 'bg-accent text-paper btn-pillow' : 'glass text-ink hover:text-accent hover:-translate-y-0.5'}`}>
                {label}
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
