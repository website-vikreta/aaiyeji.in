import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import ArchDivider from './motion/ArchDivider';

const EASE = [0.22, 1, 0.36, 1];

export default function Hero({ t }) {
  return (
    <section id="home" className="hero hero--3d">
      <motion.div
        className="hero__frame"
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.35, ease: EASE }}
      >
        <span className="corner corner--tl" aria-hidden="true" />
        <span className="corner corner--tr" aria-hidden="true" />
        <span className="corner corner--bl" aria-hidden="true" />
        <span className="corner corner--br" aria-hidden="true" />

        <motion.p
          className="hero__tag"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
        >
          {t.hero.themeTag}
        </motion.p>

        <motion.p
          className="hero__blessings"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: EASE }}
        >
          {t.hero.blessings}
        </motion.p>

        <motion.p
          className="hero__together"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8, ease: EASE }}
        >
          {t.hero.together}
        </motion.p>

        <motion.h1
          className="hero__names"
          initial={{ opacity: 0, y: 18, letterSpacing: '0.16em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.07em' }}
          transition={{ duration: 1.0, delay: 0.9, ease: EASE }}
        >
          <span>SAKSHI</span>
          <span className="hero__amp">&amp;</span>
          <span>NIKHIL</span>
        </motion.h1>

        <motion.p
          className="hero__invite"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
        >
          {t.hero.inviteLine}
        </motion.p>

        <ArchDivider variant="light" />

        <motion.div
          className="hero__meta"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 1.25, ease: EASE }}
        >
          <span className="hero__date">{t.hero.date}</span>
          <span className="hero__location">{t.hero.location}</span>
        </motion.div>

        <motion.a
          href="#welcome"
          className="btn btn--royal"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4, ease: EASE }}
        >
          {t.hero.cta}
          <ChevronDown size={16} aria-hidden="true" />
        </motion.a>
      </motion.div>
    </section>
  );
}
