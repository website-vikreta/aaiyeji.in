import { useState } from 'react'
import type { CSSProperties } from 'react'
import { wedding } from '../data/wedding'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

type RsvpProps = {
  guest: string
}

export function Rsvp({ guest }: RsvpProps) {
  const [shareLabel, setShareLabel] = useState('Share invitation')

  const rsvpMessage = encodeURIComponent(
    `Hi! ${guest} here. I would love to join Kabir & Ananya's wedding in New Delhi, 12–14 February 2027.`,
  )
  const whatsappUrl = `https://wa.me/${wedding.rsvpPhone}?text=${rsvpMessage}`

  const shareInvitation = async () => {
    const shareUrl = wedding.shareUrl || window.location.href
    const shareData = {
      title: 'Kabir & Ananya — A Delhi Garden Wedding',
      text: 'Join us for a garden wedding in New Delhi, 12–14 February 2027.',
      url: shareUrl,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        return
      }
      await navigator.clipboard.writeText(shareUrl)
      setShareLabel('Link copied')
      window.setTimeout(() => setShareLabel('Share invitation'), 2200)
    } catch {
      setShareLabel('Share invitation')
    }
  }

  return (
    <section className="rsvp photo-section" id="rsvp" aria-labelledby="rsvp-title">
      <img
        className="photo-bg rsvp-bg"
        src={wedding.images.rsvp}
        alt="A soft green leaf frame around a cream card"
        loading="lazy"
        decoding="async"
      />
      <div className="photo-wash photo-wash--rsvp" aria-hidden="true" />

      <div className="rsvp-inner">
        <div className="rsvp-content">
          <p className="eyebrow" data-drop>
            RSVP
          </p>
          <p className="rsvp-sanskrit" data-drop style={delay(50)}>
            {wedding.auspicious}
          </p>
          <h2 className="rsvp-title" id="rsvp-title" data-drop style={delay(90)}>
            {wedding.copy.rsvpTitle}
          </h2>
          <span className="gold-rule" data-drop style={delay(140)} aria-hidden="true">
            <i />
            <b>✦</b>
            <i />
          </span>
          <p className="rsvp-body" data-drop style={delay(180)}>
            {wedding.copy.rsvpBody}
          </p>

          <p className="rsvp-guest" data-drop style={delay(220)}>
            <span>For</span>
            <strong>{guest}</strong>
          </p>

          <div className="rsvp-actions" data-drop style={delay(270)}>
            <a className="button button--forest" href={whatsappUrl} target="_blank" rel="noreferrer">
              <span className="button-icon" aria-hidden="true">
                ✦
              </span>
              {wedding.copy.rsvpButton}
            </a>
            <a className="button button--outline" href={wedding.venue.mapUrl} target="_blank" rel="noreferrer">
              <span className="button-icon" aria-hidden="true">
                ◈
              </span>
              {wedding.copy.mapButton}
            </a>
          </div>

          <button className="share-link" type="button" onClick={shareInvitation} data-drop style={delay(320)}>
            <span aria-hidden="true">↗</span>
            <span aria-live="polite">{shareLabel}</span>
          </button>

          <p className="rsvp-date" data-drop style={delay(360)}>
            12–14 February 2027 <span>·</span> The Ashok, New Delhi
          </p>
          <p className="rsvp-signature" data-drop style={delay(400)}>
            Kabir <span>&amp;</span> Ananya
          </p>
          <p className="rsvp-hashtag" data-drop style={delay(440)}>
            {wedding.couple.hashtag}
          </p>
        </div>
      </div>

      <p className="photo-side-label" aria-hidden="true">
        See you in Delhi
      </p>
    </section>
  )
}
