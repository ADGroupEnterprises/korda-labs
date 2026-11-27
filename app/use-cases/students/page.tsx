import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Students — Korda Labs",
  description: "For students. Classes, deadlines and the rest of life on one plan, with a crew that keeps the week balanced.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For students"
      title={["Classes, deadlines, a life.", "One plan."]}
      lead="Centerboard holds your due dates, your study plan and everything else. Your crew keeps the week balanced."
      features={[
        { label: "Every deadline in one place", body: "Add your courses and due dates. Your crew shows what's next and what's at risk." },
        { label: "A study plan that fits", body: "Bob spreads the work across the week, around classes and shifts." },
        { label: "Goals beyond grades", body: "Compass keeps fitness, friends and projects on the plan." },
        { label: "A briefing each morning", body: "What's due, what's today, and what can wait." },
      ]}
      close="Pass the class. Keep the life."
    />
  )
}
