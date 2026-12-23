import { useState } from 'react'

const NAV = [
  ['About', '#about'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
]

export default function Header() {
  // index.html sets data-theme before first paint, so read it from there
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const next = theme === 'dark' ? 'light' : 'dark'

  const swap = () => {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#1c1f24' : '#f1f4f8')
    try { localStorage.setItem('portfolio-theme', next) } catch { /* private mode */ }
    setTheme(next)
  }

  // Where the browser can, the new theme opens as a circle from the button
  const toggle = (e) => {
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return swap()
    const box = e.currentTarget.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    document.startViewTransition(swap).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.3, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    }).catch(() => { /* skipped, for example when the tab is hidden */ })
  }

  return (
    <header className="header wrap" id="top">
      <a className="header-name" href="#top">Shrey Chechani</a>
      <nav className="header-nav" aria-label="Sections">
        {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <button className="theme-btn" type="button" onClick={toggle} aria-label={`Switch to ${next} theme`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {theme === 'dark' ? (
            <>
              <circle cx="12" cy="12" r="4.5" />
              <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
            </>
          ) : (
            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
          )}
        </svg>
      </button>
    </header>
  )
}
