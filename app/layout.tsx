import type { Metadata } from 'next'
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google'
import './globals.css'
import PageSky from '@/components/PageSky'
import Nav from '@/components/Nav'

// Display: Bricolage Grotesque — chunky and a little playful, to sit with the Centerboard wordmark and Zoe.
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})


export const metadata: Metadata = {
  title: 'Korda Labs — Bridging AI to the life you already live',
  description: 'Korda Labs makes AI anyone can use: simple, private products that fit the life you already live. Our first is Centerboard.',
  metadataBase: new URL('https://kordalabs.com'),
  applicationName: 'Korda Labs',
  openGraph: {
    title: 'Korda Labs',
    description: 'Korda Labs makes AI anyone can use: simple, private products that fit the life you already live. Our first is Centerboard.',
    type: 'website',
    url: 'https://kordalabs.com',
    siteName: 'Korda Labs',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Centerboard by Korda Labs. Simple, private AI.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Korda Labs',
    description: 'Korda Labs makes AI anyone can use: simple, private products that fit the life you already live. Our first is Centerboard.',
    images: ['/og-image.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before first paint: pick the theme (saved choice, else the device setting) and skip
            the preloader after the first page of a visit. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var d=document.documentElement;try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.setAttribute('data-theme',t)}catch(e){d.setAttribute('data-theme','light')}try{if(sessionStorage.getItem('kl-loaded')){d.classList.add('pre-seen')}else{sessionStorage.setItem('kl-loaded','1')}}catch(e){}})()` }} />
      </head>
      <body className={`${display.variable} ${dmSans.variable} text-ink antialiased`}>
        <div id="kl-pre" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/korda-labs-mark.svg" alt="" width={56} height={56} />
        </div>
        <Nav />
        <div className="relative isolate pt-20">
          <PageSky />
          {children}
        </div>
      </body>
    </html>
  )
}
