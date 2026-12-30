import { WEDDING_DATA } from '../data/weddingData';
import EventCard from './EventCard';
import AmbientPetals from './motion/AmbientPetals';
import ArchDivider from './motion/ArchDivider';
import HeritageReveal from './motion/HeritageReveal';

export default function EventsSection({ language, t }) {
  return (
    <section className="section events" id="celebrations">
      <AmbientPetals variant="events" />

      <div className="container">
        <HeritageReveal className="section-header">
          <span className="section-eyebrow">{t.events.eyebrow}</span>
          <h2 className="section-title">{t.events.heading}</h2>
          <p className="section-subtitle">{t.events.subtitle}</p>
          <ArchDivider variant="gold" />
        </HeritageReveal>

        <div className="events-journey">
          {WEDDING_DATA.events.map((event, index) => (
            <EventCard
              key={event.id}
              event={event}
              index={index}
              language={language}
              t={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
