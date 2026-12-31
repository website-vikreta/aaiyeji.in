import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { InvitationContent, Language, WeddingDaySchedule } from '../data/content';
import { EventComposition } from './EventComposition';
import styles from './WeddingTimeline.module.css';

interface WeddingTimelineProps {
  lang: Language;
  content: InvitationContent['eventsSection'];
}

/**
 * Scroll-driven dynamic timeline track for a single wedding day.
 * Draws a live Royal-Blue -> Antique-Gold line smoothly as the user scrolls,
 * led by a glowing scroll-head orb.
 */
const DayTimelineFlow: React.FC<{
  day: WeddingDaySchedule;
  lang: Language;
}> = ({ day, lang }) => {
  const flowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: flowRef,
    offset: ['start 72%', 'end 62%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const orbTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <div ref={flowRef} className={styles.eventsFlow}>
      {/* Static faint powder-blue background rail */}
      <div className={styles.timelineTrack} aria-hidden="true">
        {/* Dynamic scroll-drawn Royal Blue -> Antique Gold active line */}
        <motion.div
          className={styles.timelineProgress}
          style={{ scaleY: smoothProgress }}
        />
        {/* Live glowing orb gliding along the drawing tip */}
        <motion.span
          className={styles.timelineOrb}
          style={{ top: orbTop }}
        />
      </div>

      {day.events.map((ev, idx) => (
        <EventComposition key={ev.id} event={ev} index={idx} lang={lang} />
      ))}
    </div>
  );
};

/**
 * Section 4 — Wedding Celebrations with Dynamic Scroll-Driven Royal-Blue Timeline.
 */
export const WeddingTimeline: React.FC<WeddingTimelineProps> = ({
  lang,
  content,
}) => {
  return (
    <section
      id="wedding-celebrations"
      className={styles.section}
      aria-label={content.heading}
    >
      <div className="container">
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.75 }}
        >
          <p className="editorial-eyebrow">{content.eyebrow}</p>
          <h2 className="editorial-heading">{content.heading}</h2>
          <p className={styles.venueSummary}>
            <MapPin size={15} strokeWidth={1.9} aria-hidden="true" />
            <span>{content.venueNote}</span>
          </p>
        </motion.header>

        <div className={styles.daysStack}>
          {content.days.map((day) => (
            <div key={day.id} className={styles.dayChapter}>
              <motion.div
                className={styles.dayHeader}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.75 }}
              >
                <span className={styles.dayBadge}>{day.dayBadge}</span>
                <h3 className={styles.dayDate}>{day.date}</h3>
                <span className={styles.dayWeekday}>{day.weekday}</span>
              </motion.div>

              <DayTimelineFlow day={day} lang={lang} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
