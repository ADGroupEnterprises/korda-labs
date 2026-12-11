import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Centerboard — Simple, private, proven AI',
  description: 'One home for everything AI does for you. It knows your goals, plans and information, sends each job to the right AI, and keeps private work private. Never sold, never used for training. Centerboard by Korda Labs.',
  openGraph: {
    title: 'Centerboard by Korda Labs',
    description: 'Simple, private, proven AI. One home for everything AI does for you, with a small crew you reach from wherever you are.',
  },
}

export default function KeelLayout({ children }: { children: React.ReactNode }) {
  return children
}
