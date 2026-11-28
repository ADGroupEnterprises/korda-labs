import type { Metadata } from 'next'
import Creators from '@/components/usecase/Creators'

export const metadata: Metadata = {
  title: "Centerboard for Creators — Korda Labs",
  description: "For content creators. The whole pipeline from idea to publish in one place, and a crew that keeps every piece moving.",
}

export default function Page() {
  return <Creators />
}
