'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { KordaLockup, KordaMark, ProductMark } from '@/components/marks/Brand'
import ThemeSwitch from '@/components/ThemeSwitch'
import { APP_SIGNIN_URL } from '@/lib/links'

// One menu, two sides: the studio on the left, the product on the right.
const korda = [
  { label: 'What we believe', href: '/believe' },
  { label: 'Roadmap', href: '/roadmap' },
  { label: 'Products', href: '/products' },
]
// Centerboard fills two columns under one left-aligned header. The audience pages and the
// use-case pages are reached from the Centerboard pages themselves (see UseCaseLinks).
const keel = [
  [
    { label: 'Overview', href: '/products/centerboard' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Security', href: '/security' },
  ],
  [
    { label: 'Autonomous agents', href: '/use-cases/autonomous-agents' },
    { label: 'Bridge', href: '/use-cases/desktop-bridge' },
    { label: 'Proactive AI', href: '/use-cases/proactive-ai' },
  ],
]

// The company's links warm to brown on hover, the product's to blue.
function MenuLink({ label, href, close, warm = false }: { label: string; href: string; close: () => void; warm?: boolean }) {
  return (
    <li>
      <Link href={href} onClick={close} className={`group block px-3 py-2.5 rounded-2xl transition-colors ${warm ? 'hover:bg-copper/[0.08]' : 'hover:bg-accent/[0.07]'}`}>
        <span className={`text-sm font-semibold text-ink transition-colors ${warm ? 'group-hover:text-copper' : 'group-hover:text-accent'}`}>{label}</span>
      </Link>
    </li>
  )
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  // Close on navigation, outside click, and Escape.
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    function onKey(e: KeyboardEvent) { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div ref={wrapRef} className="fixed top-3 left-3 right-3 z-50 mx-auto max-w-6xl">
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-full glass"
      >
        <div className="pl-4 pr-2.5 sm:pl-6 sm:pr-3 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center flex-shrink-0" aria-label="Korda Labs home">
            <KordaLockup className="h-9 max-[379px]:h-8 sm:h-11 w-auto" />
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* On a phone the header has no room: the switch is in the footer there. */}
            <ThemeSwitch className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen(v => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className={`inline-flex items-center gap-1.5 sm:gap-2 px-2.5 max-[379px]:px-1 sm:px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
                open ? 'bg-ink/[0.06] text-accent' : 'text-ink hover:text-accent'
              }`}
            >
              Explore
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden="true">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <a
              href={APP_SIGNIN_URL}
              className="inline-flex whitespace-nowrap px-3.5 max-[379px]:px-3 sm:px-5 py-2.5 text-[0.8rem] max-[379px]:text-xs sm:text-sm font-semibold rounded-full bg-accent text-paper btn-pillow transition-all duration-300"
            >
              Get Centerboard
            </a>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mt-2 rounded-[2rem] glass glass-menu p-3 sm:p-5 max-h-[calc(100vh-7rem)] overflow-y-auto"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4">
              {/* Korda Labs */}
              <div className="rounded-3xl p-3 sm:p-4">
                <p className="flex items-center gap-2.5 px-3 mb-3">
                  <KordaMark size={28} />
                  <span className="font-display font-bold text-lg text-ink">Korda Labs</span>
                </p>
                <ul>{korda.map((l) => <MenuLink key={l.href} {...l} warm close={() => setOpen(false)} />)}</ul>
              </div>

              {/* Centerboard */}
              <div className="rounded-3xl p-3 sm:p-4 md:col-span-2 md:border-l md:border-ink/[0.07] md:pl-6">
                <p className="flex items-center gap-2.5 px-3 mb-3">
                  <ProductMark size={26} />
                  <span className="font-display font-bold text-lg text-ink">Centerboard</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                  {keel.map((col, i) => (
                    <ul key={i}>{col.map((l) => <MenuLink key={l.href} {...l} close={() => setOpen(false)} />)}</ul>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
