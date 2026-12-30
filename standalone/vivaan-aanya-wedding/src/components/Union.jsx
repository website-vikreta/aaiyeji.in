import { useEffect, useRef } from 'react'
import { wedding } from '../data/wedding'
import { BotanicalRing } from './Ornaments'
import PetalField from './PetalField'

export default function Union() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      section.style.setProperty('--p', '1')
      section.style.setProperty('--ax', '0px')
      section.style.setProperty('--bx', '0px')
      section.style.setProperty('--ring-opacity', '0')
      section.style.setProperty('--merge', '1')
      section.style.setProperty('--merge-scale', '1')
      section.style.setProperty('--quote', '1')
      section.classList.add('is-merged')
      return undefined
    }

    let frame = 0
    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 1
      const shift = Math.min(138, window.innerWidth * 0.19)
      const merge = Math.min(1, Math.max(0, (p - 0.6) / 0.32))
      section.style.setProperty('--p', p.toFixed(4))
      section.style.setProperty('--ax', `${(-p * shift).toFixed(1)}px`)
      section.style.setProperty('--bx', `${(p * shift).toFixed(1)}px`)
      section.style.setProperty('--rot', `${(p * 110).toFixed(1)}deg`)
      section.style.setProperty('--ring-opacity', `${Math.max(0, 1 - p * 1.7).toFixed(3)}`)
      section.style.setProperty('--merge', merge.toFixed(3))
      section.style.setProperty('--merge-scale', `${(0.76 + merge * 0.24).toFixed(3)}`)
      section.style.setProperty('--quote', `${Math.min(1, Math.max(0, (p - 0.66) / 0.24)).toFixed(3)}`)
      section.classList.toggle('is-merged', p > 0.68)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="union" ref={sectionRef} aria-label="Two lives, one promise">
      <div className="union-sticky">
        <div className="union-bg" aria-hidden="true" />
        <BotanicalRing className="union-ring-bg" />
        <PetalField count={8} className="union-petals" />

        <div className="union-content">
          <span className="eyebrow light">The union</span>
          <h2 className="union-title">
            <span>Two lives.</span>
            <span>One promise.</span>
          </h2>

          <div className="union-stage" aria-hidden="true">
            <span className="union-orbit orbit-a">
              <span className="union-ring">V</span>
            </span>
            <span className="union-orbit orbit-b">
              <span className="union-ring">A</span>
            </span>
            <span className="union-dashes" />
            <div className="union-merge">
              <span className="union-mono">
                V <em>&amp;</em> A
              </span>
              <small>forever begins</small>
            </div>
          </div>

          <p className="union-quote">
            “Love is not love which alters when it alteration finds, or bends with the remover to remove.”
            <span>
              {wedding.quote.author} · {wedding.quote.source}
            </span>
          </p>

          <div className="union-meter" aria-hidden="true">
            <i />
          </div>
        </div>
      </div>
    </section>
  )
}
