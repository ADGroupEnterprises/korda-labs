import type { Metadata } from 'next'
import UseCasePage from '@/components/UseCasePage'

export const metadata: Metadata = {
  title: "Centerboard for Freelancers — Korda Labs",
  description: "For freelancers. Clients, deadlines and calendar in one place, with a crew that handles the admin.",
}

export default function Page() {
  return (
    <UseCasePage
      eyebrow="For freelancers"
      title={["Clients, deadlines, calendar.", "One place."]}
      lead="A chief of staff for a company of one. Centerboard holds your clients and deadlines. Your crew handles the admin."
      plan={{
        day: "Tuesday",
        rows: [
          { when: "Today", what: "Acme homepage, v2", state: "flag", tag: "About three hours of work left" },
          { when: "Wednesday", what: "Invoice: Northwind" },
          { when: "Thursday", what: "Intro call, 2 pm" },
          { when: "Friday", what: "Portfolio refresh", tag: "Compass kept an hour for it" },
        ],
      }}
      moments={[
        { time: "7:30 am", agent: "zoe", says: "Acme v2 is due today, about three hours left. The Northwind invoice goes out tomorrow." },
        { time: "10:50 am", you: "New project from Lumen: brand guide, due the 30th.", agent: "bob", says: "Four deliverables, spread over two weeks." },
        { time: "Friday", agent: "compass", says: "The portfolio has not moved in three weeks. One hour Monday morning?" },
      ]}
      holds={["Clients", "Deadlines", "Invoice dates", "Calendar", "Your own goals"]}
      next={[
        { kind: "crew", title: "Crews that talk to each other.", line: "Your crew and a client's crew agree the kickoff, without the email chain.", theirs: "The client's crew", ask: "When can we kick off?", result: "Kickoff Monday, 11 am." },
        { kind: "text", title: "Text your crew.", line: "From anywhere. No app to open.", you: "What's due this week?", reply: "Acme v2 today. Northwind invoice tomorrow." },
        { kind: "notebook", title: "A notebook that listens.", line: "Notes from the call become the task list.", written: "send revised quote", becomes: "Send revised quote · Wed" },
      ]}
      close="A crew for a company of one."
    />
  )
}
