import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, MapPin } from 'lucide-react';
import { InvitationContent, Language } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './CoupleIntroduction.module.css';

interface CoupleIntroductionProps {
  lang: Language;
  content: InvitationContent['coupleIntro'];
}

/**
 * Section 1 — Open Borderless Couple Introduction directly on the cold-press canvas.
 * Accented with Vaijayanti Mala garland, Royal Kangan & Makara Kundal jewellery,
 * and Krishna Angarkha coat motif — zero white placard box.
 */
export const CoupleIntroduction: React.FC<CoupleIntroductionProps> = ({
  content,
}) => {
  return (
    <section
      id="couple-introduction"
      className={styles.section}
      aria-label={content.heading}
    >
      <div className="container">
        <motion.div
          className={styles.openSpread}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="editorial-eyebrow">{content.eyebrow}</p>
          <h2 className={`editorial-heading ${styles.heading}`}>{content.heading}</h2>

          <img
            src={MASTER_ASSETS.lotusDivider}
            alt=""
            aria-hidden="true"
            className={styles.lotusDivider}
          />

          <div className={styles.namesPair}>
            <p className={styles.fullName}>{content.groomFullName}</p>
            <span className={styles.ampSymbol} aria-hidden="true">&amp;</span>
            <p className={styles.fullName}>{content.brideFullName}</p>
          </div>

          <div className={styles.metaBar}>
            <p className={styles.metaItem}>
              <CalendarDays size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>{content.dates}</span>
            </p>
            <span className={styles.metaSep} aria-hidden="true" />
            <p className={styles.metaItem}>
              <MapPin size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>{content.locationLine}</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
