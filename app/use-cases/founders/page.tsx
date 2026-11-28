import type { Metadata } from 'next'
import Founders from '@/components/usecase/Founders'

export const metadata: Metadata = {
  title: "Centerboard for Founders — Korda Labs",
  description: "For founders. The tools you already live in, drawn into one picture, and a crew that works the day and logs everything it did.",
}

export default function Page() {
  return <Founders />
}
