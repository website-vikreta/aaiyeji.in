import React from 'react';
import { motion } from 'framer-motion';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './AnimatedPeacockFeather.module.css';

interface AnimatedPeacockFeatherProps {
  /** Entry delay in seconds */
  delay?: number;
  /** Flip horizontally for mirrored compositions */
  flip?: boolean;
  /** Subtle iridescent brightness shimmer strictly on feather pixels */
  withSheen?: boolean;
  /** Trigger immediately on mount (Hero) or when scrolled into view */
  immediate?: boolean;
  className?: string;
  alt?: string;
}

/**
 * Independent signature Peacock Feather module.
 * Enters softly into the viewport, anchors around its quill tip,
 * sways with natural pendular motion, and shimmers strictly across the
 * feather's own alpha pixels (zero rectangular overlay artifacts).
 */
export const AnimatedPeacockFeather: React.FC<AnimatedPeacockFeatherProps> = ({
  delay = 0.15,
  flip = false,
  withSheen = true,
  immediate = false,
  className = '',
  alt = '',
}) => {
  const entranceProps = immediate
    ? {
        initial: { opacity: 0, y: 20, rotate: flip ? 8 : -8, scale: 0.94 },
        animate: { opacity: 1, y: 0, rotate: 0, scale: 1 },
      }
    : {
        initial: { opacity: 0, y: 18, rotate: flip ? 7 : -7, scale: 0.95 },
        whileInView: { opacity: 1, y: 0, rotate: 0, scale: 1 },
        viewport: { once: false, amount: 0.15 },
      };

  return (
    <motion.div
      className={`${styles.wrapper} ${className}`}
      {...entranceProps}
      transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={alt === ''}
    >
      <div className={`${styles.swayAnchor} ${flip ? styles.flipped : ''}`}>
        <img
          src={MASTER_ASSETS.peacockFeather}
          alt={alt}
          className={`${styles.featherImg} ${withSheen ? styles.iridescentGlow : ''}`}
          loading={immediate ? 'eager' : 'lazy'}
        />
      </div>
    </motion.div>
  );
};
