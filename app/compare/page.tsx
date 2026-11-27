import { APP_SIGNUP_URL } from '@/lib/links'
import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Compare Centerboard — Korda Labs',
  description: 'See how Centerboard compares to Akiflow, Motion, and other productivity tools.',
}

const comparisons = [
  {
    opponent: 'Akiflow',
    href: '/compare/centerboard-vs-akiflow',
    description: "Akiflow gathers your tasks. On Centerboard, a crew plans, schedules and does them.",
    angle: 'Same problem. Completely different approach.',
  },
  {
    opponent: 'Motion',
    href: '/compare/centerboard-vs-motion',
    description: "Motion schedules your work calendar. Centerboard holds your goals, health and life in the same place.",
    angle: 'AI scheduling that goes beyond your calendar.',
  },
  {
    opponent: 'Sunsama',
    href: '/compare/centerboard-vs-sunsama',
    description: "Sunsama guides daily planning. Centerboard adds a crew of agents and your personal goals.",
    angle: 'Daily planning that connects to your whole life.',
  },
]

const useCases = [
  { label: 'For founders', href: '/use-cases/founders', description: "Run the company. Your crew runs the day." },
  { label: 'For freelancers', href: '/use-cases/freelancers', description: 'Clients, deadlines, calendar. One app.' },
  { label: 'For parents', href: '/use-cases/parents', description: 'The whole house, in one place.' },
  { label: 'For students', href: '/use-cases/students', description: 'Classes, deadlines, a life. One plan.' },
  { label: 'For young professionals', href: '/use-cases/young-professionals', description: 'Do it all. Without holding it all.' },
  { label: 'For creators', href: '/use-cases/creators', description: 'Make the thing. Your crew runs the rest.' },
  { label: 'Daily planning', href: '/use-cases/daily-planning', description: "A briefing in the morning. A review at day's end." },
]

export default function ComparePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 px-6 text-center overflow-hidden">
        <div className="relative max-w-2xl mx-auto">
          <p className="text-accent eyebrow mb-4">Compare</p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold tracking-tight mb-6">
            Centerboard, side by side.
          </h1>
          <p className="text-ink text-lg leading-relaxed">
            Feature by feature. No spin.
          </p>
        </div>
      </section>

      {/* Comparisons */}
      <section className="py-8 px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-medium tracking-widest uppercase text-ink mb-8">Head-to-head</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-20">
            {comparisons.map((c, i) => (
              <Link key={i} href={c.href} className="group block p-8 rounded-2xl glass hover:border-accent/40 transition-all duration-300">
                <p className="text-xs font-medium tracking-widest uppercase text-ink mb-3">Centerboard vs.</p>
                <h2 className="text-2xl font-display font-bold text-ink mb-2 group-hover:text-accent transition-colors">{c.opponent}</h2>
                <p className="text-accent text-sm font-medium mb-3">{c.angle}</p>
                <p className="text-ink text-sm leading-relaxed mb-5">{c.description}</p>
                <span className="text-sm text-accent group-hover:text-accent transition-colors flex items-center gap-1.5">
                  See comparison
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7h9M8 4l3.5 3L8 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </Link>
            ))}
          </div>

          {/* Use cases */}
          <p className="text-xs font-medium tracking-widest uppercase text-ink mb-8">By use case</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-20">
            {useCases.map((u, i) => (
              <Link key={i} href={u.href} className="group block p-6 rounded-2xl glass hover:border-accent/40 transition-all duration-300">
                <h3 className="text-ink font-medium mb-2 group-hover:text-accent transition-colors">{u.label}</h3>
                <p className="text-ink text-sm leading-relaxed mb-4">{u.description}</p>
                <span className="text-xs text-accent flex items-center gap-1">
                  Read more →
                </span>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center pt-4">
            <p className="text-ink text-sm mb-6">Free on web.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={APP_SIGNUP_URL}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full bg-accent text-paper btn-pillow hover:bg-navy transition-all duration-300"
              >
                Get Centerboard
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full btn-glass text-ink hover:border-accent/40 transition-all duration-300"
              >
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
