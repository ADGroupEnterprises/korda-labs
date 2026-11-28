import type { Metadata } from 'next'
import Students from '@/components/usecase/Students'

export const metadata: Metadata = {
  title: "Centerboard for Students — Korda Labs",
  description: "For students. Due dates, shifts and a study plan in one place, and a crew that spreads the load before the week tips over.",
}

export default function Page() {
  return <Students />
}
