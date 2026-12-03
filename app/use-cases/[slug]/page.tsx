import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import UseCasePage from '@/components/usecase/UseCasePage'
import { USE_CASES } from '@/lib/usecases'

// One page per entry in lib/usecases.ts. Static export: every slug is built ahead of time.
export const dynamicParams = false
export function generateStaticParams() {
  return USE_CASES.map((u) => ({ slug: u.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const u = USE_CASES.find((x) => x.slug === slug)
  if (!u) return {}
  return { title: `Centerboard for ${u.pill.toLowerCase()} — Korda Labs`, description: u.description }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const u = USE_CASES.find((x) => x.slug === slug)
  if (!u) notFound()
  return <UseCasePage u={u} />
}
