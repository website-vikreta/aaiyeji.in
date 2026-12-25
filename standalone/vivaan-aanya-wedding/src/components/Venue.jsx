import { primaryCalendarEvent, wedding } from '../data/wedding'
import { downloadIcs } from '../lib/calendar'
import { MapSketch, Sprig } from './Ornaments'

function MapPin() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}

export default function Venue() {
  return (
    <section className="section venue" id="venue">
      <Sprig className="venue-sprig" />
      <div className="section-inner venue-grid">
        <div className="venue-copy reveal">
          <span className="eyebrow">Where to join us</span>
          <h2 className="display">
            A manor in <em>the hills</em>
          </h2>
          <p className="section-lede">{wedding.venue.description}</p>

          <div className="venue-address">
            <span>Address</span>
            <p>{wedding.venue.address}</p>
          </div>

          <ul className="travel-list">
            {wedding.venue.travel.map((item, index) => (
              <li key={item.label}>
                <span className="travel-no" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <strong>{item.label}</strong>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="venue-actions">
            <a className="btn btn-dark" href={wedding.venue.mapUrl} target="_blank" rel="noreferrer">
              <MapPin />
              Open in Google Maps
            </a>
            <button
              type="button"
              className="text-link"
              onClick={() => downloadIcs([primaryCalendarEvent], 'vivaan-aanya-wedding.ics')}
            >
              Add to calendar <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        <div className="venue-visual reveal" style={{ '--d': '120ms' }}>
          <figure className="venue-photo">
            <img
              src="/to-vivaan-aanya-wedding/images/11-reception-sofa-chandeliers.webp"
              alt="A gold-trimmed ivory sofa under chandeliers and soft ivory drapes"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>The estate</span>
              <em>Private for our weekend</em>
            </figcaption>
          </figure>
          <div className="venue-map-card">
            <MapSketch />
            <div>
              <span>Find us</span>
              <p>Euridge Manor · Chippenham · SN14</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
