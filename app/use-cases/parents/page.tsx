import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Parents — Korda Labs",
  description: "For parents running a home. School runs, appointments, meals and bills in one place, with a crew that keeps them moving.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For parents"
      title={["The whole house,", "in one place."]}
      lead="School runs, appointments, meals, bills. Centerboard holds the family's plans. Your crew keeps them moving."
      features={[
        { label: "One family calendar", body: "Connect everyone's calendars. Your crew spots the clashes before the morning does." },
        { label: "The list in your head, written down", body: "Say it once. Bob turns it into tasks with dates." },
        { label: "Reminders that arrive on time", body: "Forms, appointments, birthdays. Flagged before they are due." },
        { label: "Something for you", body: "Compass keeps your own goals on the plan, not only everyone else's." },
      ]}
      close="A crew for the home front."
    />
  )
}
