import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MASTER_ASSETS } from '../data/masterAssets';
import styles from './CinematicEnvironment.module.css';

/**
 * Tactile Cold-Press Watercolor Canvas Backdrop (Zero Yellow Outer Box Border).
 * The vertical flute & peacock-feather rails act as the sole natural border.
 */
export const CinematicEnvironment: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const featherScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <div className={styles.stage} aria-hidden="true">
      {/* 1. Cool Cold-Press Canvas Ice-White & Soft Periwinkle Base */}
      <div className={styles.canvasBase} />

      {/* 2. Subtle Periwinkle, Lavender & Blush Watercolor Washes */}
      <div className={styles.watercolourBlooms} />

      {/* 3. Delicate Cobalt & Gold Stationery Lattice */}
      <div className={styles.subtleLattice} />

      {/* 4. Perfectly Dead-Centered Ultra-Low-Opacity Peacock Feather Watermark */}
      <div className={styles.centeredFeatherStage}>
        <motion.img
          src={MASTER_ASSETS.peacockFeather}
          alt=""
          className={styles.centeredFeatherImg}
          style={{ scale: featherScale }}
        />
      </div>

      {/* 5. Tactile Cold-Press Watercolor Paper Stipple Texture */}
      <div className={styles.canvasGrain} />
    </div>
  );
};
