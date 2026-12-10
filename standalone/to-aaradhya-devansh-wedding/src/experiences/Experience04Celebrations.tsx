import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Shirt, X, ArrowUpRight } from 'lucide-react';
import { weddingConfig, type CelebrationEvent } from '../config/weddingConfig';
import { RoyalImage } from '../components/RoyalImage';

interface Experience04CelebrationsProps {
  onRsvpEvent?: (eventId: string) => void;
}

export function Experience04Celebrations({ onRsvpEvent }: Experience04CelebrationsProps) {
  const [selectedEvent, setSelectedEvent] = useState<CelebrationEvent | null>(null);
  const [hoveredId, setHoveredId] = useState<string>(weddingConfig.celebrations[0].id);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedEvent(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activePreview =
    weddingConfig.celebrations.find((ev) => ev.id === hoveredId) ??
    weddingConfig.celebrations[0];

  return (
    <section
      id="celebrations"
      style={{
        position: 'relative',
        padding: 'clamp(5.5rem, 11vw, 9.5rem) 0',
        background: `radial-gradient(circle at 80% 25%, ${activePreview.accentColor}24 0%, #090708 62%)`,
        borderTop: '1px solid rgba(212,175,55,0.12)',
        transition: 'background 0.9s ease',
        overflow: 'hidden',
      }}
    >
      <div className="royal-container">
        {/* Header */}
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
              III · The Celebrations
            </p>
            <h2
              className="font-editorial"
              style={{
                fontSize: 'clamp(2.1rem, 4.8vw, 3.8rem)',
                fontWeight: 400,
                lineHeight: 1.08,
                color: '#F5EFE6',
              }}
            >
              Five Chapters of Royal Revelry
            </h2>
          </div>

          <p
            className="font-editorial"
            style={{
              fontSize: '1.1rem',
              fontStyle: 'italic',
              color: '#B8AE9F',
              maxWidth: 400,
            }}
          >
            Select any ceremony to unveil its full atmosphere, attire code, and palace setting.
          </p>
        </motion.div>

        {/* Interactive Split Showcase */}
        <div className="celebration-grid">
          {/* Event List */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {weddingConfig.celebrations.map((ev) => {
              const isHovered = ev.id === hoveredId;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(ev.id)}
                  onFocus={() => setHoveredId(ev.id)}
                  onClick={() => setSelectedEvent(ev)}
                  style={{
                    textAlign: 'left',
                    background: isHovered
                      ? 'linear-gradient(90deg, rgba(212,175,55,0.09) 0%, transparent 100%)'
                      : 'transparent',
                    border: 'none',
                    borderBottom: '1px solid rgba(212,175,55,0.16)',
                    padding: '1.45rem 1rem',
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr auto',
                    alignItems: 'center',
                    gap: '1.25rem',
                    cursor: 'pointer',
                    transition: 'background 0.35s ease',
                  }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.2em',
                      color: isHovered ? '#E5C158' : '#85653B',
                    }}
                  >
                    {ev.number}
                  </span>

                  <div>
                    <h3
                      className="font-editorial"
                      style={{
                        fontSize: 'clamp(1.45rem, 2.5vw, 2rem)',
                        fontWeight: 500,
                        color: isHovered ? '#F5EFE6' : '#DFD5C5',
                        lineHeight: 1.15,
                        transition: 'color 0.3s ease',
                      }}
                    >
                      {ev.name}
                    </h3>
                    <p
                      className="font-sans"
                      style={{
                        fontSize: '0.76rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: '#9F9383',
                        marginTop: '0.3rem',
                      }}
                    >
                      {ev.date} · {ev.venue}
                    </p>
                  </div>

                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      border: `1px solid ${isHovered ? '#D4AF37' : 'rgba(212,175,55,0.22)'}`,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isHovered ? '#E5C158' : '#9F9383',
                      transition: 'all 0.35s ease',
                    }}
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Atmospheric Preview Panel */}
          <motion.div
            className="royal-border"
            style={{
              padding: '0.75rem',
              background: 'rgba(18,11,13,0.85)',
              cursor: 'pointer',
            }}
            onClick={() => setSelectedEvent(activePreview)}
          >
            <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePreview.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <RoyalImage
                    src={activePreview.image}
                    alt={activePreview.name}
                    accentColor={activePreview.accentColor}
                    label={activePreview.name}
                    style={{ width: '100%', height: '100%' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(9,7,8,0.92) 0%, rgba(9,7,8,0.25) 55%, transparent 100%)',
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              <div
                style={{
                  position: 'absolute',
                  left: '1.5rem',
                  right: '1.5rem',
                  bottom: '1.5rem',
                  zIndex: 4,
                }}
              >
                <span
                  className="font-display"
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.26em',
                    textTransform: 'uppercase',
                    color: '#E5C158',
                    display: 'block',
                    marginBottom: '0.4rem',
                  }}
                >
                  {activePreview.sanskritSubtitle}
                </span>
                <p
                  className="font-editorial"
                  style={{
                    fontSize: '1.35rem',
                    fontStyle: 'italic',
                    color: '#F5EFE6',
                    marginBottom: '0.9rem',
                  }}
                >
                  {activePreview.atmosphere}
                </p>
                <span
                  className="font-sans"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontSize: '0.68rem',
                    letterSpacing: '0.22em',
                    color: '#C8A96A',
                    textTransform: 'uppercase',
                  }}
                >
                  View ceremony details
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Screen Layered Ceremony Reveal Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedEvent.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setSelectedEvent(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 85,
              background: 'rgba(6,4,5,0.9)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(1rem, 3vw, 2.5rem)',
              overflowY: 'auto',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="luxury-panel modal-grid"
              style={{
                width: '100%',
                maxWidth: 1040,
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(165deg, #160B0E 0%, #0B0708 100%)',
                borderColor: 'rgba(212,175,55,0.45)',
              }}
            >
              <button
                type="button"
                aria-label="Close ceremony details"
                onClick={() => setSelectedEvent(null)}
                style={{
                  position: 'absolute',
                  top: '1.1rem',
                  right: '1.1rem',
                  zIndex: 10,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(9,7,8,0.8)',
                  border: '1px solid rgba(212,175,55,0.45)',
                  color: '#F5EFE6',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={18} />
              </button>

              {/* Left Visual */}
              <div style={{ position: 'relative', minHeight: 280 }}>
                <RoyalImage
                  src={selectedEvent.image}
                  alt={selectedEvent.name}
                  accentColor={selectedEvent.accentColor}
                  label={selectedEvent.name}
                  style={{ width: '100%', height: '100%', minHeight: 300 }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to top, rgba(9,7,8,0.85) 0%, transparent 55%)',
                  }}
                />
                <span
                  className="font-display"
                  style={{
                    position: 'absolute',
                    bottom: '1.25rem',
                    left: '1.5rem',
                    fontSize: '0.7rem',
                    letterSpacing: '0.28em',
                    color: '#E5C158',
                    textTransform: 'uppercase',
                  }}
                >
                  Chapter {selectedEvent.number}
                </span>
              </div>

              {/* Right Details */}
              <div style={{ padding: 'clamp(1.75rem, 4vw, 3rem)' }}>
                <p
                  className="font-display"
                  style={{
                    fontSize: '0.7rem',
                    letterSpacing: '0.28em',
                    color: '#D4AF37',
                    textTransform: 'uppercase',
                    marginBottom: '0.6rem',
                  }}
                >
                  {selectedEvent.sanskritSubtitle}
                </p>
                <h3
                  className="font-editorial"
                  style={{
                    fontSize: 'clamp(2rem, 3.8vw, 2.9rem)',
                    fontWeight: 500,
                    color: '#F5EFE6',
                    lineHeight: 1.1,
                    marginBottom: '1rem',
                  }}
                >
                  {selectedEvent.name}
                </h3>
                <p
                  className="font-sans"
                  style={{
                    fontSize: '0.94rem',
                    color: '#DFD5C5',
                    lineHeight: 1.75,
                    marginBottom: '1.75rem',
                  }}
                >
                  {selectedEvent.description}
                </p>

                {/* Metadata Grid */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                    gap: '1rem',
                    padding: '1.25rem 0',
                    borderTop: '1px solid rgba(212,175,55,0.2)',
                    borderBottom: '1px solid rgba(212,175,55,0.2)',
                    marginBottom: '1.5rem',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                    <Calendar size={16} color="#D4AF37" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <span className="font-sans" style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9F9383' }}>
                        Date
                      </span>
                      <span className="font-sans" style={{ fontSize: '0.86rem', color: '#F5EFE6' }}>
                        {selectedEvent.date}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                    <Clock size={16} color="#D4AF37" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <span className="font-sans" style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9F9383' }}>
                        Time
                      </span>
                      <span className="font-sans" style={{ fontSize: '0.86rem', color: '#F5EFE6' }}>
                        {selectedEvent.time}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                    <MapPin size={16} color="#D4AF37" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <span className="font-sans" style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9F9383' }}>
                        Palace Venue
                      </span>
                      <span className="font-sans" style={{ fontSize: '0.86rem', color: '#F5EFE6' }}>
                        {selectedEvent.venue}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                    <Shirt size={16} color="#D4AF37" style={{ marginTop: 2, flexShrink: 0 }} />
                    <div>
                      <span className="font-sans" style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: '#9F9383' }}>
                        Dress Code
                      </span>
                      <span className="font-sans" style={{ fontSize: '0.86rem', color: '#F5EFE6' }}>
                        {selectedEvent.dressCode}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div style={{ marginBottom: '1.75rem' }}>
                  <p className="font-display" style={{ fontSize: '0.68rem', letterSpacing: '0.24em', color: '#D4AF37', textTransform: 'uppercase', marginBottom: '0.65rem' }}>
                    Curated Highlights
                  </p>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {selectedEvent.highlights.map((h) => (
                      <li
                        key={h}
                        className="font-editorial"
                        style={{ fontSize: '1.08rem', color: '#DFD5C5', display: 'flex', alignItems: 'center', gap: '0.6rem' }}
                      >
                        <span style={{ width: 5, height: 5, background: '#D4AF37', transform: 'rotate(45deg)', flexShrink: 0 }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => {
                    const id = selectedEvent.id;
                    setSelectedEvent(null);
                    onRsvpEvent?.(id);
                  }}
                >
                  Confirm Attendance for This Ceremony
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .celebration-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
        }
        .modal-grid {
          display: grid;
          grid-template-columns: 1fr;
        }
        @media (min-width: 960px) {
          .celebration-grid {
            grid-template-columns: 1.05fr 1fr;
            gap: 3.5rem;
          }
          .modal-grid {
            grid-template-columns: 0.9fr 1.15fr;
          }
        }
      `}</style>
    </section>
  );
}
