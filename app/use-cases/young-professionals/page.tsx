import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Young Professionals — Korda Labs",
  description: "For young professionals. Work, health, friends and the side project in one place, with a crew that plans the week around all of it.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For young professionals"
      title={["Do it all.", "Without holding it all."]}
      lead="Work, health, friends, the side project. Centerboard holds them in one place. Your crew plans the week around all of it."
      features={[
        { label: "Work and life on one plan", body: "Calendar, tasks and goals together, so one doesn't eat the others." },
        { label: "Goals that keep moving", body: "Compass breaks a goal into steps and notices when it goes quiet." },
        { label: "A plan each morning", body: "Bob hands you a prioritized day and reshapes it when things move." },
        { label: "The small stuff, handled", body: "Research, reminders and follow-ups go to the crew." },
      ]}
      close="More done. Less carried."
    />
  )
}
