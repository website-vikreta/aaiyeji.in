import useScrollReveal from '../hooks/useScrollReveal';
import { CrossCrestIcon } from './WeddingIcons';

export default function WeddingVenue() {
  const revealRef = useScrollReveal({ threshold: 0.12 });

  return (
    <section
      id="wedding-venue"
      className="wedding-section"
      style={styles.section}
      aria-label="The Venue"
    >
      <div ref={revealRef} className="wedding-container reveal">
        <div className="wedding-header">
          <div className="wedding-kicker">THE VENUE</div>
          <h2 className="wedding-title">Ceremony &amp; Reception Location</h2>
          <p className="wedding-subtitle">
            Where we gather in grace and celebration
          </p>
        </div>

        <div className="wedding-card" style={styles.locationCard}>
          <div style={styles.crestRow}>
            <CrossCrestIcon size={20} color="var(--gold)" />
            <span style={styles.badge}>CHURCH &amp; CELEBRATION VENUE</span>
          </div>

          <h3 style={styles.venueName}>Venue To Be Announced</h3>
          <p style={styles.venueAddress}>
            Full address and ceremony coordinates coming soon.
          </p>

          <div style={styles.mapWrap}>
            <iframe
              title="Wedding Venue Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754725782!3d28.52758200617607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={styles.mapIframe}
            />
          </div>

          <div style={styles.ctaRow}>
            <a
              href="https://maps.google.com/?q=New+Delhi+India"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-wedding"
            >
              <span>GET DIRECTIONS</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: 'var(--bg-cream)',
  },
  locationCard: {
    maxWidth: '860px',
    margin: '0 auto',
    padding: 'clamp(1.75rem, 4vw, 2.75rem)',
    textAlign: 'center',
  },
  crestRow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.6rem',
    marginBottom: '1rem',
  },
  badge: {
    fontFamily: 'var(--font-ceremony)',
    fontSize: '0.72rem',
    letterSpacing: '0.18em',
    color: 'var(--gold)',
  },
  venueName: {
    fontFamily: 'var(--font-serif)',
    fontWeight: 600,
    fontSize: 'clamp(1.75rem, 3.8vw, 2.45rem)',
    color: 'var(--ink-primary)',
    marginBottom: '0.35rem',
  },
  venueAddress: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: '1.15rem',
    color: 'var(--ink-secondary)',
    marginBottom: '1.75rem',
  },
  mapWrap: {
    width: '100%',
    borderRadius: '10px',
    overflow: 'hidden',
    border: '1px solid var(--gold-border)',
    marginBottom: '1.75rem',
    backgroundColor: 'var(--bg-ivory)',
  },
  mapIframe: {
    width: '100%',
    height: '320px',
    border: 0,
    display: 'block',
  },
  ctaRow: {
    display: 'flex',
    justifyContent: 'center',
  },
};
