import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { InvitationContent, Language } from '../data/content';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './PeacockBlossomLanding.module.css';

interface PeacockBlossomLandingProps {
  lang: Language;
  content: InvitationContent['opening'];
  familiesLine: string;
  venueShort: string;
  onStartOpening: () => void;
  onOpened: () => void;
}

/**
 * Cold-Press Canvas Peacock Feather Opening Cover.
 * Features an expansive low-opacity watercolor joined-hands backdrop,
 * 4-corner symmetric botanical framing, antique-gold stationery border,
 * central clickable peacock feather (5 solid curtain-parting pieces),
 * lotus botanical divider, cobalt couple calligraphy, and minimal family & venue line.
 */
export const PeacockBlossomLanding: React.FC<PeacockBlossomLandingProps> = ({
  lang,
  content,
  familiesLine,
  venueShort,
  onStartOpening,
  onOpened,
}) => {
  const [phase, setPhase] = useState<'idle' | 'opening'>('idle');

  useEffect(() => {
    if (phase === 'idle') {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0, behavior: 'auto' });
      return () => {
        document.body.style.overflow = prev;
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [phase]);

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    onStartOpening();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      onOpened();
    }, prefersReduced ? 360 : 1240);
  };

  const krishnaLine = lang === 'mr' ? 'श्री राधे कृष्ण' : 'Shree Radhe Krishna';
  const ariaPrompt =
    lang === 'mr'
      ? 'विवाह निमंत्रण उघडण्यासाठी मोरपीसावर क्लिक करा'
      : 'Open wedding invitation';

  return (
    <motion.div
      className={`${styles.overlay} ${phase === 'opening' ? styles.overlayOpening : ''}`}
      initial={{ opacity: 1 }}
      animate={phase === 'opening' ? { opacity: 0 } : { opacity: 1 }}
      transition={{
        duration: 0.62,
        delay: phase === 'opening' ? 0.52 : 0,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={handleOpen}
      role="dialog"
      aria-modal="true"
      aria-label={ariaPrompt}
    >
      {/* Matching Cold-Press Canvas Surface */}
      <div className={styles.coverBackdrop} aria-hidden="true" />
      <div className={styles.coverLattice} aria-hidden="true" />
      <div className={styles.coverGrain} aria-hidden="true" />

      {/* Expansive Watercolor Joined-Hands Background Element */}
      <motion.div
        className={styles.coverHandsBg}
        animate={phase === 'opening' ? { scale: 1.04, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <img
          src={MASTER_ASSETS.joinedHands}
          alt=""
          className={styles.coverHandsImg}
        />
      </motion.div>

      {/* 4-Corner Symmetric Inward Botanical Florals */}
      <img
        src={MASTER_ASSETS.floralCorner}
        alt=""
        aria-hidden="true"
        className={`${styles.cornerFloral} ${styles.cornerTL}`}
      />
      <img
        src={MASTER_ASSETS.floralCorner}
        alt=""
        aria-hidden="true"
        className={`${styles.cornerFloral} ${styles.cornerTR}`}
      />
      <img
        src={MASTER_ASSETS.floralCorner}
        alt=""
        aria-hidden="true"
        className={`${styles.cornerFloral} ${styles.cornerBottom} ${styles.cornerBL}`}
      />
      <img
        src={MASTER_ASSETS.floralCorner}
        alt=""
        aria-hidden="true"
        className={`${styles.cornerFloral} ${styles.cornerBottom} ${styles.cornerBR}`}
      />

      <div className={styles.content}>
        {/* Upper Invocation */}
        <motion.div
          className={styles.topCopy}
          animate={phase === 'opening' ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={styles.mantra}>{content.ganeshMantra}</p>
          <p className={styles.krishnaTag}>{krishnaLine}</p>
        </motion.div>

        {/* Central Peacock Feather -> 5 Solid Dissected Curtain-Parting Parts */}
        <div className={styles.featherStage}>
          {phase === 'opening' && (
            <div className={styles.dissectLayer} aria-hidden="true">
              <motion.img
                src={MASTER_ASSETS.featherParts.leftWing}
                alt=""
                className={`${styles.partImg} ${styles.partLeftWing}`}
                initial={{ x: 0, y: 0, rotate: 0, scale: 0.96, opacity: 0 }}
                animate={{
                  x: '-42vw',
                  y: '-10vh',
                  rotate: -22,
                  scale: 1.12,
                  opacity: [0, 1, 0.92, 0],
                }}
                transition={{
                  duration: 1.18,
                  times: [0, 0.14, 0.68, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              <motion.img
                src={MASTER_ASSETS.featherParts.rightWing}
                alt=""
                className={`${styles.partImg} ${styles.partRightWing}`}
                initial={{ x: 0, y: 0, rotate: 0, scale: 0.96, opacity: 0 }}
                animate={{
                  x: '42vw',
                  y: '-8vh',
                  rotate: 22,
                  scale: 1.12,
                  opacity: [0, 1, 0.92, 0],
                }}
                transition={{
                  duration: 1.18,
                  times: [0, 0.14, 0.68, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              <motion.img
                src={MASTER_ASSETS.featherParts.fullEye}
                alt=""
                className={`${styles.partImg} ${styles.partFullEye}`}
                initial={{ x: 0, y: 0, scale: 0.94, opacity: 0 }}
                animate={{
                  x: '2vw',
                  y: '-34vh',
                  scale: [0.94, 1.06, 0.84],
                  opacity: [0, 1, 0.9, 0],
                }}
                transition={{
                  duration: 1.16,
                  times: [0, 0.16, 0.68, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              <motion.img
                src={MASTER_ASSETS.featherParts.bottomStemWing}
                alt=""
                className={`${styles.partImg} ${styles.partBottomStem}`}
                initial={{ x: 0, y: 0, rotate: 0, scale: 0.96, opacity: 0 }}
                animate={{
                  x: '-18vw',
                  y: '34vh',
                  rotate: -14,
                  scale: 1.08,
                  opacity: [0, 1, 0.9, 0],
                }}
                transition={{
                  duration: 1.18,
                  times: [0, 0.14, 0.68, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              <motion.img
                src={MASTER_ASSETS.featherParts.quillStem}
                alt=""
                className={`${styles.partImg} ${styles.partQuillStem}`}
                initial={{ x: 0, y: 0, rotate: 8, scale: 0.92, opacity: 0 }}
                animate={{
                  x: '20vw',
                  y: '32vh',
                  rotate: 26,
                  scale: 1.06,
                  opacity: [0, 0.95, 0.85, 0],
                }}
                transition={{
                  duration: 1.18,
                  times: [0, 0.14, 0.68, 1],
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
          )}

          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleOpen();
            }}
            className={styles.featherButton}
            aria-label={ariaPrompt}
            animate={
              phase === 'opening'
                ? { scale: 1.04, opacity: 0 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            whileHover={phase === 'idle' ? { scale: 1.035 } : undefined}
            whileTap={phase === 'idle' ? { scale: 0.98 } : undefined}
          >
            <span className={styles.haloOuter} aria-hidden="true" />
            <span className={styles.eyePulseRing} aria-hidden="true" />
            <img
              src={MASTER_ASSETS.peacockFeather}
              alt={lang === 'mr' ? 'दिव्य मोरपीस' : 'Divine Peacock Feather'}
              className={styles.centerFeatherImg}
              fetchPriority="high"
            />
          </motion.button>
        </div>

        {/* Lower Cobalt Calligraphy, Lotus Divider & Minimal Family/Venue Footer */}
        <motion.div
          className={styles.bottomCopy}
          animate={phase === 'opening' ? { opacity: 0, y: 18 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src={MASTER_ASSETS.lotusDivider}
            alt=""
            aria-hidden="true"
            className={styles.lotusDivider}
          />

          <p className={styles.coupleTitle}>
            <span className={styles.namePart}>{content.groomName}</span>
            <span className={styles.conj}>{content.conjunction}</span>
            <span className={styles.namePart}>{content.brideName}</span>
          </p>

          <p className={styles.datesSub}>{content.dates}</p>

          <div className={styles.metaRule} aria-hidden="true" />

          <p className={styles.venueHostLine}>
            <span>{venueShort}</span>
            <span className={styles.sepDot} aria-hidden="true">·</span>
            <span>{familiesLine}</span>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};
