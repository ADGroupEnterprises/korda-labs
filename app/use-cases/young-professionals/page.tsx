import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Young Professionals — Korda Labs",
  description: "For young professionals. Work, health and the side project in one place, with a crew that plans the week around all of it.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For young professionals"
      title={["Do it all.", "Without holding it all."]}
      lead="Work, health, friends, the side project. Centerboard holds them. Your crew plans the week around all of it."
      plan={{
        day: "Wednesday",
        rows: [
          { when: "9:00 am", what: "Deep work: Q4 deck", tag: "Held by Bob. Deck is due Friday" },
          { when: "12:30 pm", what: "Lunch, Priya" },
          { when: "6:00 pm", what: "Gym" },
          { when: "Friday", what: "Lease renewal: decide", state: "flag", tag: "Three days left" },
        ],
      }}
      moments={[
        { time: "7:15 am", agent: "zoe", says: "The deck is due Friday, so 9 to 11 is held for it. Your lease decision is due the same day." },
        { time: "3:40 pm", you: "Find three one-bedrooms under $1,900 near the Blue Line.", agent: "research", says: "Brief is in your files. Two of the three have laundry." },
        { time: "Sunday", agent: "compass", says: "Spanish went quiet for nine days. Fifteen minutes tomorrow at 8?" },
      ]}
      holds={["Work calendar", "Tasks", "Health", "Money dates", "The side project"]}
      next={[
        { kind: "crew", title: "Crews that talk to each other.", line: "Dinner with four friends. The crews settle on a night so the group chat does not have to.", theirs: "Your friends' crews", ask: "Which night works for dinner?", result: "Thursday, 7 pm works for all five." },
        { kind: "widget", title: "Your day on your home screen.", line: "The plan, without opening anything.", rows: ["Deep work · 9 to 11", "Lunch, Priya · 12:30", "Gym · 6:00"] },
        { kind: "phone", title: "A model in your pocket.", line: "Private things handled on the phone itself." },
      ]}
      close="More done. Less carried."
    />
  )
}
