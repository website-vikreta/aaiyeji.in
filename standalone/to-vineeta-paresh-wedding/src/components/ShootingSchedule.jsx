import useScrollReveal from '../hooks/useScrollReveal';

const SCHEDULE_EVENTS = [
  {
    scene: 'SCENE I',
    event: 'HALDI',
    subtitle: 'The Yellow Chapter',
    date: 'Date TBA',
    time: 'Morning',
    venue: 'Venue TBA',
    icon: '☀️',
    color: '#F5C518',
  },
  {
    scene: 'SCENE II',
    event: 'MEHENDI',
    subtitle: 'The Romance Sequence',
    date: 'Date TBA',
    time: 'Afternoon',
    venue: 'Venue TBA',
    icon: '🌿',
    color: '#2E7D32',
  },
  {
    scene: 'SCENE III',
    event: 'WEDDING',
    subtitle: 'The Grand Finale',
    date: 'Date TBA',
    time: 'Evening',
    venue: 'Venue TBA',
    icon: '💍',
    color: '#DC143C',
  },
  {
    scene: 'SCENE IV',
    event: 'RECEPTION',
    subtitle: 'The Afterparty',
    date: 'Date TBA',
    time: 'Night',
    venue: 'Venue TBA',
    icon: '🥂',
    color: '#D4AF37',
  },
];

export default function ShootingSchedule() {
  const revealRef = useScrollReveal({ threshold: 0.1 });

  return (
    <section
      id="shooting-schedule"
      className="scene scene-charcoal"
      style={styles.section}
      aria-label="The Shooting Schedule"
    >
      <div ref={revealRef} className="scene-inner reveal" style={styles.container}>
        <div className="scene-header" style={styles.header}>
          <span className="scene-slate">SCENE 04 &bull; CALL SHEET</span>
          <h2 className="scene-title">THE SHOOTING SCHEDULE</h2>
          <p className="scene-subtitle">Mark your calendars for every scene</p>
        </div>

        <div style={styles.timeline}>
          {/* Vertical gold connector line */}
          <div style={styles.connectorLine} aria-hidden="true" />

          {SCHEDULE_EVENTS.map((item) => (
            <article
              key={item.event}
              className="movie-ticket"
              style={{
                ...styles.card,
                borderLeft: `5px solid ${item.color}`,
              }}
            >
              <div style={styles.cardHeader}>
                <span style={styles.sceneTag}>{item.scene}</span>
                <span style={styles.icon} aria-hidden="true">
                  {item.icon}
                </span>
              </div>

              <h3 style={styles.eventName}>{item.event}</h3>
              <p style={styles.eventSubtitle}>{item.subtitle}</p>

              <dl style={styles.detailsGrid}>
                <div style={styles.detailItem}>
                  <dt style={styles.detailLabel}>DATE</dt>
                  <dd style={styles.detailValue}>{item.date}</dd>
                </div>
                <div style={styles.detailItem}>
                  <dt style={styles.detailLabel}>TIME</dt>
                  <dd style={styles.detailValue}>{item.time}</dd>
                </div>
                <div style={styles.detailItem}>
                  <dt style={styles.detailLabel}>SET / VENUE</dt>
                  <dd style={styles.detailValue}>{item.venue}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    backgroundColor: 'transparent',
    paddingTop: '6rem',
    paddingBottom: '6rem',
  },
  container: {
    maxWidth: '920px',
    width: '100%',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3.5rem',
  },
  timeline: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  connectorLine: {
    display: 'none',
  },
  card: {
    backgroundColor: 'var(--color-black)',
    border: '1px solid var(--alpha-champagne-35)',
    padding: '1.75rem',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: 'var(--shadow-card)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '0.75rem',
  },
  sceneTag: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.85rem',
    letterSpacing: '0.22em',
    color: 'var(--color-champagne)',
    border: '1px solid var(--alpha-champagne-35)',
    padding: '0.15rem 0.6rem',
  },
  icon: {
    fontSize: '1.6rem',
  },
  eventName: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '2.4rem',
    letterSpacing: '0.12em',
    color: 'var(--color-gold)',
    lineHeight: 1.05,
  },
  eventSubtitle: {
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: '1.1rem',
    color: 'var(--color-cream)',
    marginTop: '0.25rem',
    marginBottom: '1rem',
  },
  perforation: {
    margin: '0.75rem 0 1.25rem',
    borderTop: '1px dashed var(--alpha-champagne-35)',
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '0.75rem',
    margin: 0,
  },
  detailItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  detailLabel: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.78rem',
    letterSpacing: '0.2em',
    color: 'var(--color-champagne)',
  },
  detailValue: {
    fontFamily: 'var(--font-inter)',
    fontSize: '0.88rem',
    color: 'var(--color-white)',
    margin: 0,
  },
};
