import { motion } from 'framer-motion';

const HERITAGE_EASE = [0.22, 1, 0.36, 1];

export default function HeritageReveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  duration = 0.72,
  amount = 0.2,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: HERITAGE_EASE }}
    >
      {children}
    </motion.div>
  );
}
