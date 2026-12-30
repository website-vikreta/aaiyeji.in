import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Scroll-linked vertical parallax layer (GPU-only translateY & optional scale).
 */
export function ParallaxLayer({ children, className = '', offset = 28, scaleFrom = 1, scaleTo = 1 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [scaleFrom, 1, scaleTo]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Intentional mask reveal (arch, curtain, rise, or soft fade).
 */
export function MaskReveal({
  children,
  className = '',
  mode = 'rise',
  delay = 0,
  duration = 0.95,
}) {
  const variants = {
    rise: {
      hidden: { opacity: 0, y: 28 },
      visible: { opacity: 1, y: 0 },
    },
    arch: {
      hidden: { opacity: 0, clipPath: 'inset(18% 12% 0% 12% round 50% 50% 0 0)', y: 20 },
      visible: { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 0% 0% 0 0)', y: 0 },
    },
    curtain: {
      hidden: { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' },
      visible: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.93 },
      visible: { opacity: 1, scale: 1 },
    },
    left: {
      hidden: { opacity: 0, x: -32 },
      visible: { opacity: 1, x: 0 },
    },
    right: {
      hidden: { opacity: 0, x: 32 },
      visible: { opacity: 1, x: 0 },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      variants={variants[mode] || variants.rise}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated antique-gold hairline ornament dividing royal scenes.
 */
export function RoyalOrnamentRule({ tone = 'gold', className = '' }) {
  return (
    <motion.div
      className={`gf-rule gf-rule--${tone} ${className}`}
      aria-hidden="true"
      initial={{ opacity: 0, scaleX: 0.65 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="gf-rule__line" />
      <span className="gf-rule__diamond" />
      <span className="gf-rule__line" />
    </motion.div>
  );
}
