import type { MetadataRoute } from 'next'

// Static export: the sitemap is written once at build time.
export const dynamic = 'force-static'

const BASE = 'https://kordalabs.com'

// Public pages only. Add a path here when a page goes into the Explore menu or the footer.
const paths = [
  '/',
  '/products/',
  '/products/centerboard/',
  '/pricing/',
  '/security/',
  '/compare/',
  '/compare/centerboard-vs-akiflow/',
  '/compare/centerboard-vs-motion/',
  '/compare/centerboard-vs-sunsama/',
  '/use-cases/autonomous-agents/',
  '/use-cases/proactive-ai/',
  '/use-cases/desktop-bridge/',
  '/use-cases/daily-planning/',
  '/use-cases/parents/',
  '/use-cases/students/',
  '/use-cases/young-professionals/',
  '/use-cases/creators/',
  '/use-cases/training-for-a-race/',
  '/use-cases/planning-a-trip/',
  '/use-cases/moving-home/',
  '/use-cases/meals-and-groceries/',
  '/use-cases/learning-something-new/',
  '/use-cases/hosting-an-event/',
  '/use-cases/life-admin/',
  '/use-cases/health-habits/',
  '/use-cases/a-side-project/',
  '/use-cases/home-projects/',
  '/use-cases/caring-for-family/',
  '/believe/',
  '/roadmap/',
  '/privacy/',
  '/terms/',
  '/text/',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `${BASE}${path}` }))
}
