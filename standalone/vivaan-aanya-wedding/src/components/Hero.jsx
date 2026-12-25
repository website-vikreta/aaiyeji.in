import { useEffect, useRef } from 'react'
import { wedding } from '../data/wedding'
import Fireflies from './Fireflies'
import PetalField from './PetalField'
import { Butterfly, Sprig } from './Ornaments'

export default function Hero({ opened, guest }) {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero || !opened) return undefined
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    let frame = 0
    const onMove = (event) => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect()
        const x = (event.clientX - rect.left) / rect.width - 0.5
        const y = (event.clientY - rect.top) / rect.height - 0.5
        hero.style.setProperty('--mx', x.toFixed(3))
        hero.style.setProperty('--my', y.toFixed(3))
      })
    }
    hero.addEventListener('pointermove', onMove)
    return () => {
      hero.removeEventListener('pointermove', onMove)
      window.cancelAnimationFrame(frame)
    }
  }, [opened])

  const guestLine = guest && guest !== wedding.guestDefault ? guest : 'our dear guests'

  return (
    <section className={`hero ${opened ? 'is-open' : ''}`} id="top" ref={heroRef}>
      <div className="hero-bg" aria-hidden="true" />
      <Fireflies active={opened} className="hero-fireflies" />
      <PetalField count={14} className="hero-petals" />
      <Sprig className="hero-sprig hero-sprig-left" />
      <Sprig className="hero-sprig hero-sprig-right" />
      <Butterfly className="hero-butterfly" />

      <div className="hero-frame">
        <div className="hero-copy">
          <p className="hero-overline">
            <span aria-hidden="true" />
            The wedding of
            <span aria-hidden="true" />
          </p>
          <h1 className="hero-names">
            <span className="hero-name">{wedding.couple.groom}</span>
            <span className="hero-and">and</span>
            <span className="hero-name">{wedding.couple.bride}</span>
          </h1>
          <p className="hero-date">
            {wedding.date.display}
            <i aria-hidden="true" />
            {wedding.venue.name} · The Cotswolds
          </p>
          <p className="hero-guest">Specially for {guestLine}</p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#invitation">
              Open the invitation
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 4v16M6 14l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a className="hero-link" href="#celebrations">
              The celebrations <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-arch">
            <img
              src="/to-vivaan-aanya-wedding/images/03-couple-sunset-toran.webp"
              alt={`${wedding.couple.groom} and ${wedding.couple.bride} beneath a marigold toran at sunset`}
              fetchPriority="high"
              decoding="async"
            />
            <span className="hero-arch-shade" aria-hidden="true" />
            <span className="hero-arch-caption">
              Golden hour
              <em>{wedding.venue.name}</em>
            </span>
          </div>
          <span className="hero-frame-line" aria-hidden="true" />
          <span className="hero-plaque" aria-hidden="true">
            V <em>&amp;</em> A
          </span>
          <p className="hero-note">“{wedding.copy.heroNote}”</p>
        </div>
      </div>

      <div className="hero-footer">
        <a href="#invitation" className="hero-scroll">
          <i aria-hidden="true" />
          {wedding.copy.scroll}
        </a>
        <span className="hero-coords">51.49° N · 2.15° W</span>
        <span className="hero-hashtag">{wedding.couple.hashtag}</span>
      </div>
    </section>
  )
}
