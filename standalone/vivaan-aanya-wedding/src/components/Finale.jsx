import { useEffect, useRef, useState } from 'react'
import { wedding } from '../data/wedding'
import { BotanicalRing, Divider, LanternIcon } from './Ornaments'
import PetalField from './PetalField'

const navLinks = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#story', label: 'Our Story' },
  { href: '#celebrations', label: 'Celebrations' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#venue', label: 'Venue' },
  { href: '#rsvp', label: 'RSVP' },
]

export default function Finale({ onShare, guest }) {
  const [lanterns, setLanterns] = useState([])
  const [wishes, setWishes] = useState(0)
  const idRef = useRef(0)
  const timersRef = useRef([])
  const guestLine = guest && guest !== wedding.guestDefault ? guest : 'our dear guests'

  useEffect(
    () => () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer))
    },
    [],
  )

  const release = () => {
    const batch = Array.from({ length: 6 }, () => {
      idRef.current += 1
      return {
        id: idRef.current,
        left: 8 + Math.random() * 84,
        delay: Math.random() * 0.7,
        duration: 6.5 + Math.random() * 3,
        scale: 0.7 + Math.random() * 0.7,
        drift: `${(Math.random() - 0.5) * 80}px`,
      }
    })
    setLanterns((current) => [...current.slice(-16), ...batch])
    setWishes((value) => value + 1)

    batch.forEach((lantern) => {
      const timer = window.setTimeout(() => {
        setLanterns((current) => current.filter((item) => item.id !== lantern.id))
      }, (lantern.duration + lantern.delay) * 1000)
      timersRef.current.push(timer)
    })
  }

  return (
    <footer className="finale" id="finale">
      <div className="finale-stars" aria-hidden="true" />
      <BotanicalRing className="finale-ring" />
      <PetalField count={12} className="finale-petals" />
      <div className="finale-lanterns" aria-hidden="true">
        {lanterns.map((lantern) => (
          <span
            key={lantern.id}
            className="lantern"
            style={{
              left: `${lantern.left}%`,
              animationDelay: `${lantern.delay}s`,
              animationDuration: `${lantern.duration}s`,
              '--scale': lantern.scale,
              '--drift': lantern.drift,
            }}
          >
            <LanternIcon />
          </span>
        ))}
      </div>

      <div className="finale-inner reveal">
        <span className="eyebrow light">{wedding.copy.finale}</span>
        <p className="finale-script">with the blessings of our families</p>
        <h2 className="finale-names">
          {wedding.couple.groom} <em>&amp;</em> {wedding.couple.bride}
        </h2>
        <p className="finale-date">
          {wedding.date.display} · {wedding.venue.name}
        </p>
        <Divider className="divider-light" />
        <p className="finale-quote">“{wedding.copy.heroNote}”</p>

        <div className="finale-actions">
          <button type="button" className="btn btn-gold" onClick={release}>
            <LanternIcon className="lantern-btn-icon" />
            Release a lantern
          </button>
          <button type="button" className="btn btn-ghost" onClick={onShare}>
            Share the invitation
          </button>
        </div>

        <p className="finale-wish" aria-live="polite">
          {wishes > 0
            ? `${wishes} ${wishes === 1 ? 'lantern' : 'lanterns'} released. Your wish is on its way.`
            : 'Light a lantern and leave a little wish for us.'}
        </p>

        <p className="finale-guest">With love, for {guestLine}</p>

        <nav className="finale-nav" aria-label="Footer">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <p className="finale-credit">
          Made with <span aria-label="love">♥</span> by{' '}
          <a href="https://aaiyeji.in" target="_blank" rel="noreferrer">
            Aaiyeji.in
          </a>
        </p>
        <a href="#top" className="back-top">
          Back to the beginning <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
