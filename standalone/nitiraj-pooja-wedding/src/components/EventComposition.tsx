import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';
import { EventId, Language, WeddingEventItem } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import { AnimatedBansuri } from './AnimatedBansuri';
import styles from './EventComposition.module.css';

interface EventCompositionProps {
  event: WeddingEventItem;
  index: number;
  lang: Language;
}

const EVENT_ALT: Record<EventId, { mr: string; en: string }> = {
  engagement: {
    mr: 'साखरपुडा — सुवर्ण अंगठ्या आणि कमळ पुष्पसजावट',
    en: 'Engagement — antique gold rings on a lotus blossom',
  },
  haldi: {
    mr: 'हळद — पितळी उरळी, हळद आणि झेंडूची फुले',
    en: 'Haldi — brass urli with turmeric paste and marigolds',
  },
  sangeet: {
    mr: 'संगीत सोहळा — श्रीकृष्णाची सुवर्ण बांसुरी',
    en: "Sangeet — Lord Krishna's ornate golden flute",
  },
  vadic: {
    mr: 'वैदिक विवाह — पारंपरिक पुष्पमंडप आणि पवित्र होमकुंड',
    en: 'Vedic Wedding Ceremony — sacred floral mandap and holy fire',
  },
  reception: {
    mr: 'स्वागत समारंभ — दीपमाळांनी उजळलेला शाही राजवाडा झरोका',
    en: 'Reception — illuminated royal sandstone palace gateway',
  },
};

/**
 * Individual stationery event card with clean frameless watercolor ceremony
 * artwork (zero circular crop/ring) connected to the dynamic vertical timeline.
 */
export const EventComposition: React.FC<EventCompositionProps> = ({
  event,
  index,
  lang,
}) => {
  const isFlipped = index % 2 === 1;
  const isSangeet = event.id === 'sangeet';
  const alt = lang === 'en' ? EVENT_ALT[event.id].en : EVENT_ALT[event.id].mr;

  return (
    <article className={`${styles.row} ${isFlipped ? styles.flipped : ''}`}>
      {/* Animated Royal-Blue & Antique-Gold Timeline Node */}
      <motion.span
        className={styles.timelineMarker}
        initial={{ scale: 0.65, opacity: 0.4 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <span className={styles.markerDot} />
      </motion.span>

      <motion.div
        className={styles.eventCard}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.18 }}
        transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Clean Frameless Actual Illustration — zero circular container */}
        <div className={styles.visualCol}>
          {isSangeet ? (
            <AnimatedBansuri
              enterFrom="left"
              delay={0.1}
              musicalGlow={false}
              className={styles.sangeetFlute}
              alt={alt}
            />
          ) : (
            <img
              src={MASTER_ASSETS.events[event.id]}
              alt={alt}
              className={styles.artImg}
              loading="lazy"
            />
          )}
        </div>

        <div className={styles.copyCol}>
          <h4 className={styles.title}>{event.title}</h4>

          <div className={styles.metaRow}>
            <span className={styles.timePill}>
              <Clock size={14} strokeWidth={2} aria-hidden="true" />
              <span>{event.time}</span>
            </span>
            <span className={styles.dateText}>{event.dateLabel}</span>
          </div>

          <p className={styles.description}>{event.description}</p>

          <p className={styles.venueLine}>
            <MapPin size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>{event.venue}</span>
          </p>
        </div>
      </motion.div>
    </article>
  );
};
