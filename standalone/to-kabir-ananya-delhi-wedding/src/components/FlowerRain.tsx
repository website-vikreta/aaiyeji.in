import { useMemo } from 'react'
import type { CSSProperties } from 'react'

const variants = ['rose', 'marigold', 'jasmine', 'blush', 'lilac'] as const

export function FlowerRain() {
  const flowers = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        variant: variants[i % variants.length],
        size: 16 + Math.random() * 20,
        x: Math.random() * 100,
        drift: (Math.random() - 0.5) * 240,
        spin: (Math.random() - 0.5) * 540,
        delay: 1 + Math.random() * 1.2,
        duration: 2.8 + Math.random() * 2.4,
        sway: Math.random() > 0.5,
      })),
    [],
  )

  return (
    <div className="flower-rain" aria-hidden="true">
      <span className="collision-flash" />
      {flowers.map((flower, i) => (
        <span
          key={i}
          className={`flower flower--${flower.variant}${flower.sway ? ' flower--sway' : ''}`}
          style={
            {
              '--size': `${flower.size}px`,
              '--x': `${flower.x}vw`,
              '--drift': `${flower.drift}px`,
              '--spin': `${flower.spin}deg`,
              '--delay': `${flower.delay}s`,
              '--dur': `${flower.duration}s`,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 40 40">
            {[0, 72, 144, 216, 288].map((angle) => (
              <ellipse key={angle} cx="20" cy="11" rx="7" ry="10" transform={`rotate(${angle} 20 20)`} />
            ))}
            <circle cx="20" cy="20" r="4" />
          </svg>
        </span>
      ))}
    </div>
  )
}
