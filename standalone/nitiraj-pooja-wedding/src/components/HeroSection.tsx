import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { InvitationContent, Language } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import { ScratchDateCard } from './ScratchDateCard';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  lang: Language;
  content: InvitationContent['opening'];
}

/**
 * Hero Section — The Divine Union of Two Hands.
 * Symmetric inward botanical watercolour corners, Ganesh emblem,
 * hand-painted Krishna & Bride watercolor hands centerpiece, Royal Blue
 * couple typography, and interactive scratch-card date reveal.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ lang, content }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const handsScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);
  const handsY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <section
      ref={heroRef}
      id="divine-opening"
      className={styles.hero}
      aria-label={`${content.groomName} ${content.conjunction} ${content.brideName}`}
    >
      {/* Symmetric Inward Botanical Watercolour Corners (both point cleanly inward) */}
      <motion.div
        className={`${styles.floralWrap} ${styles.floralTopLeft}`}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 0.92, scale: 1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <img src={MASTER_ASSETS.floralCorner} alt="" className={styles.floralImg} />
      </motion.div>

      <motion.div
        className={`${styles.floralWrap} ${styles.floralTopRight}`}
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 0.92, scale: 1 }}
        transition={{ duration: 0.95, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <img
          src={MASTER_ASSETS.floralCorner}
          alt=""
          className={`${styles.floralImg} ${styles.floralMirror}`}
        />
      </motion.div>

      <div className={`container ${styles.heroInner}`}>
        {/* 1. Sacred Invocation */}
        <motion.div
          className={styles.invocationBlock}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08 }}
        >
          <p className={styles.mantra}>{content.ganeshMantra}</p>
          <p className={styles.leadLine}>{content.invitationLead}</p>
        </motion.div>

        {/* 2. Dominant Central Watercolor Artwork: Krishna & Bride Holding Hands */}
        <motion.div
          className={styles.handsShowcase}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ scale: handsScale, y: handsY }}
        >
          <div className={styles.powderBlueMedallion} aria-hidden="true" />
          <img
            src={MASTER_ASSETS.joinedHands}
            alt={
              lang === 'en'
                ? "Hand-painted watercolor illustration of Lord Krishna's blue hand holding the bride's mehendi-decorated hand with peacock feather and flowers"
                : 'श्रीकृष्णाचा निळा हस्त आणि वधूचा मेहंदीने सजलेला हस्त, मोरपीस व पुष्पसजावटीसह'
            }
            className={styles.handsImg}
            fetchPriority="high"
            loading="eager"
          />
        </motion.div>

        {/* 3. Prominent Royal Blue Couple Names & Interactive Scratch-Card Date Reveal */}
        <motion.div
          className={styles.namesBlock}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className={styles.coupleNames}>
            <span className={styles.nameLine}>{content.groomName}</span>
            <span className={styles.conjunction}>{content.conjunction}</span>
            <span className={styles.nameLine}>{content.brideName}</span>
          </h1>

          <img
            src={MASTER_ASSETS.lotusDivider}
            alt=""
            aria-hidden="true"
            className={styles.heroLotusDivider}
          />

          <ScratchDateCard dates={content.dates} lang={lang} />

          <a href="#couple-introduction" className={styles.scrollCue}>
            <span className={styles.scrollText}>{content.scrollPrompt}</span>
            <ChevronDown
              size={18}
              strokeWidth={2}
              className={styles.scrollArrow}
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
