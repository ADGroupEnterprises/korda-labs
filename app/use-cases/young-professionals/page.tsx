import type { Metadata } from 'next'
import YoungPros from '@/components/usecase/YoungPros'

export const metadata: Metadata = {
  title: "Centerboard for Young Professionals — Korda Labs",
  description: "For young professionals. Health, friends, money and everything around the job on one plan, and a crew that moves the pieces when the day does.",
}

export default function Page() {
  return <YoungPros />
}
