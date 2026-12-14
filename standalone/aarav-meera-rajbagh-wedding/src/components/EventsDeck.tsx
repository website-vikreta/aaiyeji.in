import { asset } from '../config/wedding';
import { useState } from 'react';
import { wedding, type EventItem } from '../config/wedding';
import { downloadIcs, googleCalendarUrl } from '../lib/utils';
import type { AppFx } from '../App';

const moodById: Record<string, { badge: string; overlay: string; moodImg: string }> = {
  haldi: {
    badge: 'Turmeric & blessings',
    overlay: 'linear-gradient(180deg, rgba(90,45,0,0.05) 0%, rgba(70,30,0,0.25) 35%, rgba(40,12,5,0.78) 100%)',
    moodImg: asset('/assets/photos/01_ceremonial_feet_and_rangoli.webp'),
  },
  wedding: {
    badge: 'Floral mandap vows',
    overlay: 'linear-gradient(180deg, rgba(40,10,10,0.02) 0%, rgba(50,10,15,0.2) 35%, rgba(30,5,10,0.82) 100%)',
    moodImg: asset('/assets/photos/04_sunset_wedding_mandap.webp'),
  },
  pritibhoj: {
    badge: 'Lantern evening',
    overlay: 'linear-gradient(180deg, rgba(10,12,30,0.05) 0%, rgba(16,18,43,0.25) 35%, rgba(10,10,28,0.84) 100%)',
    moodImg: asset('/assets/photos/05_rose_petals_and_diyas.webp'),
  },
};

function EventCard({ event, fx }: { event: EventItem; fx: AppFx }) {
  const [flipped, setFlipped] = useState(false);
  const mood = moodById[event.id] || moodById.wedding;
  return (
    <article className={`event-card ${flipped ? 'flipped' : ''}`} aria-label={`${event.name} event card`}>
      <div className="event-card-inner">
        <div className="event-face event-front">
          <div className="event-media">
            <img src={mood.moodImg} alt={`${event.name} atmosphere`} loading="lazy" />
            <div className="event-media-overlay" style={{ background: mood.overlay }} />
            <div className="event-badge">{mood.badge}</div>
          </div>
          <div className="event-front-body">
            <p className="event-date">{event.dateLabel}</p>
            <h3 className="event-name">{event.name}</h3>
            <p className="event-time">{event.timeLabel}</p>
            <p className="event-venue">{event.venue}</p>
            <div className="event-front-actions">
              <button className="btn btn-primary btn-small" onClick={() => { setFlipped(true); fx.burst(window.innerWidth/2, window.innerHeight/2, 'gold'); }}>
                View details
              </button>
            </div>
          </div>
        </div>

        <div className="event-face event-back">
          <div className="event-back-inner">
            <p className="event-back-kicker">The celebration</p>
            <h3 className="event-name back">{event.name}</h3>
            <div className="event-detail-row">
              <span className="label">When</span>
              <span className="value">{event.dateLabel}<br />{event.timeLabel}</span>
            </div>
            <div className="event-detail-row">
              <span className="label">Where</span>
              <span className="value">{event.venue}</span>
            </div>
            <div className="event-detail-row">
              <span className="label">Dress</span>
              <span className="value">{event.dress}</span>
            </div>
            <p className="event-note">{event.note}</p>
            <div className="event-actions">
              <button className="btn btn-primary btn-small" onClick={() => downloadIcs(event)}>
                {wedding.copy.calendar}
              </button>
              <a className="btn btn-outline btn-small" href={event.mapUrl} target="_blank" rel="noopener noreferrer">
                {wedding.copy.map}
              </a>
            </div>
            <div className="event-back-links">
              <a href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer" className="text-link">Open in Google Calendar</a>
              <button className="text-link" onClick={() => setFlipped(false)}>Back to card</button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function EventsDeck({ fx }: { fx: AppFx }) {
  return (
    <section className="section events-scene" id="scene-events" aria-label="Wedding events">
      <div className="container">
        <span className="kicker">{wedding.copy.eventsKicker}</span>
        <h2 className="section-title">Three moments, <span className="script">one</span> celebration</h2>
        <p className="section-lead" style={{ color: '#F2E4CA' }}>
          Swipe through the gatherings, tap a card to flip it, and save each one to your calendar.
        </p>
        <div className="ornament" aria-hidden="true" style={{ maxWidth: 480 }}>
          <img src={wedding.images.lotusDivider} alt="" />
        </div>

        <div className="events-rail" aria-label="Swipeable event cards">
          {wedding.events.map((event) => (
            <EventCard key={event.id} event={event} fx={fx} />
          ))}
        </div>
        <p className="swipe-hint" aria-hidden="true">Swipe sideways to see all events</p>
      </div>
    </section>
  );
}
