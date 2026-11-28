import type { Metadata } from 'next'
import Parents from '@/components/usecase/Parents'

export const metadata: Metadata = {
  title: "Centerboard for Parents — Korda Labs",
  description: "For parents running a home. The whole family's week in one place, and a crew that catches what is about to collide.",
}

export default function Page() {
  return <Parents />
}
