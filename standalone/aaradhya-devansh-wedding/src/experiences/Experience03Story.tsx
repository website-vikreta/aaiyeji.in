import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { RoyalImage } from '../components/RoyalImage';

export function Experience03Story() {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapters = weddingConfig.story;
  const active = chapters[activeIndex];

  return (
    <section
      id="story"
      style={{
        position: 'relative',
        padding: 'clamp(5.5rem, 11vw, 9.5rem) 0',
        background: 'linear-gradient(180deg, #060B10 0%, #07151E 50%, #060B10 100%)',
        borderTop: '1px solid rgba(110,212,222,0.12)',
        overflow: 'hidden',
      }}
    >
      <div className="royal-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1.5rem',
            marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
          }}
        >
          <div>
            <p
              className="font-sans"
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.28em',
                color: '#C8A96A',
                textTransform: 'uppercase',
                marginBottom: '0.85rem',
              }}
            >
              II · The Story
            </p>
            <h2
              className="font-editorial"
              style={{
                fontSize: 'clamp(2.1rem, 4.6vw, 3.6rem)',
                fontWeight: 400,
                lineHeight: 1.1,
                color: '#F5EFE6',
              }}
            >
              Written Across Seasons &amp; Courtyards
            </h2>
          </div>

          <p
            className="font-editorial"
            style={{
              fontSize: '1.1rem',
              fontStyle: 'italic',
              color: '#B8AE9F',
              maxWidth: 380,
            }}
          >
            Select each chapter to unveil how two worlds converged into one celebration.
          </p>
        </motion.div>

        {/* Interactive Chapter Stage */}
        <div className="story-stage">
          {/* Left: Interactive Chapter Timeline */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {chapters.map((ch, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '1.5rem 1.75rem',
                    background: isSelected
                      ? 'linear-gradient(135deg, rgba(42,8,16,0.72) 0%, rgba(18,11,13,0.92) 100%)'
                      : 'rgba(16,11,12,0.5)',
                    border: isSelected
                      ? '1px solid rgba(212,175,55,0.5)'
                      : '1px solid rgba(212,175,55,0.14)',
                    cursor: 'pointer',
                    position: 'relative',
                    transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.55rem',
                    }}
                  >
                    <span
                      className="font-display"
                      style={{
                        fontSize: '0.68rem',
                        letterSpacing: '0.26em',
                        color: isSelected ? '#E5C158' : '#85653B',
                        textTransform: 'uppercase',
                      }}
                    >
                      {ch.chapter} · {ch.year}
                    </span>
                    <ArrowRight
                      size={15}
                      color={isSelected ? '#D4AF37' : 'rgba(212,175,55,0.28)'}
                      style={{
                        transform: isSelected ? 'translateX(4px)' : 'none',
                        transition: 'transform 0.35s ease',
                      }}
                    />
                  </div>

                  <h3
                    className="font-editorial"
                    style={{
                      fontSize: 'clamp(1.35rem, 2.2vw, 1.7rem)',
                      fontWeight: 500,
                      color: isSelected ? '#F5EFE6' : '#B8AE9F',
                      lineHeight: 1.25,
                    }}
                  >
                    {ch.title}
                  </h3>

                  {isSelected && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.45 }}
                      className="font-sans"
                      style={{
                        marginTop: '0.85rem',
                        fontSize: '0.9rem',
                        color: '#DFD5C5',
                        lineHeight: 1.7,
                      }}
                    >
                      {ch.narrative}
                    </motion.p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right: Layered Cinematic Photograph & Mask Transition */}
          <div
            className="royal-border"
            style={{
              position: 'relative',
              padding: '0.75rem',
              background: 'rgba(18,11,13,0.8)',
            }}
          >
            <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 1.07, clipPath: 'inset(0 0 100% 0)' }}
                  animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <RoyalImage
                    src={active.image}
                    alt={active.title}
                    accentColor="#6E1423"
                    label={active.chapter}
                    style={{ width: '100%', height: '100%' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(9,7,8,0.88) 0%, rgba(9,7,8,0.2) 45%, transparent 100%)',
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Editorial Caption Overlay */}
              <div
                style={{
                  position: 'absolute',
                  left: '1.5rem',
                  right: '1.5rem',
                  bottom: '1.4rem',
                  zIndex: 4,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <span
                  className="font-sans"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    fontSize: '0.74rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#E5C158',
                  }}
                >
                  <MapPin size={14} />
                  {active.location}
                </span>

                <span
                  className="font-display"
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.24em',
                    color: '#DFD5C5',
                  }}
                >
                  0{activeIndex + 1} / 0{chapters.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .story-stage {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.25rem;
          align-items: center;
        }
        @media (min-width: 960px) {
          .story-stage {
            grid-template-columns: 0.95fr 1.25fr;
            gap: 3.5rem;
          }
        }
      `}</style>
    </section>
  );
}
