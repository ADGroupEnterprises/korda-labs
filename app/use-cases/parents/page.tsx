import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Parents — Korda Labs",
  description: "For parents running a home. The family calendar, school dates and your own goals in one place, with a crew that catches the clashes.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For parents"
      title={["The whole house,", "in one place."]}
      lead="Centerboard holds the family's plans. Your crew catches the clashes before the morning does."
      plan={{
        day: "Tuesday",
        rows: [
          { when: "7:40 am", what: "School drop-off", state: "done" },
          { when: "3:30 pm", what: "Dentist, Maya" },
          { when: "3:45 pm", what: "Soccer pickup, Leo", state: "flag", tag: "Overlaps the dentist. Who takes Leo?" },
          { when: "Thursday", what: "Permission slip due", state: "note", tag: "Bob set a reminder for Wednesday night" },
        ],
      }}
      moments={[
        { time: "7:00 am", agent: "zoe", says: "Morning. Two pickups overlap at 3:45, and the zoo permission slip is due Thursday." },
        { time: "12:15 pm", you: "Leo's party is on the 14th. Remind me about a gift.", agent: "bob", says: "On the calendar. Gift reminder set for the 10th." },
        { time: "9:10 pm", you: "I want to run twice a week again.", agent: "compass", says: "Two slots that miss every pickup: Tuesday 6:15 am and Saturday 8." },
      ]}
      holds={["Family calendar", "School dates", "Meal plan", "Bills", "Your own goals"]}
      next={[
        { kind: "crew", title: "Crews that talk to each other.", line: "Your crew asks the other parents' crews who can take Leo on Thursday.", theirs: "Sam's family", ask: "Who can take Leo on Thursday?", result: "Sam’s dad has Thursday pickup." },
        { kind: "text", title: "Text your crew.", line: "From the car line. No app to open.", you: "Add milk and the zoo form", reply: "Both on the list. Form is due Thursday." },
        { kind: "home", title: "A home that knows the plan.", line: "Early pickup tomorrow, so the house is ready for it." },
      ]}
      close="A crew for the home front."
    />
  )
}
