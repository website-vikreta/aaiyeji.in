import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { CrossCrestIcon } from './WeddingIcons';

export default function WeddingInvitation() {
  const revealRef = useScrollReveal({ threshold: 0.05 });
  const [doorsOpening, setDoorsOpening] = useState(false);

  const handleOpenInvitation = () => {
    setDoorsOpening(true);
    setTimeout(() => {
      const next = document.getElementById('bride-and-groom');
      if (next) {
        next.scrollIntoView({ behavior: 'smooth' });
      }
      setTimeout(() => setDoorsOpening(false), 650);
    }, 320);
  };

  return (
    <section
      id="wedding-invitation"
      style={styles.section}
      aria-label="The Wedding Invitation"
    >
      {/* Sunlit Christian Church Aisle Background */}
      <img
        src="/images/church-aisle-hero.webp"
        alt="Sunlit Christian church wedding aisle adorned with white roses, lilies, and warm candlelight"
        fetchpriority="high"
        style={styles.heroImg}
      />
      <div style={styles.heroVeil} aria-hidden="true" />

      {/* Subtle Church Door Parting Transition Overlay */}
      <div
        aria-hidden="true"
        style={{
          ...styles.doorLeft,
          transform: doorsOpening ? 'translateX(0%)' : 'translateX(-105%)',
          opacity: doorsOpening ? 0.92 : 0,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          ...styles.doorRight,
          transform: doorsOpening ? 'translateX(0%)' : 'translateX(105%)',
          opacity: doorsOpening ? 0.92 : 0,
        }}
      />

      <div ref={revealRef} className="reveal" style={styles.content}>
        <div style={styles.invitationCard}>
          <div style={styles.crestWrap}>
            <span style={styles.crestLine} aria-hidden="true" />
            <CrossCrestIcon size={20} color="var(--gold)" />
            <span style={styles.crestLine} aria-hidden="true" />
          </div>

          <p style={styles.themeLabel}>A FOREVER KIND OF LOVE</p>

          <h1 style={styles.headline}>TO HAVE AND TO HOLD, FOREVER.</h1>

          <div style={styles.namesBlock}>
            <span style={styles.coupleNames}>ARJUN &amp; IRA</span>
          </div>

          <p style={styles.supporting}>
            Two hearts. One promise. A lifetime of love.
          </p>

          <div style={styles.ctaWrap}>
            <button
              type="button"
              className="btn-wedding"
              onClick={handleOpenInvitation}
            >
              <span>OPEN OUR WEDDING INVITATION</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '6.5rem 1.25rem 4.5rem',
    overflow: 'hidden',
    borderBottom: '1px solid var(--border-hairline)',
  },
  heroImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    zIndex: 0,
  },
  heroVeil: {
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.42) 0%, rgba(10, 10, 10, 0.42) 55%, rgba(255, 255, 255, 0.76) 100%)',
    zIndex: 1,
  },
  doorLeft: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: '50%',
    background: 'linear-gradient(90deg, #f4f4f4 0%, #ffffff 100%)',
    borderRight: '2px solid #0a0a0a',
    zIndex: 4,
    pointerEvents: 'none',
    transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease',
  },
  doorRight: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    width: '50%',
    background: 'linear-gradient(270deg, #f4f4f4 0%, #ffffff 100%)',
    borderLeft: '2px solid #0a0a0a',
    zIndex: 4,
    pointerEvents: 'none',
    transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease',
  },
  content: {
    position: 'relative',
    zIndex: 3,
    maxWidth: '760px',
    width: '100%',
    textAlign: 'center',
  },
  invitationCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    backdropFilter: 'blur(14px)',
    border: '1px solid rgba(10, 10, 10, 0.22)',
    borderRadius: '18px',
    padding: 'clamp(2.25rem, 5vw, 3.75rem) clamp(1.35rem, 4vw, 3rem)',
    boxShadow: '0 24px 64px rgba(0, 0, 0, 0.16)',
  },
  crestWrap: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.85rem',
    maxWidth: '220px',
    margin: '0 auto 1.15rem',
  },
  crestLine: {
    flex: 1,
    height: '1px',
    backgroundColor: 'var(--gold-border)',
  },
  themeLabel: {
    fontFamily: 'var(--font-ceremony)',
    fontSize: '0.76rem',
    letterSpacing: '0.28em',
    color: 'var(--gold)',
    marginBottom: '0.85rem',
  },
  headline: {
    fontFamily: 'var(--font-serif)',
    fontWeight: 600,
    fontSize: 'clamp(2rem, 5vw, 3.35rem)',
    lineHeight: 1.1,
    color: 'var(--ink-primary)',
    marginBottom: '1.35rem',
  },
  namesBlock: {
    padding: '1rem 0',
    margin: '0 auto 1.25rem',
    borderTop: '1px solid var(--gold-border)',
    borderBottom: '1px solid var(--gold-border)',
    maxWidth: '460px',
  },
  coupleNames: {
    fontFamily: 'var(--font-ceremony)',
    fontWeight: 600,
    fontSize: 'clamp(2rem, 5.5vw, 3.4rem)',
    letterSpacing: '0.14em',
    color: 'var(--burgundy)',
  },
  supporting: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
    color: 'var(--ink-secondary)',
    marginBottom: '2rem',
  },
  ctaWrap: {
    display: 'flex',
    justifyContent: 'center',
  },
};
