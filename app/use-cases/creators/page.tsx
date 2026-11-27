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
      next={[
        { kind: "crew", title: "Crews that talk to each other.", line: "Your crew and the sponsor's crew agree the draft date, so nobody chases anybody.", theirs: "The sponsor's crew", ask: "When do you need the draft?", result: "Draft Thursday. Feedback by Monday." },
        { kind: "text", title: "Text your crew.", line: "An idea at a red light goes straight to the backlog.", you: "Idea: desk tour, under $300", reply: "In the backlog, tagged budget." },
        { kind: "notebook", title: "A notebook that listens.", line: "Storyboard on paper. The shot list writes itself.", written: "b-roll: cable mess", becomes: "Shot 4 · cable b-roll" },
      ]}
      close="Less admin. More making."
    />
  )
}
