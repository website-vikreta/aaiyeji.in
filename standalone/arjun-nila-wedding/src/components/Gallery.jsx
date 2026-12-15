import { asset } from '../lib/asset.js'
import { useEffect, useRef, useState } from 'react'

const photos = [
  { src: asset('/images/couple/01.webp'), alt: 'Arjun applying turmeric to Nila during their haldi celebration', caption: 'The first touch of gold', note: 'Haldi · Thanjavur 2027' },
  { src: asset('/images/couple/02.webp'), alt: 'Nila laughing in a yellow silk saree and jasmine flowers', caption: 'A little sunshine', note: 'The bride, in gold' },
  { src: asset('/images/couple/03.webp'), alt: 'Arjun smiling as family apply haldi during the ceremony', caption: 'That laugh', note: 'Turmeric & morning light' },
  { src: asset('/images/couple/04.webp'), alt: 'Arjun and Nila seated together beneath marigold garlands', caption: 'A quiet ritual', note: 'Beneath the marigolds' },
  { src: asset('/images/couple/05.webp'), alt: 'A brass thali with turmeric, kumkum and marigolds', caption: 'The haldi thali', note: 'Turmeric, kumkum & flowers' },
  { src: asset('/images/couple/06.webp'), alt: 'Arjun and Nila walking together as marigold petals fall', caption: 'Showers of blessing', note: 'Here is to forever' },
]

export default function Gallery() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [slideKey, setSlideKey] = useState(0)
  const [open, setOpen] = useState(false)
  const touch = useRef({ x: 0, y: 0 })
  const frameRef = useRef(null)

  const current = photos[index]
  const prev = photos[(index + photos.length - 1) % photos.length]
  const next = photos[(index + 1) % photos.length]

  const goTo = (target, dir = 1) => {
    setDirection(dir)
    setIndex(((target % photos.length) + photos.length) % photos.length)
    setSlideKey((k) => k + 1)
  }

  const step = (delta) => goTo(index + delta, delta > 0 ? 1 : -1)

  useEffect(() => {
    const adjacent = [prev.src, next.src]
    adjacent.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [prev.src, next.src])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = oldOverflow
    }
  })

  const onTouchStart = (event) => {
    const point = event.changedTouches[0]
    touch.current = { x: point.clientX, y: point.clientY }
  }

  const onTouchEnd = (event) => {
    const point = event.changedTouches[0]
    const dx = point.clientX - touch.current.x
    const dy = point.clientY - touch.current.y
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1)
  }

  return (
    <section className="gallery-section section" id="gallery">
      <div className="section-inner">
        <header className="section-heading centered reveal">
          <span className="eyebrow">Moments we keep</span>
          <h2 className="display">Our <em>gallery</em></h2>
          <p className="section-lede">A few frames from our days in Thanjavur — and a lifetime still to come.</p>
        </header>

        <div className="gallery-stage reveal" style={{ '--reveal-delay': '120ms' }}>
          <button
            type="button"
            className="gallery-peek prev-peek"
            onClick={() => step(-1)}
            aria-label={`Show previous photograph: ${prev.caption}`}
          >
            <img src={prev.src} alt="" loading="lazy" style={{ objectPosition: prev.position || '50% 50%' }} />
          </button>

          <div
            className="gallery-frame"
            ref={frameRef}
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Wedding photographs"
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') { event.preventDefault(); step(1) }
              if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1) }
            }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="gallery-image-wrap">
              <img
                key={slideKey}
                className={`gallery-image ${direction > 0 ? 'from-right' : 'from-left'}`}
                src={current.src}
                alt={current.alt}
                loading="lazy"
                draggable="false"
                style={{ objectPosition: current.position || '50% 50%' }}
              />
              <div className="gallery-vignette" />
              <button type="button" className="gallery-expand" onClick={() => setOpen(true)} aria-label="View photograph full screen">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span className="gallery-frame-corner tl" aria-hidden="true" />
              <span className="gallery-frame-corner tr" aria-hidden="true" />
              <span className="gallery-frame-corner bl" aria-hidden="true" />
              <span className="gallery-frame-corner br" aria-hidden="true" />
            </div>

            <div className="gallery-meta" key={`meta-${index}`}>
              <span className="gallery-note">{current.note}</span>
              <p className="gallery-caption">{current.caption}</p>
            </div>

            <div className="gallery-controls">
              <button type="button" className="round-button" onClick={() => step(-1)} aria-label="Previous photograph">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div className="gallery-counter" aria-live="polite">
                <span>{index + 1}</span>
                <span className="counter-slash" aria-hidden="true">/</span>
                <span className="total">{photos.length}</span>
              </div>
              <button type="button" className="round-button" onClick={() => step(1)} aria-label="Next photograph">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          <button
            type="button"
            className="gallery-peek next-peek"
            onClick={() => step(1)}
            aria-label={`Show next photograph: ${next.caption}`}
          >
            <img src={next.src} alt="" loading="lazy" style={{ objectPosition: next.position || '50% 50%' }} />
          </button>
        </div>

        <div className="gallery-thumbs reveal" style={{ '--reveal-delay': '220ms' }} aria-label="Choose a photograph">
          {photos.map((photo, i) => (
            <button
              type="button"
              key={photo.src}
              className={`gallery-thumb ${i === index ? 'active' : ''}`}
              onClick={() => goTo(i, i > index ? 1 : -1)}
              aria-label={`Show photograph ${i + 1}: ${photo.caption}`}
              aria-current={i === index ? 'true' : undefined}
            >
              <img src={photo.src} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photograph viewer" onClick={() => setOpen(false)}>
          <button type="button" className="lightbox-close" onClick={() => setOpen(false)} aria-label="Close full screen photograph">×</button>
          <button type="button" className="lightbox-nav prev" onClick={(event) => { event.stopPropagation(); step(-1) }} aria-label="Previous photograph">‹</button>
          <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
            <img key={slideKey} src={current.src} alt={current.alt} className={direction > 0 ? 'from-right' : 'from-left'} />
            <figcaption>{current.caption}<span>{index + 1} / {photos.length}</span></figcaption>
          </figure>
          <button type="button" className="lightbox-nav next" onClick={(event) => { event.stopPropagation(); step(1) }} aria-label="Next photograph">›</button>
        </div>
      )}
    </section>
  )
}
