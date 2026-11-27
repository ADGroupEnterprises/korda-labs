import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Students — Korda Labs",
  description: "For students. Due dates, shifts and a study plan in one place, with a crew that keeps the week balanced.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For students"
      title={["Classes, deadlines, a life.", "One plan."]}
      lead="Centerboard holds your due dates, shifts and study plan. Your crew keeps the week from tipping over."
      plan={{
        day: "This week",
        rows: [
          { when: "Monday", what: "Bio lab report, draft", state: "done" },
          { when: "Wednesday", what: "Econ problem set due" },
          { when: "Thursday", what: "Shift, 4 to 9" },
          { when: "Friday", what: "Chem midterm", state: "flag", tag: "Shift on Thursday, so review starts today" },
        ],
      }}
      moments={[
        { time: "7:30 am", agent: "zoe", says: "Econ is due Wednesday. You work Thursday night, so chem review starts today: 4 to 5:30." },
        { time: "2:10 pm", you: "The history paper moved to the 21st.", agent: "bob", says: "Moved. Your draft block is now the 17th." },
        { time: "Sunday", agent: "compass", says: "The gym went quiet for two weeks. Tuesday after lab?" },
      ]}
      holds={["Due dates", "Class schedule", "Work shifts", "Study plan", "Goals beyond grades"]}
      next={[
        { kind: "crew", title: "Crews that talk to each other.", line: "Four lab partners, four calendars. The crews find the one hour that works.", theirs: "Your lab group", ask: "When are all four of you free?", result: "Wednesday, 5 to 6, library." },
        { kind: "text", title: "Text your crew.", line: "Between classes. No app to open.", you: "What's due tomorrow?", reply: "Econ set, 9 am. You are two problems in." },
        { kind: "notebook", title: "A notebook that listens.", line: "Write it in lecture. It lands in the plan.", written: "read ch. 7 by Fri", becomes: "Read chapter 7 · Fri" },
      ]}
      close="Pass the class. Keep the life."
    />
  )
}
