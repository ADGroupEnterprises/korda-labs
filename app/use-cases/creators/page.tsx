import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Creators — Korda Labs",
  description: "For content creators. Ideas, deadlines and partners in one place, with a crew that keeps the week on track.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For creators"
      title={["Make the thing.", "Your crew runs the rest."]}
      lead="Ideas, shoots, deadlines, partners. Centerboard holds the calendar and the backlog. Your crew keeps the week on track."
      features={[
        { label: "A content calendar that holds", body: "Ideas, drafts and publish dates in one place." },
        { label: "Research on tap", body: "Hand a topic to a specialist and get a brief back." },
        { label: "Deadlines and deliverables", body: "Bob tracks what each partner is owed, and when." },
        { label: "Time to make things", body: "Your crew protects focus blocks for the work itself." },
      ]}
      close="Less admin. More making."
    />
  )
}
