import type { CSSProperties } from 'react'
import { wedding } from '../data/wedding'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Venue() {
  return (
    <section className="venue photo-section" id="venue" aria-labelledby="venue-title">
      <img
        className="photo-bg venue-bg"
        src={wedding.images.venue}
        alt="The garden pavilion at The Ashok, New Delhi"
        loading="lazy"
        decoding="async"
      />
      <div className="photo-wash photo-wash--venue" aria-hidden="true" />

      <div className="venue-inner">
        <article className="paper-note venue-note">
          <p className="eyebrow" data-drop>
            Where we gather
          </p>
          <h2 className="section-title" id="venue-title" data-drop style={delay(60)}>
            {wedding.copy.venueTitle}
          </h2>
          <span className="gold-rule" data-drop style={delay(110)} aria-hidden="true">
            <i />
            <b>✦</b>
            <i />
          </span>

          <p className="venue-name" data-drop style={delay(150)}>
            {wedding.venue.name}
          </p>
          <p className="venue-address" data-drop style={delay(190)}>
            {wedding.venue.address}
          </p>
          <p className="venue-copy" data-drop style={delay(230)}>
            {wedding.copy.venueBody}
          </p>

          <a
            className="button button--forest venue-button"
            href={wedding.venue.mapUrl}
            target="_blank"
            rel="noreferrer"
            data-drop
            style={delay(280)}
          >
            <span className="button-icon" aria-hidden="true">
              ◈
            </span>
            {wedding.copy.mapButton}
            <span aria-hidden="true">↗</span>
          </a>

          <p className="venue-footnote" data-drop style={delay(320)}>
            All celebrations take place within the hotel grounds. Valet parking is available.
          </p>
        </article>
      </div>

      <p className="photo-side-label" aria-hidden="true">
        Chanakyapuri · New Delhi
      </p>
    </section>
  )
}
