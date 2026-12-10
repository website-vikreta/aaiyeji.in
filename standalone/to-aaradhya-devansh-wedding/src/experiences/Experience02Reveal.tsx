import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';
import { RoyalImage } from '../components/RoyalImage';

export function Experience02Reveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const brideY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const groomY = useTransform(scrollYProgress, [0, 1], [-26, 28]);
  const spineScaleY = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);

  const { bride, groom, unionQuote } = weddingConfig.couple;

  return (
    <section
      id="reveal"
      ref={sectionRef}
      style={{
        position: 'relative',
        padding: 'clamp(5rem, 10vw, 8.5rem) 0',
        background:
          'linear-gradient(180deg, #061217 0%, #091B22 48%, #070B0E 100%)',
        overflow: 'hidden',
      }}
    >
      <div className="royal-container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Quiet Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '1rem',
            marginBottom: 'clamp(3rem, 6vw, 4.5rem)',
            borderBottom: '1px solid rgba(200,169,106,0.18)',
            paddingBottom: '2rem',
          }}
        >
          <p
            className="font-sans"
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.28em',
              color: '#C8A96A',
              textTransform: 'uppercase',
            }}
          >
            I · The Couple
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '1.25rem',
            }}
          >
            <h2
              className="font-editorial"
              style={{
                fontSize: 'clamp(2rem, 4.4vw, 3.4rem)',
                fontWeight: 400,
                lineHeight: 1.08,
                color: '#F4EFE6',
              }}
            >
              {bride.firstName} &amp; {groom.firstName}
            </h2>
            <p
              className="font-editorial"
              style={{
                fontSize: 'clamp(1.05rem, 1.7vw, 1.22rem)',
                fontStyle: 'italic',
                color: '#9A958C',
                maxWidth: 460,
              }}
            >
              “{unionQuote}”
            </p>
          </div>
        </motion.div>

        {/* Clean Asymmetric Two-Portrait Editorial Spread with Scroll-Drawn Spine */}
        <div className="reveal-grid" style={{ position: 'relative' }}>
          <motion.div
            aria-hidden="true"
            className="reveal-spine"
            style={{
              position: 'absolute',
              left: '50%',
              top: '2rem',
              bottom: '2rem',
              width: 1,
              background: 'linear-gradient(to bottom, transparent, rgba(200,169,106,0.45), transparent)',
              scaleY: spineScaleY,
              transformOrigin: 'top center',
              willChange: 'transform',
            }}
          />
          {/* Bride */}
          <motion.article
            style={{ y: brideY, willChange: 'transform' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="royal-border"
              style={{
                padding: '0.5rem',
                background: 'rgba(7,14,18,0.65)',
                marginBottom: '1.5rem',
              }}
            >
              <RoyalImage
                src={bride.portrait}
                alt={`${bride.fullName} Portrait`}
                accentColor="#0D262E"
                label={bride.firstName}
                style={{ aspectRatio: '3 / 4', width: '100%' }}
              />
            </div>

            <div>
              <span
                className="font-sans"
                style={{
                  display: 'block',
                  fontSize: '0.68rem',
                  letterSpacing: '0.24em',
                  color: '#C8A96A',
                  textTransform: 'uppercase',
                  marginBottom: '0.4rem',
                }}
              >
                The Bride · {bride.city}
              </span>
              <h3
                className="font-editorial"
                style={{
                  fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)',
                  fontWeight: 500,
                  color: '#F4EFE6',
                  marginBottom: '0.4rem',
                }}
              >
                {bride.fullName}
              </h3>
              <p
                className="font-sans"
                style={{
                  fontSize: '0.8rem',
                  color: '#9A958C',
                  marginBottom: '0.75rem',
                }}
              >
                {bride.lineage}
              </p>
              <p
                className="font-editorial"
                style={{
                  fontSize: '1.1rem',
                  fontStyle: 'italic',
                  color: '#DCD4C6',
                  lineHeight: 1.65,
                }}
              >
                {bride.tribute}
              </p>
            </div>
          </motion.article>

          {/* Groom */}
          <motion.article
            style={{ y: groomY, willChange: 'transform' }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="royal-border"
              style={{
                padding: '0.5rem',
                background: 'rgba(7,14,18,0.65)',
                marginBottom: '1.5rem',
              }}
            >
              <RoyalImage
                src={groom.portrait}
                alt={`${groom.fullName} Portrait`}
                accentColor="#0D262E"
                label={groom.firstName}
                style={{ aspectRatio: '3 / 4', width: '100%' }}
              />
            </div>

            <div>
              <span
                className="font-sans"
                style={{
                  display: 'block',
                  fontSize: '0.68rem',
                  letterSpacing: '0.24em',
                  color: '#C8A96A',
                  textTransform: 'uppercase',
                  marginBottom: '0.4rem',
                }}
              >
                The Groom · {groom.city}
              </span>
              <h3
                className="font-editorial"
                style={{
                  fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)',
                  fontWeight: 500,
                  color: '#F4EFE6',
                  marginBottom: '0.4rem',
                }}
              >
                {groom.fullName}
              </h3>
              <p
                className="font-sans"
                style={{
                  fontSize: '0.8rem',
                  color: '#9A958C',
                  marginBottom: '0.75rem',
                }}
              >
                {groom.lineage}
              </p>
              <p
                className="font-editorial"
                style={{
                  fontSize: '1.1rem',
                  fontStyle: 'italic',
                  color: '#DCD4C6',
                  lineHeight: 1.65,
                }}
              >
                {groom.tribute}
              </p>
            </div>
          </motion.article>
        </div>
      </div>

      <style>{`
        .reveal-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.25rem;
          align-items: start;
        }
        .reveal-spine {
          display: none;
        }
        @media (min-width: 860px) {
          .reveal-grid {
            grid-template-columns: 1fr 1fr;
            gap: clamp(3rem, 6vw, 6rem);
          }
          .reveal-spine {
            display: block;
          }
        }
      `}</style>
    </section>
  );
}
