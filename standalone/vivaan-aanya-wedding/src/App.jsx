import { useCallback, useEffect, useRef, useState } from 'react'
import Blessing from './components/Blessing'
import Celebrations from './components/Celebrations'
import Envelope from './components/Envelope'
import Finale from './components/Finale'
import Gallery from './components/Gallery'
import Header from './components/Header'
import Hero from './components/Hero'
import Invitation from './components/Invitation'
import Marquee from './components/Marquee'
import Rsvp from './components/Rsvp'
import SaveTheDate from './components/SaveTheDate'
import Story from './components/Story'
import Union from './components/Union'
import Venue from './components/Venue'
import { wedding } from './data/wedding'

function readGuest() {
  if (typeof window === 'undefined') return wedding.guestDefault
  try {
    const raw = new URLSearchParams(window.location.search).get('guest')
    if (!raw) return wedding.guestDefault
    const clean = raw.replace(/[<>]/g, '').trim().slice(0, 48)
    return clean || wedding.guestDefault
  } catch {
    return wedding.guestDefault
  }
}

function fallbackCopy(text) {
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.top = '-1000px'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const copied = document.execCommand('copy')
    area.remove()
    return copied
  } catch {
    return false
  }
}

export default function App() {
  const [opened, setOpened] = useState(false)
  const [guest] = useState(readGuest)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(0)

  const showToast = useCallback((message) => {
    setToast(message)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 3400)
  }, [])

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current)
    },
    [],
  )

  useEffect(() => {
    document.body.classList.toggle('is-locked', !opened)
    return () => document.body.classList.remove('is-locked')
  }, [opened])

  const handleOpen = useCallback(() => {
    setOpened(true)
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!opened) return undefined
    const elements = Array.from(document.querySelectorAll('.reveal'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('in'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('in')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    )

    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.92) {
        element.classList.add('in')
      } else {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [opened])

  const handleShare = useCallback(async () => {
    const url = window.location.href.split('#')[0]
    const shareData = {
      title: 'Vivaan & Aanya · An English Garden Wedding',
      text: 'A garden, a promise, and all our favourite people · 19 June 2027 · Euridge Manor, The Cotswolds',
      url,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        return
      }
    } catch (error) {
      if (error && error.name === 'AbortError') return
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        showToast(wedding.copy.shareToast)
        return
      }
    } catch {
      /* fall through to the legacy copy path */
    }

    if (fallbackCopy(url)) showToast(wedding.copy.shareToast)
    else showToast(`Copy this link: ${url}`)
  }, [showToast])

  return (
    <>
      {!opened && <Envelope guest={guest} onOpen={handleOpen} />}

      <div className={`site ${opened ? 'is-open' : ''}`} inert={!opened}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header opened={opened} onShare={handleShare} />
        <main id="main">
          <Hero opened={opened} guest={guest} />
          <Marquee />
          <Invitation />
          <Blessing />
          <Story />
          <Union />
          <SaveTheDate onShare={handleShare} />
          <Celebrations />
          <Gallery />
          <Venue />
          <Rsvp guest={guest} />
        </main>
        <Finale onShare={handleShare} guest={guest} />
      </div>

      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  )
}
