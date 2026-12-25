import { wedding } from '../data/wedding'
import { downloadIcs } from '../lib/calendar'
import { BotanicalRing, Divider } from './Ornaments'

export default function Celebrations() {
  const addAll = () => downloadIcs(wedding.events, 'vivaan-aanya-celebrations.ics')

  return (
    <section className="section celebrations" id="celebrations">
      <BotanicalRing className="celebrations-ring" />
      <div className="section-inner">
        <header className="section-heading centered reveal">
          <span className="eyebrow">Three days in the garden</span>
          <h2 className="display">
            The <em>celebrations</em>
          </h2>
          <p className="section-lede">
            Come for the vows, stay for the dancing, and join us for a slow Sunday brunch before the real
            world begins again.
          </p>
          <button type="button" className="btn btn-outline heading-btn" onClick={addAll}>
            Add all three celebrations
          </button>
        </header>

        <div className="events-list">
          {wedding.events.map((event, index) => (
            <article className={`event-row ${index % 2 ? 'reverse' : ''}`} key={event.id}>
              <div className="event-visual reveal">
                <div className="event-photo">
                  <img
                    src={event.image}
                    alt={event.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: event.position }}
                  />
                  <span className="event-index" aria-hidden="true">
                    {event.no}
                  </span>
                  <span className="event-tag">{event.tag}</span>
                </div>
                <p className="event-caption">{event.kicker}</p>
              </div>

              <div className="event-card reveal" style={{ '--d': '120ms' }}>
                <span className="event-kicker">{event.kicker}</span>
                <h3>{event.name}</h3>
                <Divider />
                <p className="event-date">{event.date}</p>
                <dl className="event-details">
                  <div>
                    <dt>Time</dt>
                    <dd>{event.time}</dd>
                  </div>
                  <div>
                    <dt>Venue</dt>
                    <dd>{event.venue}</dd>
                  </div>
                  <div>
                    <dt>Attire</dt>
                    <dd>{event.attire}</dd>
                  </div>
                </dl>
                <p className="event-note">{event.note}</p>
                <div className="event-actions">
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => downloadIcs([event], `vivaan-aanya-${event.id}.ics`)}
                  >
                    Add to calendar <span aria-hidden="true">↗</span>
                  </button>
                  <a
                    className="text-link"
                    href={wedding.venue.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on map <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
