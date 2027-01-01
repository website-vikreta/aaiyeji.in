import React from 'react';
import { motion } from 'framer-motion';
import { InvitationContent, Language, WEDDING_CONFIG } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import { AnimatedPeacockFeather } from './AnimatedPeacockFeather';
import { AnimatedBansuri } from './AnimatedBansuri';
import styles from './ClosingScene.module.css';

interface ClosingSceneProps {
  lang: Language;
  content: InvitationContent['closing'];
}

/**
 * Section 8 — Krishna-Inspired Ivory & Royal-Blue Closing Composition.
 * Features peacock feather, Royal Blue couple names, Krishna's golden flute,
 * botanical divider, and subtle "Made with love by aaiyeji.in" credit.
 * (No language toggle — Marathi lives at / and English lives at /en.)
 */
export const ClosingScene: React.FC<ClosingSceneProps> = ({
  lang,
  content,
}) => {
  return (
    <footer id="divine-closing" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.closingBlock}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.18 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatedPeacockFeather
            delay={0.1}
            className={styles.closingFeather}
            alt={lang === 'en' ? 'Divine peacock feather' : 'दिव्य मोरपीस'}
          />

          <p className="editorial-eyebrow">{content.eyebrow}</p>
          <p className={styles.blessingMessage}>{content.blessingMessage}</p>

          <h2 className={styles.coupleNames}>{content.coupleNames}</h2>
          <p className={styles.dates}>{content.dates}</p>

          <AnimatedBansuri
            enterFrom="right"
            delay={0.16}
            musicalGlow={false}
            className={styles.closingFlute}
            alt={lang === 'en' ? "Krishna's divine flute" : 'श्रीकृष्णाची दिव्य बांसुरी'}
          />

          <img
            src={MASTER_ASSETS.lotusDivider}
            alt=""
            aria-hidden="true"
            className={styles.closingDivider}
          />
        </motion.div>

        <div className={styles.bottomStack}>
          <p className={styles.creditText}>
            Made with love by{' '}
            <a
              href={WEDDING_CONFIG.aaiyejiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              aaiyeji.in
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
