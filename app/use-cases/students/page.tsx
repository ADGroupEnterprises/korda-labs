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
      close="Pass the class. Keep the life."
    />
  )
}
