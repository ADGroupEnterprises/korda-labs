import type { Metadata } from 'next'
import Freelancers from '@/components/usecase/Freelancers'

export const metadata: Metadata = {
  title: "Centerboard for Freelancers — Korda Labs",
  description: "For freelancers. Every client and deadline in one place, and a crew that turns a new job into dated work and a reminder to get paid.",
}

export default function Page() {
  return <Freelancers />
}
