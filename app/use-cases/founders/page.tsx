import { APP_SIGNUP_URL } from '@/lib/links'
import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Centerboard for Founders — Korda Labs',
  description: "For founders. Your tools in one place, and a crew that plans the day and handles the logistics.",
}

const painPoints = [
  { title: 'Context-switching tax', body: "Notion, Slack, Linear, Gmail, calendar. Switching between them eats hours." },
  { title: 'No separation between work and life', body: "Company goals and personal goals affect each other. No tool connects them." },
  { title: 'Manual planning overhead', body: '20–30 minutes every morning deciding what to work on. 150+ hours a year.' },
]

const features = [
  { label: 'Goal alignment', body: "Company milestones and personal goals in one place. Compass tracks both." },
  { label: 'Automatic daily planning', body: "Bob pulls from your calendar, tools and goals, and hands you a prioritized day." },
  { label: 'Health as an input', body: "Connect your health data. Your crew plans deep work for when you are at your best." },
  { label: 'One context for everything', body: "Notion, Linear, Slack, Gmail, calendar. Centerboard holds the full picture." },
]

export default function FoundersPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="relative max-w-4xl mx-auto">
          <p className="text-accent eyebrow mb-4">For founders</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight mb-6 max-w-3xl">
            Run the company. Your crew runs the day.
          </h1>
          <p className="text-ink text-xl leading-relaxed max-w-2xl mb-10">
            Centerboard connects Notion, Linear, Slack, Gmail and your calendar. Your crew plans the day and handles the logistics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href={APP_SIGNUP_URL}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full bg-accent text-paper btn-pillow hover:bg-navy transition-all duration-300"
            >
              Get Centerboard
            </Link>
            <Link
              href="/products/centerboard"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full btn-glass text-ink hover:border-accent/40 transition-all duration-300"
            >
              See how Centerboard works
            </Link>
          </div>
        </div>
      </section>

      {/* Pain points */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-medium tracking-widest uppercase text-ink mb-10">Sound familiar?</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {painPoints.map((p, i) => (
              <div key={i} className="p-6 rounded-2xl glass">
                <div className="w-1 h-5 rounded-full bg-accent mb-4" />
                <h3 className="text-ink font-medium mb-2">{p.title}</h3>
                <p className="text-ink text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-6 pb-32">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              What you get
              <br />
              <span className="text-ink">for founders specifically.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-20">
            {features.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl glass">
                <p className="text-accent eyebrow mb-3">{f.label}</p>
                <p className="text-ink text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight mb-4">
              Back to
              <br />
              <span className="text-ink">building.</span>
            </h2>
            <p className="text-ink mb-8">Free on web.</p>
            <Link
              href={APP_SIGNUP_URL}
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full bg-accent text-paper btn-pillow hover:bg-navy transition-all duration-300"
            >
              Get Centerboard
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
