import { useMemo } from 'react'

const tones = ['#e7c9c2', '#c8a76b', '#b5c7b2', '#f1e3d0', '#d9a7a0']

export default function PetalField({ count = 12, className = '' }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => {
        const seed = (index * 37 + 11) % 97
        return {
          left: `${(index * 41 + 7) % 96}%`,
          delay: `${((index * 2.3) % 14).toFixed(1)}s`,
          duration: `${(10 + ((index * 1.7) % 9)).toFixed(1)}s`,
          size: `${5 + (seed % 7)}px`,
          drift: `${(index % 2 ? 1 : -1) * (18 + (seed % 34))}px`,
          rotate: `${(seed * 3) % 360}deg`,
          tone: tones[index % tones.length],
          opacity: `${(0.25 + (seed % 35) / 100).toFixed(2)}`,
        }
      }),
    [count],
  )

  return (
    <div className={`petal-field ${className}`} aria-hidden="true">
      {petals.map((petal, index) => (
        <span
          key={index}
          className="petal"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: petal.size,
            height: `calc(${petal.size} * 1.35)`,
            '--drift': petal.drift,
            '--rot': petal.rotate,
            '--tone': petal.tone,
            opacity: petal.opacity,
          }}
        />
      ))}
    </div>
  )
}
