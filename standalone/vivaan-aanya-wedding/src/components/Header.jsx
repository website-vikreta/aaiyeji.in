import { useEffect, useRef, useState } from 'react'
import { wedding } from '../data/wedding'

const links = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#story', label: 'Our Story' },
  { href: '#celebrations', label: 'Celebrations' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
]

function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <circle cx="6" cy="12" r="2.4" />
      <circle cx="18" cy="6" r="2.4" />
      <circle cx="18" cy="18" r="2.4" />
      <path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6" strokeLinecap="round" />
    </svg>
  )
}

export default function Header({ opened, onShare }) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const top = window.scrollY
        const height = document.documentElement.scrollHeight - window.innerHeight
        setScrolled(top > 32)
        setProgress(height > 0 ? Math.min(1, top / height) : 0)
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    document.body.classList.add('menu-open')
    closeRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!opened) setMenuOpen(false)
  }, [opened])

  const close = () => setMenuOpen(false)

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner">
          <a href="#top" className="brand" aria-label={`${wedding.couple.groom} and ${wedding.couple.bride}, back to the top`}>
            <span className="brand-mark" aria-hidden="true">
              <span>V</span>
              <i>&amp;</i>
              <span>A</span>
            </span>
            <span className="brand-names">
              {wedding.couple.groom} <em>&amp;</em> {wedding.couple.bride}
            </span>
          </a>

          <nav className="primary-nav" aria-label="Primary">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-side">
            <button type="button" className="header-share" onClick={onShare} aria-label="Share the invitation">
              <ShareIcon />
            </button>
            <span className="header-date">{wedding.date.short}</span>
            <button
              type="button"
              className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <span className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Invitation menu">
          <div className="mobile-menu-top">
            <span className="brand-mark" aria-hidden="true">
              <span>V</span>
              <i>&amp;</i>
              <span>A</span>
            </span>
            <button ref={closeRef} type="button" className="menu-close" onClick={close} aria-label="Close menu">
              ×
            </button>
          </div>
          <nav className="mobile-nav" aria-label="Mobile">
            {links.map((link, index) => (
              <a key={link.href} href={link.href} onClick={close}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu-foot">
            <p>{wedding.date.display}</p>
            <p>{wedding.venue.full}</p>
            <button type="button" className="text-link" onClick={() => { close(); onShare() }}>
              Share the invitation <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
