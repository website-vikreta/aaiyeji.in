import useScrollReveal from '../hooks/useScrollReveal';
import { RingsIcon } from './WeddingIcons';

const STORY_CHAPTERS = [
  {
    numeral: 'I',
    title: 'The First Hello',
    text: 'What began as an effortless conversation soon became the favorite part of every single day.',
  },
  {
    numeral: 'II',
    title: 'Stronger Together',
    text: 'Through busy seasons, early mornings, and shared goals, they discovered that together, every challenge is lighter.',
  },
  {
    numeral: 'III',
    title: 'The Perfect Match',
    text: 'With faith at the center and laughter in every moment, two distinct paths aligned into one shared calling.',
  },
  {
    numeral: 'IV',
    title: 'The Promise',
    text: 'Now they step toward the altar to exchange rings, vows, and a lifelong covenant before family and friends.',
  },
];

export default function LoveStory() {
  const revealRef = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="love-story"
      className="wedding-section"
      style={styles.section}
      aria-label="Their Love Story"
    >
      <div ref={revealRef} className="wedding-container reveal">
        <div className="wedding-header">
          <div className="wedding-kicker">THEIR LOVE STORY</div>
          <h2 className="wedding-title">A Forever Kind of Love</h2>
          <p className="wedding-subtitle">
            &ldquo;Love is patient, love is kind&hellip; it always protects, always trusts, always hopes.&rdquo;
          </p>
        </div>

        {/* Editorial Photo Duo */}
        <div style={styles.photoGrid}>
          <div className="wedding-card" style={styles.photoCard}>
            <img
              src="/images/wedding-rings-floral.webp"
              alt="Gold wedding rings resting on ivory silk ribbon with white roses and eucalyptus"
              loading="lazy"
              style={styles.photo}
            />
          </div>
          <div className="wedding-card" style={styles.photoCard}>
            <img
              src="/images/floral-arch-ceremony.webp"
              alt="Christian church altar framed by white roses, lilies, baby's breath, and pillar candles"
              loading="lazy"
              style={styles.photo}
            />
          </div>
        </div>

        {/* Heartfelt Story Chapters */}
        <div style={styles.chaptersGrid}>
          {STORY_CHAPTERS.map((chapter) => (
            <article key={chapter.numeral} className="wedding-card" style={styles.chapterCard}>
              <div style={styles.chapterTop}>
                <span style={styles.numeral}>{chapter.numeral}</span>
                <RingsIcon size={16} color="var(--gold)" />
              </div>
              <h3 style={styles.chapterTitle}>{chapter.title}</h3>
              <p style={styles.chapterText}>{chapter.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: 'var(--bg-cream)',
  },
  photoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2.25rem',
  },
  photoCard: {
    overflow: 'hidden',
    aspectRatio: '16 / 10',
  },
  photo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  chaptersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
    gap: '1.35rem',
  },
  chapterCard: {
    padding: '1.6rem',
  },
  chapterTop: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '0.75rem',
    paddingBottom: '0.6rem',
    borderBottom: '1px solid var(--border-hairline)',
  },
  numeral: {
    fontFamily: 'var(--font-ceremony)',
    fontSize: '1.05rem',
    fontWeight: 600,
    color: 'var(--gold)',
  },
  chapterTitle: {
    fontFamily: 'var(--font-serif)',
    fontWeight: 600,
    fontSize: '1.45rem',
    color: 'var(--ink-primary)',
    marginBottom: '0.45rem',
  },
  chapterText: {
    fontSize: '0.94rem',
    color: 'var(--ink-secondary)',
  },
};
