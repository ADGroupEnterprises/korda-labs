import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Centerboard — Simple, private AI',
  description: 'One place for your goals, plans and information, and a small crew of agents that works from it. Never sold, never used for training, and off until you turn it on. Centerboard by Korda Labs.',
  openGraph: {
    title: 'Centerboard by Korda Labs',
    description: 'Simple, private AI. One backbone for your goals, plans and information, with a small crew you reach from wherever you are.',
  },
}

export default function KeelLayout({ children }: { children: React.ReactNode }) {
  return children
}
