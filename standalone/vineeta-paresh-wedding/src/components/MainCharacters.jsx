import useScrollReveal from '../hooks/useScrollReveal';

export default function MainCharacters() {
  const revealRef = useScrollReveal({ threshold: 0.15 });

  return (
    <section
      id="main-characters"
      className="scene"
      style={styles.section}
      aria-label="The Main Characters"
    >
      <div ref={revealRef} className="scene-inner reveal" style={styles.container}>
        <div className="scene-header" style={styles.header}>
          <span className="scene-slate">SCENE 02 &bull; LEAD CAST</span>
          <h2 className="scene-title">STARRING...</h2>
          <p style={styles.playfulLine}>
            &ldquo;Ek hero, ek heroine, aur ek kahaani jo shaadi tak pahunch gayi.&rdquo;
          </p>
        </div>

        {/* Vintage Bollywood Movie Poster Composition */}
        <div style={styles.posterBoard} className="poster-frame">
          <div style={styles.posterInner}>
            <div style={styles.castRow}>
              {/* Leading Lady */}
              <article style={styles.characterCard} className="cinema-card">
                <div style={styles.portraitFrame}>
                  <img
                    src={`${import.meta.env.BASE_URL}images/leading-lady.webp`}
                    alt="Vineeta Chopra — The Leading Lady"
                    className="character-portrait-img"
                    loading="lazy"
                  />
                  <div style={styles.portraitVignette} aria-hidden="true" />
                  <span style={styles.billingTag}>LEADING LADY</span>
                </div>
                <div style={styles.cardBody}>
                  <h3 style={styles.actorName}>VINEETA CHOPRA</h3>
                  <p style={styles.roleDesc}>
                    Brings the drama, the grace, and the final say on the wedding playlist.
                  </p>
                </div>
              </article>

              {/* Center Billing Separator */}
              <div style={styles.ampersandWrap} aria-hidden="true">
                <span style={styles.ampersand}>&amp;</span>
                <span style={styles.versusLabel}>IN</span>
              </div>

              {/* Leading Man */}
              <article style={styles.characterCard} className="cinema-card">
                <div style={styles.portraitFrame}>
                  <img
                    src={`${import.meta.env.BASE_URL}images/leading-man.webp`}
                    alt="Paresh Singh — The Leading Man"
                    className="character-portrait-img"
                    loading="lazy"
                  />
                  <div style={styles.portraitVignette} aria-hidden="true" />
                  <span style={styles.billingTag}>LEADING MAN</span>
                </div>
                <div style={styles.cardBody}>
                  <h3 style={styles.actorName}>PARESH SINGH</h3>
                  <p style={styles.roleDesc}>
                    Ready for every close-up, every baraat beat, and a lifetime of co-starring.
                  </p>
                </div>
              </article>
            </div>

            {/* Poster Footer Credits & Censor Certificate */}
            <div style={styles.posterFooter}>
              <p style={styles.productionCredit}>
                A PRODUCTION BY{' '}
                <span style={styles.familyHighlight}>
                  THE CHOPRA FAMILY &amp; THE SINGH FAMILY
                </span>
              </p>
              <div className="censor-badge" style={styles.censorBadge}>
                CERTIFIED: U (UNIVERSAL LOVE)
              </div>
            </div>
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
    maxWidth: '1040px',
    width: '100%',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  playfulLine: {
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: 'clamp(1.05rem, 2.2vw, 1.35rem)',
    color: 'var(--color-cream)',
    marginTop: '1rem',
  },
  posterBoard: {
    backgroundColor: 'var(--color-black)',
    border: '2px solid var(--color-champagne)',
    boxShadow: 'var(--shadow-poster)',
    overflow: 'hidden',
  },
  posterInner: {
    padding: 'clamp(1.5rem, 4vw, 3rem)',
    background:
      'radial-gradient(circle at center, rgba(139, 0, 0, 0.22) 0%, rgba(10, 10, 10, 0.96) 75%)',
  },
  castRow: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'stretch',
    justifyContent: 'center',
    gap: '2rem',
  },
  characterCard: {
    flex: '1 1 280px',
    maxWidth: '360px',
    backgroundColor: 'var(--color-charcoal)',
    border: '1px solid var(--alpha-champagne-50)',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  portraitFrame: {
    position: 'relative',
    aspectRatio: '3 / 4',
    width: '100%',
    backgroundColor: '#12080A',
    overflow: 'hidden',
    borderBottom: '2px solid var(--color-champagne)',
  },
  portraitVignette: {
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(180deg, transparent 55%, rgba(10, 10, 10, 0.72) 100%)',
    pointerEvents: 'none',
  },
  billingTag: {
    position: 'absolute',
    bottom: '0.85rem',
    left: '50%',
    transform: 'translateX(-50%)',
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.95rem',
    letterSpacing: '0.25em',
    color: 'var(--color-black)',
    backgroundColor: 'var(--color-champagne)',
    padding: '0.2rem 1rem',
    whiteSpace: 'nowrap',
    zIndex: 2,
  },
  cardBody: {
    padding: '1.5rem',
    textAlign: 'center',
  },
  actorName: {
    fontFamily: 'var(--font-cinzel)',
    fontSize: '1.5rem',
    fontWeight: 700,
    color: 'var(--color-gold)',
    letterSpacing: '0.08em',
    marginBottom: '0.6rem',
  },
  roleDesc: {
    fontFamily: 'var(--font-inter)',
    fontSize: '0.92rem',
    color: 'var(--color-cream)',
    lineHeight: 1.6,
    opacity: 0.88,
  },
  ampersandWrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: '48px',
    padding: '0.5rem 0',
  },
  ampersand: {
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: '3.25rem',
    color: 'var(--color-gold)',
    lineHeight: 1,
    textShadow: '0 0 20px rgba(255, 215, 0, 0.4)',
  },
  versusLabel: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.9rem',
    letterSpacing: '0.25em',
    color: 'var(--color-champagne)',
    marginTop: '0.35rem',
  },
  posterFooter: {
    marginTop: '2.25rem',
    paddingTop: '1rem',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  productionCredit: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '1.05rem',
    letterSpacing: '0.2em',
    color: 'var(--color-cream)',
  },
  familyHighlight: {
    color: 'var(--color-gold)',
  },
  censorBadge: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.9rem',
    letterSpacing: '0.18em',
  },
};
