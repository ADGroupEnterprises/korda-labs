import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Founders — Korda Labs",
  description: "For founders. Your tools in one place, and a crew that plans the day and handles the logistics.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For founders"
      title={["Run the company.", "Your crew runs the day."]}
      lead="Centerboard connects Notion, Linear, Slack, Gmail and your calendar. Your crew plans the day around what matters."
      plan={{
        day: "Monday",
        rows: [
          { when: "9:00 am", what: "Investor update, draft" },
          { when: "11:00 am", what: "Standup", state: "done" },
          { when: "2:00 pm", what: "Deep work: pricing page", tag: "Held by Bob" },
          { when: "Thursday", what: "Board deck due", state: "flag", tag: "Three issues are waiting on you" },
        ],
      }}
      moments={[
        { time: "6:45 am", agent: "zoe", says: "Board deck is due Thursday. Three Linear issues are blocked on you. 2 to 4 is clear." },
        { time: "1:05 pm", you: "What changed in competitors' pricing this month?", agent: "research", says: "One page, in your files. Two of them raised their entry plan." },
        { time: "Friday", agent: "compass", says: "Hiring: two of five interviews done. The next two are on Tuesday." },
      ]}
      holds={["Notion", "Linear", "Slack", "Gmail", "Calendar", "Company goals"]}
      next={[
        { kind: "crew", title: "Crews that talk to each other.", line: "Your crew and an investor's crew find thirty minutes. You just show up.", theirs: "The investor's crew", ask: "Thirty minutes this week?", result: "Tuesday, 10:30. Invite sent to both." },
        { kind: "text", title: "Text your crew.", line: "Between meetings. No app to open.", you: "Move my 2 pm and tell Jamie", reply: "Moved to 4. Jamie has the note." },
        { kind: "phone", title: "A model in your pocket.", line: "Confidential notes handled on the phone itself." },
      ]}
      close="Back to building."
    />
  )
}
