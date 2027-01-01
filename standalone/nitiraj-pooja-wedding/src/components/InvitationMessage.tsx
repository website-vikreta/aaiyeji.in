import React from 'react';
import { motion } from 'framer-motion';
import { InvitationContent } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './InvitationMessage.module.css';

interface InvitationMessageProps {
  content: InvitationContent['familyInvitation'];
}

/**
 * Section 5 — Open Borderless Family Invitation Spread.
 * Framed directly on the cold-press watercolor canvas with a Vaijayanti mala
 * festoon above and symmetric royal peacocks flanking the host families.
 */
export const InvitationMessage: React.FC<InvitationMessageProps> = ({ content }) => {
  return (
    <section
      id="family-invitation"
      className={styles.section}
      aria-label={content.hostsLabel}
    >
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.spread}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="editorial-eyebrow">{content.eyebrow}</p>

          <p className={styles.paragraph}>{content.paragraph}</p>

          <img
            src={MASTER_ASSETS.lotusDivider}
            alt=""
            aria-hidden="true"
            className={styles.divider}
          />

          <div className={styles.hostsBlock}>
            <p className={styles.hostsLabel}>{content.hostsLabel}</p>
            <p className={styles.familiesLine}>
              <span>{content.brideFamily}</span>
              <span className={styles.dot} aria-hidden="true">•</span>
              <span>{content.groomFamily}</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
