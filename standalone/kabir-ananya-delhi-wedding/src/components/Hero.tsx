import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { wedding } from '../data/wedding'
import { FlowerRain } from './FlowerRain'
import { Parrot } from './Parrot'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const [bursting, setBursting] = useState(false)
  const [burstSeed, setBurstSeed] = useState(0)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    let frame = 0
    const update = () => {
      frame = 0
      hero.style.setProperty('--scroll-y', `${window.scrollY}px`)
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

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return

    let away = true
    let busy = false
    let startTimer = 0
    let hitTimer = 0
    let seedTimer = 0

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            away = true
            continue
          }
          if (!away || busy) continue
          away = false
          startTimer = window.setTimeout(() => {
            busy = true
            setBurstSeed((seed) => seed + 1)
            setBursting(true)
            hitTimer = window.setTimeout(() => setBursting(false), 2600)
            seedTimer = window.setTimeout(() => {
              busy = false
              setBurstSeed(0)
            }, 7600)
          }, 500)
        }
      },
      { threshold: 0.45 },
    )

    observer.observe(hero)
    return () => {
      observer.disconnect()
      window.clearTimeout(startTimer)
      window.clearTimeout(hitTimer)
      window.clearTimeout(seedTimer)
    }
  }, [])

  return (
    <section
      className={`hero${bursting ? ' is-bursting' : ''}`}
      id="top"
      ref={heroRef}
      aria-labelledby="hero-title"
    >
      <img
        className="hero-bg"
        src={wedding.images.hero}
        alt="Kabir and Ananya in a garden wedding portrait"
        fetchPriority="high"
      />
      <div className="hero-wash" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      {burstSeed > 0 && <FlowerRain key={burstSeed} />}

      <div className="parrot-perch parrot-perch--one">
        <div className="parrot-play">
          <Parrot variant="rose" />
        </div>
      </div>
      <div className="parrot-perch parrot-perch--two">
        <div className="parrot-play">
          <Parrot flip variant="plain" />
        </div>
      </div>

      <div className="hero-content">
        <p className="eyebrow hero-eyebrow" data-drop>
          <span className="eyebrow-line" />
          The wedding of
          <span className="eyebrow-line" />
        </p>

        <h1 className="hero-title" id="hero-title" data-drop style={delay(70)}>
          <span className="hero-name">{wedding.couple.groomShort}</span>
          <span className="hero-amp">&amp;</span>
          <span className="hero-name">{wedding.couple.brideShort}</span>
        </h1>

        <p className="hero-date" data-drop style={delay(150)}>
          {wedding.dates.display}
          <span className="dot">·</span>
          {wedding.city}
        </p>
      </div>

      <div className="hero-bottom-wrap">
        <a className="hero-scroll hero-scroll--bottom" href="#story" data-drop style={delay(260)}>
          <span className="hero-scroll-place">{wedding.venue.name} · {wedding.venue.area}</span>
          <span className="hero-scroll-label">Scroll to celebrate</span>
          <span className="scroll-arrow" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>

      <p className="hero-side-note" aria-hidden="true">
        <span>A garden wedding</span>
        <i />
        <span>12—14.02.2027</span>
      </p>

      <div className="hero-bottom-fade" aria-hidden="true" />
    </section>
  )
}
