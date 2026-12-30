import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import ArchDivider from './motion/ArchDivider';
import HeritageReveal from './motion/HeritageReveal';

export default function WelcomeSection({ t }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);

  return (
    <section className="section courtyard" id="welcome" ref={sectionRef}>
      <motion.div className="courtyard__bg-wrap" style={{ y: bgY }}>
        <img
          src={WEDDING_DATA.courtyardImage}
          alt="Royal Indian palace courtyard illuminated with diyas and marigold flowers"
          className="courtyard__bg"
          loading="lazy"
        />
      </motion.div>
      <div className="courtyard__overlay" aria-hidden="true" />

      <div className="container courtyard__inner">
        <HeritageReveal className="courtyard__frame">
          <div className="courtyard__arch-cap" aria-hidden="true" />
          <span className="corner corner--tl" aria-hidden="true" />
          <span className="corner corner--tr" aria-hidden="true" />
          <span className="corner corner--bl" aria-hidden="true" />
          <span className="corner corner--br" aria-hidden="true" />

          <span className="section-eyebrow">{t.welcome.eyebrow}</span>
          <h2 className="section-title">{t.welcome.heading}</h2>

          <ArchDivider variant="gold" />

          <p className="courtyard__message">{t.welcome.message}</p>

          <div className="families-grid">
            <HeritageReveal delay={0.12} className="family-block">
              <p className="family-block__label">{t.welcome.bridesFamilyLabel}</p>
              <p className="family-block__names">{t.welcome.bridesParents}</p>
            </HeritageReveal>

            <div className="families-divider" aria-hidden="true">
              <span />
            </div>

            <HeritageReveal delay={0.22} className="family-block">
              <p className="family-block__label">{t.welcome.groomsFamilyLabel}</p>
              <p className="family-block__names">{t.welcome.groomsParents}</p>
            </HeritageReveal>
          </div>
        </HeritageReveal>
      </div>
    </section>
  );
}
