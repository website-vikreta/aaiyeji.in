import useScrollReveal from '../hooks/useScrollReveal';
import { SubtleDumbbellIcon } from './WeddingIcons';

const COUPLE = [
  {
    id: 'ira',
    title: 'THE BRIDE',
    name: 'Ira',
    role: 'Content Agent',
    image: '/images/ira-bride-portrait.webp',
    imageAlt:
      'Editorial bridal portrait of Ira in an ivory lace and satin Christian wedding gown holding white roses',
    bio: 'Thoughtful storyteller, radiant spirit, and the heart behind every meaningful detail of their life together.',
  },
  {
    id: 'arjun',
    title: 'THE GROOM',
    name: 'Arjun',
    role: 'Sales Agent',
    image: '/images/arjun-groom-portrait.webp',
    imageAlt:
      'Editorial groom portrait of Arjun in a tailored formal black tuxedo with a white rose boutonniere',
    bio: 'Steady, warm, and endlessly devoted—the one who turns every shared dream into a promise kept.',
  },
];

export default function BrideAndGroom() {
  const revealRef = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="bride-and-groom"
      className="wedding-section"
      aria-label="The Bride and Groom"
    >
      <div ref={revealRef} className="wedding-container reveal">
        <div className="wedding-header">
          <div className="wedding-kicker">THE BRIDE &amp; GROOM</div>
          <h2 className="wedding-title">Ira &amp; Arjun</h2>
          <p className="wedding-subtitle">
            United in faith, love, and a lifetime of shared grace.
          </p>
        </div>

        <div style={styles.grid}>
          {COUPLE.map((person) => (
            <article key={person.id} className="wedding-card" style={styles.card}>
              <div style={styles.portraitWrap}>
                <img
                  src={person.image}
                  alt={person.imageAlt}
                  loading="lazy"
                  className="color-portrait"
                  style={styles.portrait}
                />
              </div>

              <div style={styles.cardBody}>
                <span style={styles.personLabel}>{person.title}</span>
                <h3 style={styles.personName}>{person.name}</h3>
                <p style={styles.personRole}>{person.role}</p>
                <p style={styles.personBio}>{person.bio}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Subtle 15% Fitness Identity Note */}
        <div style={styles.subtleNote}>
          <SubtleDumbbellIcon size={16} color="var(--sage)" />
          <span>
            <strong>The Perfect Match</strong> — A partnership stronger than any workout.
          </span>
        </div>
      </div>
    </section>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
    gap: '2rem',
  },
  card: {
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  portraitWrap: {
    aspectRatio: '3 / 4',
    overflow: 'hidden',
    backgroundColor: 'var(--bg-cream)',
  },
  portrait: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center top',
  },
  cardBody: {
    padding: '1.75rem',
    textAlign: 'center',
  },
  personLabel: {
    fontFamily: 'var(--font-ceremony)',
    fontSize: '0.72rem',
    letterSpacing: '0.22em',
    color: 'var(--gold)',
  },
  personName: {
    fontFamily: 'var(--font-serif)',
    fontWeight: 600,
    fontSize: '2.25rem',
    color: 'var(--ink-primary)',
    marginTop: '0.25rem',
    lineHeight: 1.1,
  },
  personRole: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.82rem',
    fontWeight: 500,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--sage)',
    marginTop: '0.35rem',
    marginBottom: '0.9rem',
  },
  personBio: {
    fontSize: '0.96rem',
    color: 'var(--ink-secondary)',
    maxWidth: '380px',
    margin: '0 auto',
  },
  subtleNote: {
    marginTop: '2.25rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.6rem',
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: '1.12rem',
    color: 'var(--sage)',
    backgroundColor: 'var(--bg-sage-tint)',
    border: '1px solid var(--sage-border)',
    padding: '0.85rem 1.5rem',
    borderRadius: '999px',
    maxWidth: '560px',
    marginLeft: 'auto',
    marginRight: 'auto',
    textAlign: 'center',
  },
};
