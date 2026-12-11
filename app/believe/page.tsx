import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import { Zoe } from '@/components/marks/Brand'

export const metadata: Metadata = {
  title: 'What we believe — Korda Labs',
  description: 'Korda Labs makes AI anyone can use: simple, private, proven, and built around the life you already live.',
}

const beliefs = [
  {
    n: '01',
    title: 'Built for everyone.',
    body: (
      <>
        It has to work for someone who will never read a prompt guide. If it takes an expert to get the value out,{' '}
        <span className="hl-warm">we are not done</span>.
      </>
    ),
  },
  {
    n: '02',
    title: 'Proven, not first.',
    body: (
      <>
        We do not chase the edge of what AI can do. That is not when most people come aboard. We build with what is proven and stable,{' '}
        <span className="hl-warm">once it makes sense for your life</span>.
      </>
    ),
  },
  {
    n: '03',
    title: 'Start with what people do.',
    body: (
      <>
        Everything we build starts from a real day: the work, the errands, the plans already in motion. The product
        fits around that, and has to <span className="hl">earn its place in it</span>.
      </>
    ),
  },
  {
    n: '04',
    title: 'Meet people where they live.',
    body: (
      <>
        You should not have to rebuild your life around a new tool. Our products connect to the calendar, the files
        and the apps you already use, and <span className="hl-warm">do their work there</span>.
      </>
    ),
  },
  {
    n: '05',
    title: 'Personal means one person.',
    body: (
      <>
        A product of ours takes orders from you and nobody else. Nothing runs until you switch it on. Every action
        is logged. <span className="hl">One tap stops it.</span>
      </>
    ),
  },
  {
    n: '06',
    title: 'Privacy is a freedom.',
    body: (
      <>
        What you are working toward is <span className="hl">nobody else&apos;s business</span>. Your data is never
        used for training and never sold. You decide what each connection can see, and sensitive things can stay on
        your own machine.
      </>
    ),
  },
  {
    n: '07',
    title: 'No lock-in.',
    body: (
      <>
        Use the AI you like. Switch when something better comes along. Finished work lands in your own storage. We
        would rather <span className="hl-warm">earn next month</span> than trap it.
      </>
    ),
  },
  {
    n: '08',
    title: 'Use it on purpose.',
    body: (
      <>
        AI is not a place to spend the day. Hand over the research, the drafts, the scheduling and the follow-ups.
        Review what comes back. <span className="hl-warm">Then close the laptop.</span>
      </>
    ),
  },
  {
    n: '09',
    title: 'The point is your life.',
    body: (
      <>
        Plenty of AI is built for your job. We build for everything around it. The measure is what changed off the
        screen: the trip booked, the goal you kept, <span className="hl">the run you didn&apos;t skip</span>.
      </>
    ),
  },
]

export default function BelievePage() {
  return (
    <main>
      <article className="px-6">
        {/* Title */}
        <header className="max-w-3xl mx-auto pt-24 sm:pt-36 pb-20 sm:pb-28 text-center">
          <h1 className="font-display font-bold text-ink text-[2.75rem] leading-[1.02] sm:text-7xl">
            What we
            <br />
            believe.
          </h1>
        </header>

        {/* Opening */}
        <div className="max-w-xl mx-auto space-y-16 sm:space-y-20 text-xl sm:text-2xl leading-relaxed text-ink">
          <p>
            AI gets more capable by the month. Getting real use out of it is still work: new tools, new habits,{' '}
            <span className="hl-warm">new words to learn</span>.
          </p>
          <p>
            Most people don&apos;t have that time. Their days are already full: a calendar, an inbox, people who need
            them.
          </p>
          <p>
            So a lot of what AI can do never reaches the people it could help. They could use it. Nobody built it to
            fit.
          </p>
          <p>
            Most software asks you to move in anyway. Give it your time. Your attention. Your data.{' '}
            <span className="line-through decoration-2 decoration-copper/70 text-ink-soft">Your engagement.</span>
          </p>
          <p className="font-display font-bold text-3xl sm:text-4xl leading-tight">
            Korda Labs builds the bridge. AI that comes to where you already live.
          </p>
        </div>

        {/* Beliefs */}
        <div className="max-w-xl mx-auto mt-24 sm:mt-32 space-y-20 sm:space-y-24">
          {beliefs.map((b) => (
            <section key={b.n}>
              <p className="font-mono text-sm font-semibold text-copper mb-4">{b.n}</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight text-ink mb-5">{b.title}</h2>
              <p className="text-xl sm:text-2xl leading-relaxed text-ink">{b.body}</p>
            </section>
          ))}
        </div>

        {/* Close */}
        <div className="max-w-3xl mx-auto text-center pt-32 sm:pt-44 pb-28">
          <div className="flex justify-center mb-10">
            <Zoe pose="salute-right" className="w-32 sm:w-40 h-auto" />
          </div>
          <p className="font-display font-bold text-ink text-4xl sm:text-6xl leading-[1.02] mb-10">
            AI that takes orders.
            <br />
            <span className="text-copper">So you can get on with it.</span>
          </p>
          <p className="text-lg text-ink-soft mb-8">Centerboard is the first product we built on these.</p>
          <a
            href="/products/centerboard"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-full bg-accent text-paper btn-pillow transition-all duration-300"
          >
            Meet Centerboard
          </a>
        </div>
      </article>
      <Footer />
    </main>
  )
}
