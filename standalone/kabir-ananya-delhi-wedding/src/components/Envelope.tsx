import { useEffect, useRef, useState } from 'react'
import { wedding } from '../data/wedding'

type EnvelopeProps = {
  guest: string
  onOpen: () => void
}

export function Envelope({ guest, onOpen }: EnvelopeProps) {
  const [opening, setOpening] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current)
    }
  }, [])

  const openInvitation = () => {
    if (opening) return
    setOpening(true)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(onOpen, reduced ? 80 : 1320)
  }

  return (
    <div className={`envelope-screen${opening ? ' is-opening' : ''}`}>
      <div className="envelope-atmosphere" aria-hidden="true" />
      <p className="envelope-topline">
        <span>THE WEDDING OF</span>
      </p>

      <div className="envelope-stage">
        <div className="envelope" aria-hidden="true">
          <div className="envelope-half envelope-half--left">
            <span className="envelope-paper" />
          </div>
          <div className="envelope-half envelope-half--right">
            <span className="envelope-paper" />
          </div>

          <span className="envelope-border" />
          <span className="envelope-seam" />

          <div className="envelope-content">
            <div className="env-plaque">
              <span className="env-ornament env-ornament--top">✦</span>
              <p className="env-kicker">Together with their families</p>
              <p className="env-names">
                KABIR <em>weds</em> ANANYA
              </p>
              <span className="env-plaque-rule" />
              <p className="env-date">12 · 14 February 2027</p>
              <span className="env-ornament env-ornament--bottom">✦</span>
            </div>

            <div className="env-seal">
              <span className="env-seal-ring" />
              <span className="env-seal-text">Open</span>
            </div>
            <p className="env-hint">Tap the golden seal to open</p>
          </div>

          <span className="envelope-light" aria-hidden="true" />
          <span className="envelope-rays" aria-hidden="true" />
        </div>

        <button
          className="envelope-trigger"
          type="button"
          aria-label={`Open ${wedding.couple.groomShort} and ${wedding.couple.brideShort}'s wedding invitation`}
          onClick={openInvitation}
          disabled={opening}
        />

        <div className="envelope-guest">
          <span>For</span>
          <strong>{guest}</strong>
        </div>
        <p className="env-note">A little celebration awaits</p>
      </div>

      <button className="envelope-skip" type="button" onClick={onOpen}>
        Skip intro <span aria-hidden="true">→</span>
      </button>

      <div className="envelope-flash" aria-hidden="true" />
      <div className="envelope-light-wash" aria-hidden="true" />
    </div>
  )
}
