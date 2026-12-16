import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { RingsIcon } from './WeddingIcons';

export default function FinalPromise() {
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    guests: '2',
    attending: 'yes',
    blessing: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    setSubmitted(true);
  };

  return (
    <footer
      id="final-promise"
      className="wedding-section"
      style={styles.footer}
      aria-label="The Final Promise"
    >
      <div ref={revealRef} className="wedding-container reveal" style={styles.container}>
        <div className="wedding-header" style={{ marginBottom: '1.75rem' }}>
          <div className="wedding-kicker">THE FINAL PROMISE</div>
          <h2 className="wedding-title">OUR FOREVER BEGINS WITH YOU.</h2>
        </div>

        <p style={styles.invitationText}>
          Your prayers, presence, and blessings mean the world to us as we begin our
          life together as husband and wife.
        </p>

        {/* Couple Summary */}
        <div className="wedding-card" style={styles.summaryCard}>
          <RingsIcon size={22} color="var(--gold)" />
          <p style={styles.coupleNames}>ARJUN &amp; IRA</p>
          <p style={styles.weddingMeta}>Wedding Date Coming Soon &bull; Venue TBA</p>
          <p style={styles.subtleClosing}>
            &ldquo;The Perfect Match — Together, every challenge is lighter.&rdquo;
          </p>
        </div>

        {/* Interactive RSVP */}
        <div className="wedding-card" style={styles.rsvpCard}>
          <h3 style={styles.rsvpHeading}>KINDLY RSVP</h3>

          {!showForm && !submitted && (
            <button
              type="button"
              className="btn-wedding"
              onClick={() => setShowForm(true)}
            >
              CONFIRM YOUR PRESENCE
            </button>
          )}

          {showForm && !submitted && (
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.field}>
                <label htmlFor="christian-rsvp-name" style={styles.label}>
                  GUEST NAME
                </label>
                <input
                  id="christian-rsvp-name"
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
                  <label htmlFor="christian-rsvp-guests" style={styles.label}>
                    NUMBER OF GUESTS
                  </label>
                  <select
                    id="christian-rsvp-guests"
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
                  <label htmlFor="christian-rsvp-attending" style={styles.label}>
                    ATTENDING?
                  </label>
                  <select
                    id="christian-rsvp-attending"
                    value={formData.attending}
                    onChange={(e) =>
                      setFormData({ ...formData, attending: e.target.value })
                    }
                    style={styles.input}
                  >
                    <option value="yes">Joyfully Accepts</option>
                    <option value="no">Regretfully Declines</option>
                  </select>
                </div>
              </div>

              <div style={styles.field}>
                <label htmlFor="christian-rsvp-blessing" style={styles.label}>
                  A WISH OR BLESSING FOR THE COUPLE (OPTIONAL)
                </label>
                <input
                  id="christian-rsvp-blessing"
                  type="text"
                  placeholder="Share a warm note for Arjun & Ira"
                  value={formData.blessing}
                  onChange={(e) =>
                    setFormData({ ...formData, blessing: e.target.value })
                  }
                  style={styles.input}
                />
              </div>

              <button type="submit" className="btn-wedding" style={{ width: '100%' }}>
                SEND MY RSVP
              </button>
            </form>
          )}

          {submitted && (
            <div style={styles.confirmedBox} role="status">
              <span style={styles.confirmedTag}>RSVP CONFIRMED ✓</span>
              <h4 style={styles.confirmedTitle}>
                THANK YOU, {formData.name.toUpperCase()}
              </h4>
              <p style={styles.confirmedDesc}>
                {formData.attending === 'yes'
                  ? `We are delighted to reserve ${formData.guests} ${
                      formData.guests === '1' ? 'seat' : 'seats'
                    } for you. We cannot wait to celebrate with you!`
                  : 'Thank you for letting us know—you will be in our hearts and prayers.'}
              </p>
              {formData.blessing.trim() && (
                <p style={styles.blessingNote}>
                  &ldquo;{formData.blessing.trim()}&rdquo;
                </p>
              )}
            </div>
          )}
        </div>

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
          <p style={styles.copyright}>ARJUN &amp; IRA &bull; A FOREVER KIND OF LOVE</p>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    borderBottom: 'none',
    paddingBottom: '3.5rem',
  },
  container: {
    maxWidth: '780px',
    textAlign: 'center',
  },
  invitationText: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: 'clamp(1.15rem, 2.3vw, 1.45rem)',
    color: 'var(--ink-secondary)',
    maxWidth: '600px',
    margin: '0 auto 2rem',
  },
  summaryCard: {
    padding: '1.75rem',
    marginBottom: '1.75rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.35rem',
  },
  coupleNames: {
    fontFamily: 'var(--font-ceremony)',
    fontWeight: 600,
    fontSize: 'clamp(1.8rem, 4.5vw, 2.75rem)',
    letterSpacing: '0.14em',
    color: 'var(--burgundy)',
    marginTop: '0.3rem',
  },
  weddingMeta: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.82rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'var(--ink-muted)',
  },
  subtleClosing: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: '1.05rem',
    color: 'var(--sage)',
    marginTop: '0.35rem',
  },
  rsvpCard: {
    padding: '2rem 1.5rem',
    marginBottom: '2.75rem',
  },
  rsvpHeading: {
    fontFamily: 'var(--font-ceremony)',
    fontWeight: 600,
    fontSize: '1.25rem',
    letterSpacing: '0.18em',
    color: 'var(--ink-primary)',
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
    fontFamily: 'var(--font-ceremony)',
    fontSize: '0.7rem',
    letterSpacing: '0.14em',
    color: 'var(--ink-secondary)',
  },
  input: {
    backgroundColor: 'var(--bg-ivory)',
    border: '1px solid var(--border-hairline)',
    borderRadius: '8px',
    color: 'var(--ink-primary)',
    padding: '0.72rem 0.9rem',
    fontSize: '0.94rem',
    outline: 'none',
  },
  confirmedBox: {
    padding: '1.35rem',
    borderRadius: '10px',
    border: '1px solid var(--sage-border)',
    backgroundColor: 'var(--bg-sage-tint)',
  },
  confirmedTag: {
    display: 'inline-block',
    fontFamily: 'var(--font-ceremony)',
    fontSize: '0.72rem',
    fontWeight: 600,
    letterSpacing: '0.16em',
    color: 'var(--sage)',
    marginBottom: '0.4rem',
  },
  confirmedTitle: {
    fontFamily: 'var(--font-serif)',
    fontWeight: 600,
    fontSize: '1.65rem',
    color: 'var(--ink-primary)',
    marginBottom: '0.35rem',
  },
  confirmedDesc: {
    fontSize: '0.95rem',
    color: 'var(--ink-secondary)',
  },
  blessingNote: {
    marginTop: '0.65rem',
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: '1.05rem',
    color: 'var(--burgundy)',
  },
  footerBottom: {
    paddingTop: '1.25rem',
    borderTop: '1px solid var(--border-hairline)',
  },
  footerCredit: {
    fontSize: '0.88rem',
    color: 'var(--ink-secondary)',
    marginBottom: '0.35rem',
  },
  footerLink: {
    color: 'var(--burgundy)',
    textDecoration: 'underline',
  },
  copyright: {
    fontFamily: 'var(--font-ceremony)',
    fontSize: '0.72rem',
    letterSpacing: '0.18em',
    color: 'var(--ink-muted)',
  },
};
