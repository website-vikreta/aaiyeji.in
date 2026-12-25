import { useEffect, useRef } from 'react'

export default function Fireflies({ active = true, count = 46, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return undefined
    const context = canvas.getContext('2d')
    if (!context) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let width = 0
    let height = 0
    let dpr = 1
    let visible = true

    const flies = Array.from({ length: count }, (_, index) => {
      const seed = (index * 53 + 17) % 101
      return {
        x: (seed * 0.93) % 1,
        y: ((seed * 1.71) % 1 + 0.1) % 1,
        radius: 0.8 + (seed % 17) / 10,
        speedX: ((seed % 9) - 4) * 0.000012,
        speedY: (-2 - (seed % 7)) * 0.000011,
        phase: (seed % 360) * (Math.PI / 180),
        twinkle: 0.6 + (seed % 30) / 40,
        tone: index % 3,
      }
    })

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(2, window.devicePixelRatio || 1)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (time) => {
      context.clearRect(0, 0, width, height)
      context.save()
      context.globalCompositeOperation = 'lighter'
      flies.forEach((fly) => {
        if (!reduced) {
          fly.x += fly.speedX
          fly.y += fly.speedY
          if (fly.y < -0.04) {
            fly.y = 1.04
            fly.x = (fly.x + 0.37) % 1
          }
          if (fly.x < -0.04) fly.x = 1.04
          if (fly.x > 1.04) fly.x = -0.04
        }
        const sway = Math.sin(time * 0.00045 + fly.phase) * 0.006
        const x = (fly.x + sway) * width
        const y = fly.y * height
        const pulse = reduced ? 0.7 : 0.45 + Math.sin(time * 0.0012 + fly.phase) * 0.3
        const alpha = Math.max(0.08, Math.min(0.85, pulse * fly.twinkle))
        const color = fly.tone === 0 ? '227, 206, 155' : fly.tone === 1 ? '241, 227, 208' : '200, 167, 107'
        context.beginPath()
        context.fillStyle = `rgba(${color}, ${alpha})`
        context.shadowColor = `rgba(${color}, ${alpha})`
        context.shadowBlur = fly.radius * 7
        context.arc(x, y, fly.radius, 0, Math.PI * 2)
        context.fill()
      })
      context.restore()
      if (!reduced) frame = window.requestAnimationFrame(draw)
    }

    const start = () => {
      window.cancelAnimationFrame(frame)
      if (visible) frame = window.requestAnimationFrame(draw)
    }

    const onVisibility = () => {
      visible = !document.hidden
      if (visible) start()
      else window.cancelAnimationFrame(frame)
    }

    resize()
    draw(performance.now())
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    if (!reduced) start()

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [active, count])

  return <canvas ref={canvasRef} className={`fireflies ${className}`} aria-hidden="true" />
}
