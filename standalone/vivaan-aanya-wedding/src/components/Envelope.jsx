import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { wedding } from '../data/wedding'
import { playChime, primeChime } from '../lib/chime'
import { Butterfly, Sprig } from './Ornaments'

const HOLD_MS = 1200
const RADIUS = 46
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const burstTones = ['#e7c9c2', '#c8a76b', '#b5c7b2', '#f1e3d0']

export default function Envelope({ guest, onOpen }) {
  const [stage, setStage] = useState('sealed')
  const [progress, setProgress] = useState(0)
  const rafRef = useRef(0)
  const startRef = useRef(null)
  const doneRef = useRef(false)
  const timersRef = useRef([])
  const reducedRef = useRef(false)

  const burst = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => {
        const seed = index * 47 + 13
        const angle = (seed % 360) * (Math.PI / 180)
        const distance = 70 + (seed % 110)
        return {
          x: `${Math.cos(angle) * distance}px`,
          y: `${Math.sin(angle) * distance - 40}px`,
          rotate: `${(seed * 7) % 360}deg`,
          delay: `${(index % 6) * 0.035}s`,
          tone: burstTones[index % burstTones.length],
          size: `${5 + (seed % 6)}px`,
        }
      }),
    [],
  )

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer))
    timersRef.current = []
  }, [])

  const later = useCallback((fn, ms) => {
    const timer = window.setTimeout(fn, ms)
    timersRef.current.push(timer)
  }, [])

  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return () => {
      window.cancelAnimationFrame(rafRef.current)
      clearTimers()
    }
  }, [clearTimers])

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    window.cancelAnimationFrame(rafRef.current)
    setProgress(1)
    setStage('opening')
    playChime()
    try {
      navigator.vibrate?.([28, 38, 52])
    } catch {
      /* vibration is optional */
    }
    const speed = reducedRef.current ? 0.12 : 1
    later(() => onOpen(), 2050 * speed)
  }, [later, onOpen])

  const skipNow = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    window.cancelAnimationFrame(rafRef.current)
    clearTimers()
    onOpen()
  }, [clearTimers, onOpen])

  const tick = useCallback(
    (now) => {
      if (startRef.current === null || doneRef.current) return
      const value = Math.min(1, (now - startRef.current) / HOLD_MS)
      setProgress(value)
      if (value >= 1) {
        finish()
        return
      }
      rafRef.current = window.requestAnimationFrame(tick)
    },
    [finish],
  )

  const startHold = (event) => {
    if (doneRef.current) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    primeChime()
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId)
    } catch {
      /* pointer capture is a progressive enhancement */
    }
    if (startRef.current !== null) return
    startRef.current = performance.now()
    window.cancelAnimationFrame(rafRef.current)
    rafRef.current = window.requestAnimationFrame(tick)
  }

  const stopHold = () => {
    if (startRef.current === null || doneRef.current) return
    startRef.current = null
    window.cancelAnimationFrame(rafRef.current)
    setProgress(0)
  }

  const onSealKeyDown = (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    primeChime()
    finish()
  }

  const dashOffset = CIRCUMFERENCE * (1 - progress)
  const isOpening = stage === 'opening'

  return (
    <section
      className={`envelope-scene ${isOpening ? 'is-opening' : ''}`}
      aria-label="Wedding invitation opening"
    >
      <div className="env-glow" aria-hidden="true" />
      <div className="env-vignette" aria-hidden="true" />
      <Sprig className="env-sprig env-sprig-left" />
      <Sprig className="env-sprig env-sprig-right" />
      <Butterfly className="env-butterfly" />

      <button type="button" className="env-skip" onClick={skipNow}>
        Skip reveal <span aria-hidden="true">→</span>
      </button>

      <div className="env-content">
        <p className="env-overline">
          <span aria-hidden="true" />
          The wedding of
          <span aria-hidden="true" />
        </p>
        <h1 className="env-names">
          {wedding.couple.groom} <em>&amp;</em> {wedding.couple.bride}
        </h1>
        <p className="env-date">{wedding.date.display} · {wedding.venue.name}</p>
        <p className="guest-pill">
          <span>Specially for</span>
          {guest}
        </p>

        <div className="envelope-wrap">
          <div className="env" aria-hidden="true">
            <div className="env-back" />
            <div className="env-letter">
              <span className="letter-kicker">Together with our families</span>
              <span className="letter-names">
                {wedding.couple.groom} <em>&amp;</em> {wedding.couple.bride}
              </span>
              <span className="letter-rule" />
              <span className="letter-date">{wedding.date.short}</span>
              <span className="letter-place">{wedding.venue.name} · The Cotswolds</span>
            </div>
            <div className="env-front">
              <span className="env-fold env-fold-left" />
              <span className="env-fold env-fold-right" />
            </div>
            <div className="env-flap" />
            <div className="env-sheen" />
          </div>

          <div className="burst" aria-hidden="true">
            {burst.map((petal, index) => (
              <span
                key={index}
                className="burst-petal"
                style={{
                  '--bx': petal.x,
                  '--by': petal.y,
                  '--br': petal.rotate,
                  '--bd': petal.delay,
                  '--tone': petal.tone,
                  width: petal.size,
                  height: `calc(${petal.size} * 1.3)`,
                }}
              />
            ))}
          </div>

          <button
            type="button"
            className="wax-seal"
            aria-label="Press and hold the wax seal to open the invitation"
            aria-describedby="seal-hint"
            onPointerDown={startHold}
            onPointerUp={stopHold}
            onPointerCancel={stopHold}
            onPointerLeave={stopHold}
            onLostPointerCapture={stopHold}
            onKeyDown={onSealKeyDown}
            onContextMenu={(event) => event.preventDefault()}
          >
            <svg className="seal-ring" viewBox="0 0 100 100" aria-hidden="true">
              <circle className="seal-track" cx="50" cy="50" r={RADIUS} />
              <circle
                className="seal-bar"
                cx="50"
                cy="50"
                r={RADIUS}
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
              />
            </svg>
            <span className="seal-face">
              <span className="seal-mono">
                V<span>&amp;</span>A
              </span>
              <span className="seal-word">Open</span>
            </span>
          </button>
        </div>

        <p className="env-hint" id="seal-hint" aria-live="polite">
          {isOpening ? (
            'Opening your invitation…'
          ) : (
            <>
              <strong>Press &amp; hold</strong> the wax seal to open
            </>
          )}
        </p>
        {!isOpening && (
          <button type="button" className="env-tap" onClick={skipNow}>
            Prefer a tap? Open instantly
          </button>
        )}
      </div>

      <p className="env-footer" aria-hidden="true">
        {wedding.couple.monogram} · {wedding.date.short} · The Cotswolds
      </p>
    </section>
  )
}
