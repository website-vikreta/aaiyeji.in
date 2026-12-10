import useScrollReveal from '../hooks/useScrollReveal';

export default function VenueLocation() {
  const revealRef = useScrollReveal({ threshold: 0.15 });

  return (
    <section
      id="venue-location"
      className="scene"
      style={styles.section}
      aria-label="The Grand Set Location"
    >
      <div ref={revealRef} className="scene-inner reveal" style={styles.container}>
        <div className="scene-header" style={styles.header}>
          <span className="scene-slate">SCENE 05 &bull; SET LOCATION</span>
          <h2 className="scene-title">THE GRAND SET LOCATION</h2>
          <p className="scene-subtitle">Where the magic happens</p>
        </div>

        <div style={styles.locationCard}>
          <div style={styles.cardTopRow}>
            <span style={styles.filmingBadge}>📍 FILMING LOCATION</span>
            <span style={styles.recceStamp}>LOCATION RECCE APPROVED ✓</span>
          </div>

          <div style={styles.venueInfo}>
            <span style={styles.chairIcon} aria-hidden="true">
              🎬
            </span>
            <h3 style={styles.venueName}>Venue To Be Announced</h3>
            <p style={styles.venueAddress}>
              Full address and set coordinates coming soon.
            </p>
          </div>

          <div style={styles.mapWrapper}>
            <iframe
              title="Wedding Set Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754725782!3d28.52758200617607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={styles.mapIframe}
            />
          </div>

          <div style={styles.ctaWrap}>
            <a
              href="https://maps.google.com/?q=New+Delhi+India"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
              style={styles.directionsBtn}
            >
              📍 GET DIRECTIONS
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: 'transparent',
  },
  container: {
    maxWidth: '880px',
    width: '100%',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  locationCard: {
    backgroundColor: 'var(--color-charcoal)',
    border: '2px solid var(--color-champagne)',
    padding: 'clamp(1.5rem, 4vw, 2.75rem)',
    boxShadow: 'var(--shadow-card)',
    textAlign: 'center',
  },
  cardTopRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.75rem',
    marginBottom: '1.75rem',
  },
  filmingBadge: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.9rem',
    letterSpacing: '0.2em',
    backgroundColor: 'var(--color-deep-red)',
    color: 'var(--color-cream)',
    padding: '0.3rem 0.9rem',
    border: '1px solid var(--color-champagne)',
  },
  recceStamp: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.85rem',
    letterSpacing: '0.18em',
    color: 'var(--color-gold-light)',
    border: '1px dashed var(--alpha-champagne-50)',
    padding: '0.25rem 0.8rem',
  },
  venueInfo: {
    marginBottom: '2rem',
  },
  chairIcon: {
    fontSize: '2rem',
    display: 'block',
    marginBottom: '0.5rem',
  },
  venueName: {
    fontFamily: 'var(--font-cinzel)',
    fontSize: 'clamp(1.5rem, 3.5vw, 2.2rem)',
    color: 'var(--color-gold)',
    marginBottom: '0.5rem',
  },
  venueAddress: {
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: '1.05rem',
    color: 'var(--color-cream)',
    opacity: 0.9,
  },
  mapWrapper: {
    width: '100%',
    maxWidth: '700px',
    margin: '0 auto 2rem',
    border: '2px solid var(--color-champagne)',
    borderRadius: '4px',
    overflow: 'hidden',
    backgroundColor: 'var(--color-black)',
  },
  mapIframe: {
    width: '100%',
    height: '320px',
    border: 0,
    display: 'block',
  },
  ctaWrap: {
    display: 'flex',
    justifyContent: 'center',
  },
  directionsBtn: {
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
};
