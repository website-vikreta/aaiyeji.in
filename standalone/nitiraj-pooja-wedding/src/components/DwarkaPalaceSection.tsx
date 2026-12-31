import React from 'react';
import { motion } from 'framer-motion';
import { InvitationContent, Language } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './DwarkaPalaceSection.module.css';

interface DwarkaPalaceSectionProps {
  lang: Language;
  content: InvitationContent['dwarkaChapter'];
}

/**
 * Section 3 — Botanical Editorial Chapter Prelude.
 * Bridges Radha–Krishna's blessings into the two-day wedding timeline
 * with consistent ivory, powder-blue, and royal-blue stationery elegance.
 */
export const DwarkaPalaceSection: React.FC<DwarkaPalaceSectionProps> = ({
  content,
}) => {
  return (
    <section
      id="dwarka-palace"
      className={styles.section}
      aria-label={content.heading}
    >
      <div className={`container ${styles.contentOverlay}`}>
        <motion.div
          className={styles.captionBlock}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <p className="editorial-eyebrow">{content.eyebrow}</p>
          <h2 className={`editorial-heading ${styles.heading}`}>{content.heading}</h2>
          <img
            src={MASTER_ASSETS.lotusDivider}
            alt=""
            aria-hidden="true"
            className={styles.divider}
          />
          <p className={styles.caption}>{content.caption}</p>
        </motion.div>
      </div>
    </section>
  );
};
