import { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, ExternalLink, Map, Navigation, Phone } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { RoyalImage } from '../components/RoyalImage';

export function Experience05Destination() {
  const [showMap, setShowMap] = useState(false);
  const { destination } = weddingConfig;

  return (
    <section
      id="destination"
      style={{
        position: 'relative',
        padding: 'clamp(5.5rem, 11vw, 9.5rem) 0',
        background:
          'linear-gradient(180deg, #090708 0%, #0D1714 52%, #090708 100%)',
        borderTop: '1px solid rgba(212,175,55,0.12)',
        overflow: 'hidden',
      }}
    >
      <div className="royal-container">
        <div className="destination-grid">
          {/* Left: Animated Location Typography & Royal Venue Details */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="font-sans"
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.28em',
                color: '#C8A96A',
                textTransform: 'uppercase',
                marginBottom: '0.9rem',
              }}
            >
              IV · The Destination
            </p>

            <h2
              className="font-editorial"
              style={{
                fontSize: 'clamp(2.3rem, 5vw, 4rem)',
                fontWeight: 400,
                lineHeight: 1.06,
                color: '#F5EFE6',
                marginBottom: '0.65rem',
              }}
            >
              {destination.palaceName}
            </h2>

            <p
              className="font-display"
              style={{
                fontSize: '0.82rem',
                letterSpacing: '0.26em',
                color: '#E5C158',
                textTransform: 'uppercase',
                marginBottom: '1.75rem',
              }}
            >
              {destination.city} · {destination.region}
            </p>

            <p
              className="font-sans"
              style={{
                fontSize: '0.96rem',
                color: '#DFD5C5',
                lineHeight: 1.8,
                marginBottom: '1.75rem',
                maxWidth: 520,
              }}
            >
              Set like a jewel upon the tranquil waters of Lake Pichola, this 17th-century
              sandstone sanctuary hosts all five chapters of our celebration.
            </p>

            {/* Concierge & Jetty Details */}
            <div
              className="luxury-panel"
              style={{
                padding: '1.5rem',
                marginBottom: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <Compass size={18} color="#D4AF37" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <span className="font-display" style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase' }}>
                    Palace Address
                  </span>
                  <span className="font-sans" style={{ fontSize: '0.88rem', color: '#F5EFE6' }}>
                    {destination.address}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <Navigation size={18} color="#D4AF37" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <span className="font-display" style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase' }}>
                    Royal Arrival
                  </span>
                  <span className="font-sans" style={{ fontSize: '0.88rem', color: '#DFD5C5' }}>
                    {destination.arrivalNote}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                <Phone size={18} color="#D4AF37" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <span className="font-display" style={{ display: 'block', fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D4AF37', textTransform: 'uppercase' }}>
                    Palace Concierge
                  </span>
                  <span className="font-sans" style={{ fontSize: '0.88rem', color: '#F5EFE6' }}>
                    {destination.conciergePhone}
                  </span>
                </div>
              </div>
            </div>

            {/* Map Toggle & Google Maps CTA */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a
                href={destination.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
                style={{ textDecoration: 'none' }}
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={15} />
              </a>

              <button
                type="button"
                onClick={() => setShowMap((v) => !v)}
                className="btn-royal"
              >
                <Map size={15} color="#D4AF37" />
                <span>{showMap ? 'View Palace Corridor' : 'Reveal Interactive Map'}</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Palace Architecture / Interactive Google Map Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="royal-border"
            style={{
              padding: '0.75rem',
              background: 'rgba(18,11,13,0.85)',
            }}
          >
            <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden' }}>
              {showMap ? (
                <iframe
                  title={`${destination.palaceName} Google Map`}
                  src={destination.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 0,
                    filter: 'grayscale(25%) contrast(1.05) invert(92%) hue-rotate(180deg)',
                  }}
                />
              ) : (
                <>
                  <RoyalImage
                    src={destination.corridorImage}
                    alt={`${destination.palaceName} Grand Corridor`}
                    accentColor="#1F5C48"
                    label={destination.palaceName}
                    style={{ width: '100%', height: '100%' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(9,7,8,0.86) 0%, transparent 50%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '1.25rem',
                      left: '1.5rem',
                      right: '1.5rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span
                      className="font-display"
                      style={{
                        fontSize: '0.68rem',
                        letterSpacing: '0.24em',
                        color: '#E5C158',
                        textTransform: 'uppercase',
                      }}
                    >
                      24.5674° N · 73.6778° E
                    </span>
                    <span
                      className="font-editorial"
                      style={{ fontStyle: 'italic', color: '#DFD5C5', fontSize: '1rem' }}
                    >
                      Lake Pichola Sanctuary
                    </span>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .destination-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: center;
        }
        @media (min-width: 960px) {
          .destination-grid {
            grid-template-columns: 1fr 1.1fr;
            gap: 4rem;
          }
        }
      `}</style>
    </section>
  );
}
