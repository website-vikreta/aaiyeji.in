import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { InvitationContent, Language } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './DivineStorySection.module.css';

interface DivineStorySectionProps {
  lang: Language;
  content: InvitationContent['divineBlessings'];
}

/**
 * Section 2 — Divine Blessings.
 * Dynamically adapts from a single-column vertical portrait flow on mobile
 * into a balanced 2-column editorial spread on desktop (Radha–Krishna artwork
 * on the left, blessing typography & lotus divider on the right).
 */
export const DivineStorySection: React.FC<DivineStorySectionProps> = ({
  lang,
  content,
}) => {
  const storyRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start'],
  });

  const artY = useTransform(scrollYProgress, [0, 1], [22, -22]);

  return (
    <section
      ref={storyRef}
      id="divine-blessings"
      className={styles.section}
      aria-label={content.heading}
    >
      <div className={styles.sunRays} aria-hidden="true" />

      <div className={`container ${styles.inner}`}>
        <motion.div className={styles.kadambaStage} style={{ y: artY }}>
          <div className={styles.daylightHalo} aria-hidden="true" />
          <img
            src={MASTER_ASSETS.kadambaRadhaKrishna}
            alt={
              lang === 'en'
                ? 'Radha and Krishna together beneath the flowering Kadamba tree'
                : 'कदंबवृक्षाखालील श्री राधा-कृष्ण'
            }
            className={styles.kadambaImg}
            loading="lazy"
          />
        </motion.div>

        <motion.div
          className={styles.copyCol}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={`editorial-eyebrow ${styles.eyebrow}`}>{content.eyebrow}</p>
          <h2 className="editorial-heading">{content.heading}</h2>

          <img
            src={MASTER_ASSETS.lotusDivider}
            alt=""
            aria-hidden="true"
            className={styles.lotusDivider}
          />

          <blockquote className={styles.verse}>{content.verse}</blockquote>
        </motion.div>
      </div>
    </section>
  );
};
