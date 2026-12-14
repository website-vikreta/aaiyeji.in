import { useEffect, useRef, useState } from 'react'
import { Blessings } from './components/Blessings'
import { Envelope } from './components/Envelope'
import { Events } from './components/Events'
import { Hero } from './components/Hero'
import { Rsvp } from './components/Rsvp'
import { Story } from './components/Story'
import { Venue } from './components/Venue'
import { wedding } from './data/wedding'
import './styles.css'

function readGuestName() {
  const params = new URLSearchParams(window.location.search)
  const guest = params.get('guest')?.trim().replace(/\s+/g, ' ')
  return guest ? guest.slice(0, 60) : wedding.copy.guestDefault
}

function useTextDrop(active: boolean) {
  useEffect(() => {
    if (!active) return

    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-drop]'))
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('drop-in'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('drop-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -7% 0px' },
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [active])
}

function Topbar() {
  const [scrolled, setScrolled] = useState(false)
  const progress = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 40)
      if (progress.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0
        progress.current.style.transform = `scaleX(${ratio})`
      }
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className={`topbar${scrolled ? ' is-scrolled' : ''}`}>
      <a className="topbar-brand" href="#top" aria-label="Kabir and Ananya, back to top">
        <span className="brand-letter">K</span>
        <span className="brand-amp">&amp;</span>
        <span className="brand-letter">A</span>
      </a>
      <p className="topbar-date">12—14 February 2027</p>
      <nav className="topbar-nav" aria-label="Invitation sections">
        <a href="#story">Story</a>
        <a href="#events">Events</a>
        <a href="#venue">Venue</a>
        <a href="#rsvp">RSVP</a>
      </nav>
      <a className="topbar-cta" href="#rsvp">
        RSVP <span aria-hidden="true">↗</span>
      </a>
      <span className="topbar-progress" ref={progress} aria-hidden="true" />
    </header>
  )
}

export default function App() {
  const [opened, setOpened] = useState(() => new URLSearchParams(window.location.search).get('open') === '1')
  const [guest] = useState(readGuestName)
  const pageRef = useRef<HTMLElement>(null)

  useTextDrop(opened)

  useEffect(() => {
    document.body.classList.toggle('page-locked', !opened)
    if (opened) {
      window.scrollTo(0, 0)
      window.setTimeout(() => pageRef.current?.focus({ preventScroll: true }), 80)
    }
    return () => document.body.classList.remove('page-locked')
  }, [opened])

  return (
    <>
      {!opened && <Envelope guest={guest} onOpen={() => setOpened(true)} />}

      {opened && (
        <div className="invitation">
          <Topbar />
          <main className="page" ref={pageRef} tabIndex={-1}>
            <Hero />
            <Story />
            <Events />
            <Venue />
            <Blessings />
            <Rsvp guest={guest} />
          </main>

          <footer className="site-footer">
            <div className="footer-inner">
              <a className="footer-monogram" href="#top" aria-label="Kabir and Ananya, back to top">
                <span className="brand-letter">K</span>
                <span className="brand-amp">&amp;</span>
                <span className="brand-letter">A</span>
              </a>
              <p className="footer-made" data-drop>
                Made with <span className="footer-heart" aria-label="love">❤️</span> by{' '}
                <a href="https://aaiyeji.in/" target="_blank" rel="noreferrer">
                  aaiyeji.in
                </a>
              </p>
              <a className="footer-top" href="#top">
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </div>
          </footer>
        </div>
      )}
    </>
  )
}
