import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, ExternalLink, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import ArchDivider from './motion/ArchDivider';
import HeritageReveal from './motion/HeritageReveal';

export default function VenueSection({ language, t }) {
  const isHindi = language === 'hi';
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '8%']);

  return (
    <section className="section venue" id="venue" ref={sectionRef}>
      <motion.div className="venue__bg-wrap" style={{ y: bgY }}>
        <img
          src={WEDDING_DATA.heritageImage}
          alt="Man Mandir Palace facade at Gwalior Fort with turquoise and sandstone detailing"
          className="venue__bg"
          loading="lazy"
        />
      </motion.div>
      <div className="venue__overlay" aria-hidden="true" />
      <div className="venue__grid-lines" aria-hidden="true" />

      <div className="container">
        <HeritageReveal className="section-header">
          <span className="section-eyebrow">{t.venue.eyebrow}</span>
          <h2 className="section-title">{t.venue.heading}</h2>
          <p className="section-subtitle">{t.venue.subtitle}</p>
          <ArchDivider variant="light" />
          <div className="venue__city-pill">
            <Compass size={15} aria-hidden="true" />
            <span>{t.venue.cityLabel}</span>
          </div>
        </HeritageReveal>

        <div className="venue-grid">
          {WEDDING_DATA.venues.map((venue, idx) => (
            <HeritageReveal key={venue.id} delay={idx * 0.1}>
              <article className="venue-card">
                <div className="venue-card__header">
                  <span className="venue-card__tag">
                    {isHindi ? venue.eventsHi : venue.eventsEn}
                  </span>
                  <MapPin size={18} className="venue-card__pin" aria-hidden="true" />
                </div>

                <h3 className="venue-card__name">
                  {isHindi ? venue.nameHi : venue.nameEn}
                </h3>
                <p className="venue-card__address">
                  {isHindi ? venue.addressHi : venue.addressEn}
                </p>

                <div className="venue-card__footer">
                  {venue.mapsUrl ? (
                    <a
                      href={venue.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--royal"
                    >
                      {t.venue.openMaps}
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="venue-card__note">{t.venue.noMapsNote}</p>
                  )}
                </div>
              </article>
            </HeritageReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
