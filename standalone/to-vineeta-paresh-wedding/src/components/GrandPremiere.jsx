import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

export default function GrandPremiere({ onEnterPremiere }) {
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const [flashActive, setFlashActive] = useState(false);

  const handleEnter = () => {
    setFlashActive(true);
    onEnterPremiere?.();

    setTimeout(() => {
      setFlashActive(false);
    }, 550);

    const next = document.getElementById('main-characters');
    if (next) {
      next.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="grand-premiere"
      className="scene"
      style={styles.section}
      aria-label="The Grand Premiere"
    >
      {/* Subtle paparazzi camera flash overlay */}
      <div
        className={flashActive ? 'camera-flash' : 'camera-flash-local'}
        aria-hidden="true"
      />

      <div ref={revealRef} className="scene-inner reveal" style={styles.content}>
        <div style={styles.premiereHeader}>
          <span className="scene-slate" style={styles.slateTag}>
            SCENE 01 &bull; WORLD PREMIERE
          </span>
        </div>

        <p style={styles.presentsText}>
          THE CHOPRA &amp; SINGH FAMILIES PRESENT
        </p>

        <h1 className="scene-title" style={styles.mainHeadline}>
          PICTURE ABHI BAAKI HAI...
        </h1>

        <p style={styles.supportingText}>
          Two families. Two hearts. One blockbuster celebration.
        </p>

        <div style={styles.coupleMarquee}>
          <span style={styles.coupleName}>Vineeta Chopra</span>
          <span style={styles.heartBadge} aria-label="and">
            ❤️
          </span>
          <span style={styles.coupleName}>Paresh Singh</span>
        </div>

        <p style={styles.tagline}>
          Coming to a wedding venue near you.
        </p>

        <div style={styles.ctaWrapper}>
          <button
            type="button"
            className="cta-button"
            onClick={handleEnter}
            style={styles.ctaBtn}
          >
            ENTER THE SHAADI PICTURE
          </button>
        </div>

        <p style={styles.musicHint}>
          Tap to enter &amp; play &ldquo;Deewangi Deewangi&rdquo;
        </p>
      </div>
    </section>
  );
}

const styles = {
  section: {
    minHeight: '100vh',
    paddingTop: '5rem',
    paddingBottom: '5rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    position: 'relative',
    background: 'transparent',
  },
  content: {
    position: 'relative',
    zIndex: 3,
    maxWidth: '880px',
    width: '100%',
    padding: '2rem 1rem',
  },
  premiereHeader: {
    marginBottom: '1.5rem',
  },
  slateTag: {
    display: 'inline-block',
    padding: '0.4rem 1.2rem',
    border: '1px solid var(--alpha-champagne-50)',
    backgroundColor: 'rgba(10, 10, 10, 0.82)',
    letterSpacing: '0.25em',
    fontSize: '0.85rem',
    color: 'var(--color-gold-light)',
  },
  presentsText: {
    fontFamily: 'var(--font-bebas)',
    fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
    letterSpacing: '0.35em',
    color: 'var(--color-champagne)',
    marginBottom: '1rem',
    textShadow: '0 2px 8px rgba(0, 0, 0, 0.85)',
  },
  mainHeadline: {
    fontSize: 'clamp(2.2rem, 6vw, 4.5rem)',
    lineHeight: 1.12,
    marginBottom: '1.25rem',
    color: 'var(--color-gold)',
    textShadow: '0 4px 30px rgba(255, 215, 0, 0.35), 0 2px 14px #0A0A0A',
  },
  supportingText: {
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
    color: 'var(--color-cream)',
    margin: '1.25rem auto 2rem',
    maxWidth: '640px',
    textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)',
  },
  coupleMarquee: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem',
    padding: '1.25rem 2rem',
    margin: '0 auto 1.5rem',
    background:
      'radial-gradient(ellipse at center, rgba(18, 6, 8, 0.86) 0%, rgba(18, 6, 8, 0.55) 65%, transparent 100%)',
    borderRadius: '8px',
    backdropFilter: 'blur(4px)',
  },
  coupleName: {
    fontFamily: 'var(--font-cinzel)',
    fontWeight: 700,
    fontSize: 'clamp(1.5rem, 3.8vw, 2.6rem)',
    color: 'var(--color-gold-light)',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  heartBadge: {
    fontSize: '1.5rem',
    filter: 'drop-shadow(0 0 8px rgba(220, 20, 60, 0.8))',
  },
  tagline: {
    fontFamily: 'var(--font-bebas)',
    fontSize: 'clamp(0.95rem, 2vw, 1.2rem)',
    letterSpacing: '0.28em',
    color: 'var(--color-champagne)',
    marginBottom: '2.25rem',
    textShadow: '0 2px 8px rgba(0, 0, 0, 0.85)',
  },
  ctaWrapper: {
    display: 'flex',
    justifyContent: 'center',
  },
  ctaBtn: {
    padding: '1.05rem 2.4rem',
    fontSize: '1rem',
    fontWeight: 600,
    backgroundColor: 'rgba(10, 10, 10, 0.72)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.8), 0 0 22px rgba(212, 175, 55, 0.28)',
  },
  musicHint: {
    marginTop: '0.9rem',
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: '0.85rem',
    color: 'var(--color-gold-light)',
    opacity: 0.82,
    textShadow: '0 1px 6px rgba(0, 0, 0, 0.9)',
  },
};
