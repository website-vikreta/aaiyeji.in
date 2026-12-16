"use client";

import type { CSSProperties } from "react";
import EventArtwork from "@/components/EventArt";
import { Icon, LotusMark, OrnamentDivider } from "@/components/Ornaments";
import { downloadCalendar } from "@/lib/calendar";
import {
  formatEventDay,
  formatTimeRange,
  mapsUrl,
  wedding,
  type WeddingEvent,
} from "@/lib/wedding";

function EventCard({ event, index }: { event: WeddingEvent; index: number }) {
  const venueQuery = `${event.venue}, ${wedding.venue.city}`;

  return (
    <article
      className="event-card"
      id={`event-${event.id}`}
      data-reveal
      style={{ "--reveal-delay": `${(index % 2) * 90}ms` } as CSSProperties}
      aria-labelledby={`event-title-${event.id}`}
    >
      <div className="event-card__art">
        <EventArtwork type={event.art} />
        <span className="event-card__art-shade" aria-hidden="true" />
        <span className="event-card__art-frame" aria-hidden="true" />
        <span className="event-card__art-tag">{event.dressCode}</span>
      </div>

      <div className="event-card__body">
        <span className="event-card__number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="event-card__lotus" aria-hidden="true">
          <LotusMark />
        </span>
        <p className="caps event-card__kicker">{event.kicker}</p>
        <h3 className="event-card__title" id={`event-title-${event.id}`}>
          {event.name}
        </h3>
        <p className="caps event-card__date">{formatEventDay(event.start)}</p>
        <p className="event-card__time">{formatTimeRange(event.start, event.end)}</p>
        <p className="event-card__venue">{event.venue}</p>
        <p className="event-card__note">{event.note}</p>
        {event.highlight ? (
          <p className="event-card__highlight">
            <Icon name="star" size={13} />
            {event.highlight}
          </p>
        ) : null}

        <div className="event-card__actions">
          <a
            className="btn btn--gold btn--small"
            href={mapsUrl(venueQuery)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="map" size={15} />
            <span>Directions</span>
          </a>
          <button
            type="button"
            className="btn btn--outline-ink btn--small"
            onClick={() => downloadCalendar([event])}
            aria-label={`Save ${event.name} to your calendar`}
          >
            <Icon name="calendar" size={15} />
            <span>Save date</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Events() {
  return (
    <section className="events" id="events" aria-labelledby="events-title">
      <div className="events__glow" aria-hidden="true" />
      <div className="container events__inner">
        <header className="section-heading section-heading--light" data-reveal>
          <p className="caps section-kicker">The celebrations</p>
          <h2 className="script-heading script-heading--gold" id="events-title">
            Our Festivities
          </h2>
          <p className="section-lede">
            Four unforgettable chapters, one royal weekend. We would be honoured to
            have you beside us for every one of them.
          </p>
          <OrnamentDivider />
        </header>

        <div className="events__grid">
          {wedding.events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>

        <p className="events__footnote" data-reveal>
          <Icon name="map" size={14} />
          All celebrations take place at {wedding.venue.name}, {wedding.venue.city}.
        </p>
      </div>
    </section>
  );
}
