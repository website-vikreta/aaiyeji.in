import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const DIALOGUES = [
  {
    id: 'sholay-rishte',
    movie: 'Sholay-Inspired',
    dialogue: 'Rishte mein toh hum tumhare...',
    context: "Now it's official — two families, one blockbuster parivaar!",
    icon: '🎬',
  },
  {
    id: 'don',
    movie: 'Don',
    dialogue: 'Don ko pakadna mushkil hi nahi, namumkin hai!',
    context: 'Catching these two off the dance floor? Even harder!',
    icon: '🕶️',
  },
  {
    id: 'mr-india',
    movie: 'Mr. India',
    dialogue: 'Mogambo khush hua!',
    context: 'Because the wedding date is finally locked in!',
    icon: '⚡',
  },
  {
    id: 'ddlj',
    movie: 'Dilwale Dulhania Le Jayenge',
    dialogue: 'Bade bade deshon mein aisi chhoti chhoti baatein...',
    context: '...hoti rehti hain. But this shaadi? Full-on grand premiere!',
    icon: '🚂',
  },
  {
    id: 'sholay-aadmi',
    movie: 'Sholay',
    dialogue: 'Kitne aadmi the?',
    context: 'Baraat & guest list check: the more, the merrier!',
    icon: '🤠',
  },
];

const ORIGINAL_ADAPTATIONS = [
  'Picture abhi baaki hai... aur shaadi bhi!',
  'Interval khatam. Ab shuru hogi asli love story.',
  'Iss blockbuster ka climax aapke bina adhura hai.',
];

export default function BollywoodDialogues() {
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const [revealedIds, setRevealedIds] = useState({});

  const toggleCard = (id) => {
    setRevealedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="bollywood-dialogues"
      className="scene scene-dark"
      style={styles.section}
      aria-label="The Bollywood Dialogue Experience"
    >
      <div ref={revealRef} className="scene-inner reveal" style={styles.container}>
        <div className="scene-header" style={styles.header}>
          <span className="scene-slate">SCENE 03 &bull; ICONIC LINES</span>
          <h2 className="scene-title">BOLLYWOOD DIALOGUES</h2>
          <p className="scene-subtitle">
            Every great film has unforgettable lines &mdash; tap a card to reveal
          </p>
        </div>

        {/* Interactive Dialogue Cards */}
        <div style={styles.grid}>
          {DIALOGUES.map((item) => {
            const isRevealed = Boolean(revealedIds[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                className="interactive-dialogue-card"
                onClick={() => toggleCard(item.id)}
                aria-expanded={isRevealed}
                style={{
                  ...styles.card,
                  ...(isRevealed ? styles.cardRevealed : {}),
                }}
              >
                <div style={styles.cardTop}>
                  <span style={styles.movieBadge}>{item.movie}</span>
                  <span style={styles.tapHint}>
                    {isRevealed ? 'TAP TO HIDE' : 'TAP TO REVEAL'}
                  </span>
                </div>

                {!isRevealed ? (
                  <div style={styles.hiddenState}>
                    <span style={styles.iconLarge} aria-hidden="true">
                      {item.icon}
                    </span>
                    <span style={styles.revealPrompt}>CLICK FOR DIALOGUE</span>
                  </div>
                ) : (
                  <div style={styles.revealedState}>
                    <p style={styles.dialogueText}>&ldquo;{item.dialogue}&rdquo;</p>
                    <p style={styles.contextText}>{item.context}</p>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Original Wedding Adaptations */}
        <div style={styles.adaptationsWrap}>
          <h3 style={styles.adaptationsHeading}>ORIGINAL SHAADI TAGLINES</h3>
          <div style={styles.quotesList}>
            {ORIGINAL_ADAPTATIONS.map((line) => (
              <blockquote key={line} className="dialogue-quote" style={styles.quoteBox}>
                <span style={styles.reelIcon} aria-hidden="true">
                  🎞️
                </span>
                <span>&ldquo;{line}&rdquo;</span>
              </blockquote>
            ))}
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
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    textAlign: 'left',
    backgroundColor: 'var(--color-charcoal)',
    border: '1px solid var(--alpha-champagne-35)',
    borderLeft: '4px solid var(--color-crimson)',
    padding: '1.5rem',
    minHeight: '190px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    cursor: 'pointer',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
    color: 'inherit',
  },
  cardRevealed: {
    borderColor: 'var(--color-gold)',
    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.75), 0 0 18px rgba(212, 175, 55, 0.2)',
    backgroundColor: '#1E1416',
  },
  cardTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.75rem',
    marginBottom: '1rem',
  },
  movieBadge: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.85rem',
    letterSpacing: '0.18em',
    backgroundColor: 'var(--color-champagne)',
    color: 'var(--color-black)',
    padding: '0.2rem 0.65rem',
  },
  tapHint: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.78rem',
    letterSpacing: '0.18em',
    color: 'var(--color-gold-light)',
    opacity: 0.75,
  },
  hiddenState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '1.25rem 0',
    gap: '0.6rem',
  },
  iconLarge: {
    fontSize: '2.25rem',
  },
  revealPrompt: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '1rem',
    letterSpacing: '0.25em',
    color: 'var(--color-champagne)',
  },
  revealedState: {
    animation: 'fadeIn 0.3s ease-out',
  },
  dialogueText: {
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: '1.25rem',
    lineHeight: 1.4,
    color: 'var(--color-gold)',
    marginBottom: '0.75rem',
  },
  contextText: {
    fontFamily: 'var(--font-inter)',
    fontSize: '0.92rem',
    color: 'var(--color-cream)',
    lineHeight: 1.55,
    opacity: 0.9,
  },
  adaptationsWrap: {
    marginTop: '3.5rem',
    paddingTop: '1.5rem',
  },
  adaptationsHeading: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '1.2rem',
    letterSpacing: '0.3em',
    color: 'var(--color-champagne)',
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  quotesList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '1.25rem',
  },
  quoteBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
    margin: 0,
    padding: '1.25rem 1.4rem',
    backgroundColor: 'var(--color-charcoal)',
    border: '1px solid var(--alpha-champagne-35)',
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: '1.05rem',
    color: 'var(--color-cream)',
  },
  reelIcon: {
    fontSize: '1.35rem',
    flexShrink: 0,
  },
};
