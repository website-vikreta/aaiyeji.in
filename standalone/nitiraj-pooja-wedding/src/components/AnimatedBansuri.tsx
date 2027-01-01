import React from 'react';
import { motion } from 'framer-motion';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './AnimatedBansuri.module.css';

interface AnimatedBansuriProps {
  /** Side from which the flute glides diagonally into view */
  enterFrom?: 'left' | 'right';
  delay?: number;
  immediate?: boolean;
  /** Emit delicate rising golden sound-motes (ideal for Sangeet & Finale) */
  musicalGlow?: boolean;
  className?: string;
  alt?: string;
}

const SOUND_MOTES = [
  { left: '34%', bottom: '46%', nx: '-18px', delay: '0s', size: 5 },
  { left: '44%', bottom: '52%', nx: '14px', delay: '1.1s', size: 4 },
  { left: '53%', bottom: '56%', nx: '-10px', delay: '2.2s', size: 6 },
  { left: '62%', bottom: '60%', nx: '22px', delay: '0.6s', size: 4.5 },
  { left: '72%', bottom: '52%', nx: '16px', delay: '1.8s', size: 5 },
];

/**
 * Independent animated Krishna Bansuri (Flute) module.
 * Enters diagonally with restrained central-axis float and optional
 * glowing golden acoustic motes.
 */
export const AnimatedBansuri: React.FC<AnimatedBansuriProps> = ({
  enterFrom = 'left',
  delay = 0.25,
  immediate = false,
  musicalGlow = false,
  className = '',
  alt = '',
}) => {
  const startX = enterFrom === 'left' ? -56 : 56;
  const startRot = enterFrom === 'left' ? -7 : 7;

  const motionProps = immediate
    ? {
        initial: { opacity: 0, x: startX, y: 20, rotate: startRot, scale: 0.94 },
        animate: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 },
      }
    : {
        initial: { opacity: 0, x: startX, y: 20, rotate: startRot, scale: 0.94 },
        whileInView: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 },
        viewport: { once: false, amount: 0.2 },
      };

  return (
    <motion.div
      className={`${styles.wrapper} ${className}`}
      {...motionProps}
      transition={{ duration: 1.25, delay, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={alt === ''}
    >
      <div className={styles.floatBody}>
        <img
          src={MASTER_ASSETS.krishnaFlute}
          alt={alt}
          className={styles.fluteImg}
          loading={immediate ? 'eager' : 'lazy'}
        />

        {musicalGlow && (
          <div className={styles.motesLayer} aria-hidden="true">
            {SOUND_MOTES.map((m, idx) => (
              <span
                key={idx}
                className={styles.mote}
                style={
                  {
                    left: m.left,
                    bottom: m.bottom,
                    width: `${m.size}px`,
                    height: `${m.size}px`,
                    animationDelay: m.delay,
                    '--nx': m.nx,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};
