import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const END_CREDITS = [
  { role: 'DIRECTED BY', name: 'Destiny' },
  { role: 'PRODUCED BY', name: 'The Chopra Family & The Singh Family' },
  { role: 'SCREENPLAY', name: 'Written in the Stars' },
  { role: 'MUSIC', name: 'The Beat of Two Hearts' },
  { role: 'SPECIAL THANKS', name: 'To everyone who believed in this love story' },
];

export default function FinalCredits() {
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    guests: '2',
    attending: 'yes',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="final-credits"
      className="scene scene-dark"
      style={styles.section}
      aria-label="The Final Credits"
    >
      <div ref={revealRef} className="scene-inner reveal" style={styles.container}>
        <div className="scene-header" style={styles.header}>
          <span className="scene-slate">SCENE 06 &bull; THE FINALE</span>
          <h2 className="scene-title" style={styles.title}>
            AND THEY LIVED HAPPILY EVER AFTER...
          </h2>
        </div>

        <p style={styles.invitationText}>
          Your presence is the only blockbuster hit we need. Join us as we write the
          greatest love story ever told.
        </p>

        {/* Couple Marquee */}
        <div style={styles.coupleBlock}>
          <p style={styles.filmLabel}>THE SHAADI PICTURE</p>
          <p style={styles.coupleNames}>Vineeta Chopra &amp; Paresh Singh</p>
          <p style={styles.weddingDate}>Wedding Date Coming Soon</p>
        </div>

        {/* RSVP Section */}
        <div style={styles.rsvpBox}>
          <h3 style={styles.rsvpHeading}>VIP PREMIERE RSVP</h3>

          {!showForm && !submitted && (
            <button
              type="button"
              className="cta-button"
              onClick={() => setShowForm(true)}
            >
              CONFIRM YOUR PRESENCE
            </button>
          )}

          {showForm && !submitted && (
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.field}>
                <label htmlFor="rsvp-name" style={styles.label}>
                  GUEST NAME
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  style={styles.input}
                />
              </div>

              <div style={styles.fieldRow}>
                <div style={styles.field}>
                  <label htmlFor="rsvp-guests" style={styles.label}>
                    SEATS RESERVED
                  </label>
                  <select
                    id="rsvp-guests"
                    value={formData.guests}
                    onChange={(e) =>
                      setFormData({ ...formData, guests: e.target.value })
                    }
                    style={styles.input}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>

                <div style={styles.field}>
                  <label htmlFor="rsvp-attending" style={styles.label}>
                    ATTENDING?
                  </label>
                  <select
                    id="rsvp-attending"
                    value={formData.attending}
                    onChange={(e) =>
                      setFormData({ ...formData, attending: e.target.value })
                    }
                    style={styles.input}
                  >
                    <option value="yes">Yes, wouldn&apos;t miss it!</option>
                    <option value="no">Regretfully Unable</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="cta-button" style={styles.submitBtn}>
                LOCK MY VIP PASS
              </button>
            </form>
          )}

          {submitted && (
            <div style={styles.thankYouBox} role="status">
              <p style={styles.thankYouTitle}>THANK YOU, {formData.name.toUpperCase()}!</p>
              <p style={styles.thankYouSub}>
                {formData.attending === 'yes'
                  ? `Your VIP pass for ${formData.guests} is reserved. See you on the red carpet!`
                  : 'We will miss you at the premiere, thank you for your wishes!'}
              </p>
            </div>
          )}
        </div>

        {/* End Credits */}
        <div style={styles.creditsWindow} aria-label="Movie End Credits">
          <div style={styles.creditsList}>
            {END_CREDITS.map((credit) => (
              <div key={credit.role} style={styles.creditRow}>
                <span style={styles.creditRole}>{credit.role}</span>
                <span style={styles.creditName}>{credit.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footerBottom}>
          <p style={styles.footerCredit}>
            Website designed &amp; developed by{' '}
            <a
              href="https://aaiyeji.in"
              target="_blank"
              rel="noopener noreferrer"
              style={styles.footerLink}
            >
              aaiyeji.in
            </a>
          </p>
          <p style={styles.copyright}>&copy; 2026 The Shaadi Picture</p>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  section: {
    backgroundColor: 'transparent',
    paddingBottom: '3rem',
  },
  container: {
    maxWidth: '820px',
    width: '100%',
    textAlign: 'center',
  },
  header: {
    marginBottom: '2rem',
  },
  title: {
    fontSize: 'clamp(1.9rem, 4.5vw, 3.2rem)',
  },
  invitationText: {
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: 'clamp(1.1rem, 2.3vw, 1.35rem)',
    color: 'var(--color-cream)',
    maxWidth: '640px',
    margin: '0 auto 2.5rem',
    lineHeight: 1.65,
  },
  coupleBlock: {
    marginBottom: '2.5rem',
    padding: '1.5rem',
    backgroundColor: 'rgba(10, 10, 10, 0.72)',
    borderRadius: '6px',
  },
  filmLabel: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.95rem',
    letterSpacing: '0.35em',
    color: 'var(--color-champagne)',
    marginBottom: '0.4rem',
  },
  coupleNames: {
    fontFamily: 'var(--font-cinzel)',
    fontSize: 'clamp(1.6rem, 4vw, 2.5rem)',
    fontWeight: 700,
    color: 'var(--color-gold)',
    marginBottom: '0.35rem',
  },
  weddingDate: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '1.05rem',
    letterSpacing: '0.25em',
    color: 'var(--color-cream)',
    opacity: 0.85,
  },
  rsvpBox: {
    backgroundColor: 'var(--color-charcoal)',
    border: '1px solid var(--color-champagne)',
    padding: '2rem 1.5rem',
    marginBottom: '3rem',
    boxShadow: 'var(--shadow-card)',
  },
  rsvpHeading: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '1.5rem',
    letterSpacing: '0.28em',
    color: 'var(--color-gold)',
    marginBottom: '1.25rem',
  },
  form: {
    maxWidth: '480px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    textAlign: 'left',
  },
  fieldRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '1rem',
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
  },
  label: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.85rem',
    letterSpacing: '0.2em',
    color: 'var(--color-champagne)',
  },
  input: {
    backgroundColor: 'var(--color-black)',
    border: '1px solid var(--alpha-champagne-50)',
    color: 'var(--color-cream)',
    padding: '0.7rem 0.9rem',
    fontFamily: 'var(--font-inter)',
    fontSize: '0.95rem',
    outline: 'none',
  },
  submitBtn: {
    marginTop: '0.5rem',
    width: '100%',
  },
  thankYouBox: {
    padding: '1rem',
    border: '1px solid var(--color-gold)',
    backgroundColor: 'rgba(139, 0, 0, 0.25)',
  },
  thankYouTitle: {
    fontFamily: 'var(--font-cinzel)',
    fontSize: '1.25rem',
    color: 'var(--color-gold)',
    marginBottom: '0.4rem',
  },
  thankYouSub: {
    fontFamily: 'var(--font-inter)',
    fontSize: '0.95rem',
    color: 'var(--color-cream)',
  },
  creditsWindow: {
    padding: '2rem 1rem',
    marginBottom: '2.5rem',
  },
  creditsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  creditRow: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.15rem',
  },
  creditRole: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.85rem',
    letterSpacing: '0.28em',
    color: 'var(--color-champagne)',
  },
  creditName: {
    fontFamily: 'var(--font-playfair)',
    fontSize: '1.05rem',
    color: 'var(--color-cream)',
  },
  footerBottom: {
    paddingTop: '1rem',
  },
  footerCredit: {
    fontFamily: 'var(--font-inter)',
    fontSize: '0.85rem',
    color: 'var(--color-cream)',
    opacity: 0.78,
    marginBottom: '0.35rem',
  },
  footerLink: {
    color: 'var(--color-gold)',
    textDecoration: 'underline',
  },
  copyright: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.8rem',
    letterSpacing: '0.2em',
    color: 'var(--color-champagne)',
    opacity: 0.65,
  },
};
