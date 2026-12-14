import type { CSSProperties } from 'react'
import { wedding } from '../data/wedding'
import { googleCalendarUrl } from '../utils/calendar'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function Events() {
  return (
    <section className="events" id="events" aria-labelledby="events-title">
      <div className="events-head">
        <p className="eyebrow" data-drop>
          <span className="eyebrow-line" />
          {wedding.copy.eventsTitle}
          <span className="eyebrow-line" />
        </p>
        <h2 className="section-title section-title--large" id="events-title" data-drop style={delay(60)}>
          Four moments,
          <br />
          one weekend
        </h2>
        <p className="section-intro" data-drop style={delay(120)}>
          {wedding.copy.eventsBody}
        </p>
        <span className="events-stamp" data-drop style={delay(170)}>
          12 — 14 · 02 · 2027
        </span>
      </div>

      <div className="events-grid">
        {wedding.events.map((event, index) => (
          <div className="event-reveal" key={event.id} data-drop style={delay(90 + (index % 2) * 90)}>
            <article className={`event-card event-card--${event.textPlacement}`}>
              <img
                className="event-bg"
                src={event.image}
                alt={`${event.name} celebration at ${wedding.venue.name}`}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: event.imagePosition }}
              />
              <div className="event-shade" aria-hidden="true" />
              <span className="event-corner event-corner--tl" aria-hidden="true" />
              <span className="event-corner event-corner--br" aria-hidden="true" />

              <div className="event-copy">
                <div className="event-copy-head">
                  <span className="event-number">0{index + 1}</span>
                  <span className="event-season">Delhi · 2027</span>
                </div>

                <h3 className="event-name">{event.name}</h3>
                <span className="event-rule" aria-hidden="true">
                  <i />
                  <b>✦</b>
                  <i />
                </span>

                <p className="event-date">{event.dateLabel}</p>
                <p className="event-time">
                  <span>{event.timeLabel}</span>
                  <em>onwards</em>
                </p>

                <div className="event-detail">
                  <span className="event-pin" aria-hidden="true">
                    ◇
                  </span>
                  <p>{event.venue}</p>
                </div>

                <p className="event-note">{event.note}</p>

                <div className="event-card-foot">
                  <span className="event-dress">{event.dress}</span>
                  <a
                    className="event-calendar"
                    href={googleCalendarUrl(event)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Add ${event.name} to Google Calendar`}
                  >
                    Add to calendar <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  )
}
