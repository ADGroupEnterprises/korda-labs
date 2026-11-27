'use client'
import { APP_SIGNUP_URL } from '@/lib/links'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { ProductLockup } from '@/components/marks/Brand'

const HeroShowcase = dynamic(() => import('@/components/HeroShowcase'), { ssr: false })
const TideCanvas = dynamic(() => import('@/components/TideCanvas'), { ssr: false })

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6">
      <div className="absolute inset-x-0 top-0 h-[62rem] [mask-image:linear-gradient(to_bottom,black_35%,transparent)]" aria-hidden="true">
        <TideCanvas className="absolute inset-0 w-full h-full" />
      </div>
      <div className="absolute inset-0 bg-chart [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" aria-hidden="true" />
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-14 pb-24 lg:pt-20 lg:pb-44">
        {/* Copy */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div style={{ animationDelay: '0.1s' }} className="rise mb-7">
            <p className="eyebrow text-ink-soft mb-3">Introducing</p>
            <ProductLockup className="h-10 w-auto mx-auto" />
          </div>

          <h1 style={{ animationDelay: '0.2s' }} className="rise text-[2.75rem] sm:text-6xl xl:text-7xl font-display font-bold leading-[1.02] mb-6 text-ink">
            Simple,{' '}
            <span className="text-accent">private AI.</span>
          </h1>

          <p style={{ animationDelay: '0.35s' }} className="rise text-lg sm:text-xl text-ink-soft max-w-2xl mb-9 leading-relaxed">
            One place for your goals, plans and information, and a small crew that works from it.{' '}
            <span className="sm:block text-ink">Never sold. Never used for training. Confidential work stays on your own machine with Apps.</span>
          </p>

          <div style={{ animationDelay: '0.5s' }} className="rise flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <Link
              href={APP_SIGNUP_URL}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full bg-accent text-paper btn-pillow transition-all duration-300"
            >
              Get Centerboard
            </Link>
            <Link
              href="#how-it-is-built"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full btn-glass text-ink hover:border-accent/40 hover:text-accent transition-all duration-300"
            >
              How it works
            </Link>
          </div>

          <p style={{ animationDelay: '0.75s' }} className="rise eyebrow text-ink-soft mt-6">
            Free on web <span className="text-accent">·</span> Off until you turn it on <span className="text-accent">·</span> Every action logged
          </p>
        </div>

        {/* Showcase: chat + canvas window, and Centerboard over text */}
        <div style={{ animationDelay: '0.5s' }} className="rise mt-14 lg:mt-20 min-h-[30rem]">
          <HeroShowcase />
        </div>
      </div>
    </section>
  )
}
