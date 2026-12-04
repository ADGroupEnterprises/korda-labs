'use client'

/* Light / dark switch. The theme is set on <html data-theme> before first paint by a small script
   in the layout (saved choice, else the device setting). This button flips it and remembers it. */
export default function ThemeSwitch({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const d = document.documentElement
        const next = d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'
        d.setAttribute('data-theme', next)
        try { localStorage.setItem('theme', next) } catch { /* private mode: the choice lasts for this page only */ }
      }}
      aria-label="Switch between light and dark"
      className={`theme-switch items-center justify-center w-9 h-9 rounded-full text-ink hover:text-accent hover:bg-ink/[0.06] transition-colors duration-300 ${className}`}
    >
      <svg className="moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></svg>
      <svg className="sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    </button>
  )
}
