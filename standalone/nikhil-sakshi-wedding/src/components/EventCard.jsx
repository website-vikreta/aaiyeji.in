import { Calendar, Clock, ExternalLink, Flower2, Heart, MapPin, Music, Sun } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import HeritageReveal from './motion/HeritageReveal';
import TiltFrame from './motion/TiltFrame';

const ICON_MAP = {
  mehendi: Flower2,
  sangeet: Music,
  haldi: Sun,
  wedding: Heart,
};

const VISUAL_MAP = {
  mehendi: {
    image: WEDDING_DATA.doorwayImage,
    alt: 'Carved sandstone archway at Man Mandir Palace, Gwalior',
  },
  sangeet: {
    image: WEDDING_DATA.manMandirPalace || WEDDING_DATA.heritageImage,
    alt: 'Man Mandir Palace facade in Gwalior at golden hour',
  },
  haldi: {
    image: WEDDING_DATA.jaaliImage,
    alt: 'Ornate sandstone latticework and yellow-blue tiles at Gwalior Fort',
  },
  wedding: {
    image: WEDDING_DATA.courtyardImage,
    alt: 'Royal palace courtyard prepared for an Indian wedding ceremony',
  },
};

export default function EventCard({ event, index, language, t }) {
  const Icon = ICON_MAP[event.theme] || Heart;
  const visual = VISUAL_MAP[event.theme] || VISUAL_MAP.wedding;
  const isHindi = language === 'hi';
  const isReversed = index % 2 === 1;

  const date = isHindi ? event.dateHi : event.dateEn;
  const time = isHindi ? event.timeHi : event.timeEn;
  const venue = isHindi ? event.venueHi : event.venueEn;
  const address = isHindi ? event.addressHi : event.addressEn;
  const description = isHindi ? event.descriptionHi : event.descriptionEn;

  return (
    <HeritageReveal
      className={`event-showcase event-showcase--${event.theme} ${
        isReversed ? 'is-reversed' : ''
      }`}
      delay={0.06}
    >
      <div className="event-showcase__media">
        <TiltFrame maxTilt={4}>
          <div className="event-arch">
            <img src={visual.image} alt={visual.alt} className="event-arch__img" loading="lazy" />
            <div className="event-arch__tint" aria-hidden="true" />
            <div className="event-arch__badge">
              <span className="event-arch__num">0{index + 1}</span>
              <Icon size={20} aria-hidden="true" />
            </div>
            {event.theme === 'haldi' && <div className="haldi-shimmer" aria-hidden="true" />}
          </div>
        </TiltFrame>
      </div>

      <div className="event-showcase__body">
        <span className="event-showcase__kicker">
          {date} &middot; {time}
        </span>

        <h3 className="event-showcase__title">{t.events.names[event.id]}</h3>

        <div className="event-showcase__rule" aria-hidden="true" />

        <div className="event-showcase__details">
          <div className="event-detail">
            <Calendar size={17} className="event-detail__icon" aria-hidden="true" />
            <span>{date}</span>
          </div>

          <div className="event-detail">
            <Clock size={17} className="event-detail__icon" aria-hidden="true" />
            <span>{time}</span>
          </div>

          <div className="event-detail">
            <MapPin size={17} className="event-detail__icon" aria-hidden="true" />
            <div>
              <strong>{venue}</strong>
              <p className="event-detail__address">{address}</p>
            </div>
          </div>
        </div>

        {description && <p className="event-showcase__note">{description}</p>}

        <div className="event-showcase__actions">
          {event.mapsUrl ? (
            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--royal"
            >
              {t.events.mapsButton}
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          ) : (
            <span className="event-card__maps-pending">
              <MapPin size={14} aria-hidden="true" />
              {t.events.mapsPending}
            </span>
          )}
        </div>
      </div>
    </HeritageReveal>
  );
}
