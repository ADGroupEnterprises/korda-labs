import { APP_SIGNUP_URL } from '@/lib/links'
import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import UseCaseLinks from '@/components/UseCaseLinks'
import AgentFan from '@/components/AgentFan'

export const metadata: Metadata = {
  title: 'Autonomous Agents — Centerboard by Korda Labs',
  description: "Agents that research, write and get things done. Nothing runs without your say, and every step is logged.",
}

// The agents Zoe brings in: shown first and full width, above what any agent can do.
const more = {
  tag: 'More agents',
  title: 'Zoe brings in the agents a job needs',
  body: 'Researcher. Writer. Analyst. Builder. Zoe creates them as needed, runs them, and hands you one answer.',
  detail: 'They work with Compass and Bob, so they know your goals and schedule.',
}

const capabilities = [
  {
    tag: 'File operations',
    title: 'Read, write & manage files',
    body: "Agents read, draft and organize in Google Drive, OneDrive, iCloud and your own disk, and save to the places you approve.",
    detail: "Nothing is overwritten unless you allow it.",
  },
  {
    tag: 'Web research & automation',
    title: 'Search, browse & automate the web',
    body: "Agents search, read pages, fill forms and gather data. Research that took 30 minutes comes back done.",
    detail: 'Runs inside the limits you set. Nothing is downloaded without your approval.',
  },
  {
    tag: 'Integrations',
    title: 'Connect to anything',
    body: "Calendar, Notion, Todoist, Gmail, Apple Health, Strava, Spotify, Kindle and more.",
    detail: "Each connection is off until you turn it on.",
  },
  {
    tag: 'Desktop access',
    title: 'Access your desktop as needed',
    body: "Bridge lets agents reach files and run tasks on your computer. Good for work you want kept on your own machine.",
    detail: "Off until you turn it on. Every action is logged.",
  },
]

const workflowExamples = [
  {
    name: 'Personal goal planning',
    steps: [
      'You set a goal: "Run a marathon in 6 months"',
      'Compass breaks it into weekly milestones',
      'Bob schedules training runs around your calendar',
      'Your crew watches progress through Apple Health',
      'Weekly check-ins notify you of adjustments needed',
      'You run. Your crew keeps the plan on track',
    ],
  },
  {
    name: 'Sunday reset',
    steps: [
      'Every Sunday, your crew reviews your week',
      'Analyzes completed tasks, goal progress, and time spent',
      'Identifies what got done vs. what shifted',
      'Prepares next week\'s priorities based on your goals',
      'Summary delivered to your phone',
      'You review and adjust. Your crew handles the scheduling',
    ],
  },
  {
    name: 'Moving apartments',
    steps: [
      'You say: "We move on the 28th"',
      'Bob breaks it into a checklist',
      'Fits the boxes, the truck and the address changes around your week',
      'Bob tracks the dates and sends reminders',
      'A researcher compares three movers',
      'You pack. Your crew manages the logistics',
    ],
  },
]

export default function AutonomousAgentsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="relative max-w-4xl mx-auto">
          <p className="text-copper eyebrow mb-4">Autonomous agents</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold tracking-tight mb-6 max-w-3xl">
            Agents that
            <br />
            <span className="text-ink">get it done.</span>
          </h1>
          <p className="text-ink text-xl leading-relaxed max-w-2xl mb-10">
            Hand something off and get it back finished. Zoe brings in the agents a job needs and runs them. The result lands in your storage. Nothing runs without your say, and every step is logged.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={APP_SIGNUP_URL} className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full bg-accent text-paper btn-pillow hover:bg-navy transition-all duration-300">
              Get Centerboard
            </Link>
            <Link href="/security" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full btn-glass text-ink hover:border-accent/40 transition-all duration-300">
              How we keep it safe
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-medium tracking-widest uppercase text-ink mb-10">What agents can do</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-24">
            <div className="sm:col-span-2 p-6 rounded-2xl glass flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
              <div className="flex-1">
                <p className="text-copper eyebrow mb-3">{more.tag}</p>
                <h3 className="text-ink font-medium mb-2">{more.title}</h3>
                <p className="text-ink text-sm leading-relaxed mb-3">{more.body}</p>
                <p className="text-ink text-xs leading-relaxed border-t border-ink/[0.08] pt-3">{more.detail}</p>
              </div>
              <AgentFan className="h-16 sm:h-20 w-auto flex-shrink-0 self-center" />
            </div>
            {capabilities.map((cap, i) => (
              <div key={i} className="p-6 rounded-2xl glass">
                <p className="text-copper eyebrow mb-3">{cap.tag}</p>
                <h3 className="text-ink font-medium mb-2">{cap.title}</h3>
                <p className="text-ink text-sm leading-relaxed mb-3">{cap.body}</p>
                <p className="text-ink text-xs leading-relaxed border-t border-ink/[0.08] pt-3">{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow examples */}
      <section className="py-8 px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-ink mb-4">End-to-end examples</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">
              The job,
              <br />
              <span className="text-ink">start to finish.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-20">
            {workflowExamples.map((ex, i) => (
              <div key={i} className="p-6 rounded-2xl glass">
                <h3 className="text-ink font-medium mb-4">{ex.name}</h3>
                <ol className="space-y-2">
                  {ex.steps.map((step, j) => (
                    <li key={j} className="flex gap-2.5">
                      <span className="text-ink text-xs flex-shrink-0 mt-0.5 font-mono">{j + 1}</span>
                      <span className="text-ink text-xs leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          {/* Safety note */}
          <div className="p-6 rounded-2xl glass mb-12">
            <p className="eyebrow text-copper mb-3">Built-in safety model</p>
            <p className="text-ink text-sm leading-relaxed">
              Everything is off until you turn it on. You choose what each agent can reach and where work is saved.
              Every action is logged. One tap stops a running agent.
            </p>
          </div>

          <div className="text-center">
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
