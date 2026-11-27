import Link from 'next/link'
import Footer from '@/components/Footer'
import UseCaseLinks from '@/components/UseCaseLinks'
import { APP_SIGNUP_URL } from '@/lib/links'

/* One layout for the "who it is for" pages. Centerboard holds; the crew does. Keep every line short. */
export type UseCase = {
  eyebrow: string
  title: [string, string]
  lead: string
  features: { label: string; body: string }[]
  close: string
}

export default function UseCasePage({ eyebrow, title, lead, features, close }: UseCase) {
  return (
    <div className="min-h-screen">
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="relative max-w-4xl mx-auto">
          <p className="text-accent eyebrow mb-4">{eyebrow}</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight mb-6 max-w-3xl">
            {title[0]}
            <br />
            <span className="text-accent">{title[1]}</span>
          </h1>
          <p className="text-ink text-xl leading-relaxed max-w-2xl mb-10">{lead}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={APP_SIGNUP_URL} className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full bg-accent text-paper btn-pillow hover:bg-navy transition-all duration-300">
              Get Centerboard
            </Link>
            <Link href="/products/centerboard" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full btn-glass text-ink hover:border-accent/40 transition-all duration-300">
              How it works
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-20">
            {features.map((f) => (
              <div key={f.label} className="p-6 rounded-2xl glass">
                <div className="w-1 h-5 rounded-full bg-accent mb-4" />
                <h3 className="text-ink font-medium mb-2">{f.label}</h3>
                <p className="text-ink text-sm leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-display font-bold tracking-tight mb-4">{close}</h2>
            <p className="text-ink mb-8">Free on web.</p>
            <Link href={APP_SIGNUP_URL} className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full bg-accent text-paper btn-pillow hover:bg-navy transition-all duration-300">
              Get Centerboard
            </Link>
          </div>
        </div>
      </section>

      <UseCaseLinks />
      <Footer />
    </div>
  )
}
