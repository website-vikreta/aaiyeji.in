import { motion } from 'framer-motion';

export default function ArchDivider({ variant = 'gold', className = '' }) {
  return (
    <div className={`arch-divider arch-divider--${variant} ${className}`} aria-hidden="true">
      <motion.svg
        viewBox="0 0 360 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="arch-divider__svg"
        initial={{ opacity: 0, scaleX: 0.8 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          d="M0 14H142M218 14H360"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <path
          d="M148 14C156 14 162 4 180 4C198 4 204 14 212 14C204 14 198 24 180 24C162 24 156 14 148 14Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M180 8L186 14L180 20L174 14L180 8Z" fill="currentColor" fillOpacity="0.85" />
        <circle cx="136" cy="14" r="2.2" fill="currentColor" fillOpacity="0.7" />
        <circle cx="224" cy="14" r="2.2" fill="currentColor" fillOpacity="0.7" />
      </motion.svg>
    </div>
  );
}
