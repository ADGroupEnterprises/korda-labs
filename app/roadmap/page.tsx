import type { Metadata } from 'next'
import Footer from '@/components/Footer'
import Roadmap from '@/components/Roadmap'

export const metadata: Metadata = {
  title: 'Roadmap — Centerboard by Korda Labs',
  description: 'What we are building next for Centerboard: text messaging, a notebook, your watch, home-screen widgets, AI that runs on your phone, crew-to-crew, custom themes, voice and the home.',
}

export default function RoadmapPage() {
  return (
    <main>
      <Roadmap />
      <Footer />
    </main>
  )
}
