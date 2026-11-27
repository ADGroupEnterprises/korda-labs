import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Creators — Korda Labs",
  description: "For content creators. The content calendar, ideas and partner deadlines in one place, with a crew that keeps the week on track.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For creators"
      title={["Make the thing.", "Your crew runs the rest."]}
      lead="Centerboard holds the calendar and the backlog. Your crew keeps the week on track."
      plan={{
        day: "This week",
        rows: [
          { when: "Monday", what: "Script: desk setups", state: "done" },
          { when: "Tuesday", what: "Shoot, 10 to 1" },
          { when: "Thursday", what: "Edit and captions", state: "flag", tag: "Sponsor wants a draft the same day" },
          { when: "Friday", what: "Publish, 9 am" },
        ],
      }}
      moments={[
        { time: "8:00 am", agent: "zoe", says: "Shoot is tomorrow at 10. The sponsor wants a draft by Thursday." },
        { time: "11:20 am", you: "What are people asking about standing desks this month?", agent: "research", says: "Brief ready: six questions, four sources." },
        { time: "5:00 pm", agent: "bob", says: "Thursday 1 to 5 is held for the edit. Nothing else lands in it." },
      ]}
      holds={["Content calendar", "Ideas", "Drafts", "Partner deadlines", "Your own goals"]}
      close="Less admin. More making."
    />
  )
}
