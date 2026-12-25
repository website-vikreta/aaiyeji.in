import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { wedding } from '../data/wedding'
import { BotanicalRing } from './Ornaments'

const photos = wedding.gallery

export default function Gallery() {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const closeRef = useRef(null)
  const triggerRef = useRef(null)
  const touchRef = useRef({ x: 0, y: 0 })

  const step = useCallback((delta) => {
    setIndex((current) => (current + delta + photos.length) % photos.length)
  }, [])

  const openPhoto = (photoIndex, trigger) => {
    triggerRef.current = trigger || document.activeElement
    setIndex(photoIndex)
    setOpen(true)
  }

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
      if (triggerRef.current instanceof HTMLElement) triggerRef.current.focus()
    }
  }, [open, close, step])

  useEffect(() => {
    if (!open) return
    const neighbors = [
      photos[(index + 1) % photos.length],
      photos[(index - 1 + photos.length) % photos.length],
    ]
    neighbors.forEach((photo) => {
      const image = new Image()
      image.src = photo.src
    })
  }, [open, index])

  const current = photos[index]

  const onTouchStart = (event) => {
    const point = event.changedTouches[0]
    touchRef.current = { x: point.clientX, y: point.clientY }
  }

  const onTouchEnd = (event) => {
    const point = event.changedTouches[0]
    const dx = point.clientX - touchRef.current.x
    const dy = point.clientY - touchRef.current.y
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  return (
    <section className="section gallery" id="gallery">
      <BotanicalRing className="gallery-ring" />
      <div className="section-inner">
        <header className="section-heading centered reveal">
          <span className="eyebrow light">Moments we keep</span>
          <h2 className="display">
            Our <em>gallery</em>
          </h2>
          <p className="section-lede">
            A few frames from the days that brought us here, and a lifetime still to come.
          </p>
        </header>

        <div className="gallery-grid">
          {photos.map((photo, photoIndex) => (
            <button
              type="button"
              className="gallery-item reveal"
              style={{ '--d': `${(photoIndex % 4) * 70}ms` }}
              key={photo.src}
              onClick={(event) => openPhoto(photoIndex, event.currentTarget)}
              aria-label={`Open photograph: ${photo.caption}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
              <span className="gallery-overlay" aria-hidden="true">
                <span className="gallery-tag">{photo.tag}</span>
                <span className="gallery-caption">{photo.caption}</span>
                <span className="gallery-zoom">↗</span>
              </span>
            </button>
          ))}
        </div>

        <div className="gallery-strip" aria-hidden="true">
          <div className="gallery-strip-track">
            {[...photos.slice(0, 8), ...photos.slice(0, 8)].map((photo, stripIndex) => (
              <img key={`${photo.src}-${stripIndex}`} src={photo.src} alt="" loading="lazy" />
            ))}
          </div>
        </div>
      </div>

      {open &&
        createPortal(
          <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" onClick={close}>
            <button ref={closeRef} type="button" className="lightbox-close" onClick={close} aria-label="Close photograph viewer">
              ×
            </button>
            <button
              type="button"
              className="lightbox-nav prev"
              onClick={(event) => {
                event.stopPropagation()
                step(-1)
              }}
              aria-label="Previous photograph"
            >
              ‹
            </button>
            <figure
              className="lightbox-figure"
              onClick={(event) => event.stopPropagation()}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <img src={current.src} alt={current.alt} />
              <figcaption>
                <span>{current.caption}</span>
                <em>
                  {current.tag} · {index + 1} / {photos.length}
                </em>
              </figcaption>
            </figure>
            <button
              type="button"
              className="lightbox-nav next"
              onClick={(event) => {
                event.stopPropagation()
                step(1)
              }}
              aria-label="Next photograph"
            >
              ›
            </button>
          </div>,
          document.body,
        )}
    </section>
  )
}
