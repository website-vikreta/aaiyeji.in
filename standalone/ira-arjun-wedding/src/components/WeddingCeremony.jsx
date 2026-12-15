import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { BellsIcon, CrossCrestIcon, RingsIcon } from './WeddingIcons';

const CEREMONY_EVENTS = [
  {
    id: 'wedding',
    event: 'WEDDING CEREMONY',
    subtitle: 'Holy Matrimony & Vows',
    date: 'Date TBA',
    time: 'Evening',
    venue: 'Venue TBA',
    accent: 'var(--burgundy)',
    Icon: CrossCrestIcon,
    description:
      'Sacred vows, exchanged rings, and blessings at the altar surrounded by family and loved ones.',
  },
  {
    id: 'reception',
    event: 'RECEPTION',
    subtitle: 'Dinner, Toasts & Celebration',
    date: 'Date TBA',
    time: 'Night',
    venue: 'Venue TBA',
    accent: 'var(--gold)',
    Icon: BellsIcon,
    description:
      'An evening of candlelight, heartfelt speeches, fine dining, and celebrating the newlyweds.',
  },
  {
    id: 'haldi',
    event: 'HALDI',
    subtitle: 'Morning Blessing',
    date: 'Date TBA',
    time: 'Morning',
    venue: 'Venue TBA',
    accent: 'var(--sage)',
    Icon: RingsIcon,
    description:
      'A joyful morning gathering filled with warmth, laughter, and cherished family traditions.',
  },
  {
    id: 'mehendi',
    event: 'MEHENDI',
    subtitle: 'Afternoon Garden Gathering',
    date: 'Date TBA',
    time: 'Afternoon',
    venue: 'Venue TBA',
    accent: 'var(--sage)',
    Icon: RingsIcon,
    description:
      'Intricate henna artistry, acoustic melodies, and relaxed afternoon moments together.',
  },
];

export default function WeddingCeremony() {
  const revealRef = useScrollReveal({ threshold: 0.1 });
  const [filter, setFilter] = useState('all');
  const [savedIds, setSavedIds] = useState({});

  const visibleEvents =
    filter === 'all'
      ? CEREMONY_EVENTS
      : CEREMONY_EVENTS.filter((e) => e.id === filter);

  const toggleSave = (id) => {
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="wedding-ceremony"
      className="wedding-section"
      aria-label="The Wedding Ceremony"
    >
      <div ref={revealRef} className="wedding-container reveal">
        <div className="wedding-header">
          <div className="wedding-kicker">THE WEDDING CEREMONY</div>
          <h2 className="wedding-title">Order of Celebrations</h2>
          <p className="wedding-subtitle">
            Join us for each sacred moment and joyful gathering.
          </p>
        </div>

        {/* Filter Tabs */}
        <div style={styles.filterRow} role="tablist" aria-label="Filter wedding events">
          <button
            type="button"
            role="tab"
            aria-selected={filter === 'all'}
            onClick={() => setFilter('all')}
            style={{
              ...styles.filterBtn,
              ...(filter === 'all' ? styles.filterBtnActive : null),
            }}
          >
            All Celebrations
          </button>
          {CEREMONY_EVENTS.map((ev) => (
            <button
              key={ev.id}
              type="button"
              role="tab"
              aria-selected={filter === ev.id}
              onClick={() => setFilter(ev.id)}
              style={{
                ...styles.filterBtn,
                ...(filter === ev.id ? styles.filterBtnActive : null),
              }}
            >
              {ev.event}
            </button>
          ))}
        </div>

        <div
          className={
            visibleEvents.length === 1
              ? 'ceremony-grid ceremony-grid--single'
              : 'ceremony-grid'
          }
        >
          {visibleEvents.map((item) => {
            const IconComp = item.Icon;
            const isSaved = Boolean(savedIds[item.id]);
            return (
              <article
                key={item.id}
                className="wedding-card"
                style={{
                  ...styles.card,
                  borderTop: `3px solid ${item.accent}`,
                }}
              >
                <div style={styles.cardHeader}>
                  <span style={{ ...styles.eventTitle, color: item.accent }}>
                    {item.event}
                  </span>
                  <IconComp size={20} color={item.accent} />
                </div>

                <p style={styles.eventSubtitle}>{item.subtitle}</p>
                <p style={styles.eventDesc}>{item.description}</p>

                <dl style={styles.metaGrid}>
                  <div style={styles.metaCell}>
                    <dt style={styles.metaLabel}>DATE</dt>
                    <dd style={styles.metaVal}>{item.date}</dd>
                  </div>
                  <div style={styles.metaCell}>
                    <dt style={styles.metaLabel}>TIME</dt>
                    <dd style={styles.metaVal}>{item.time}</dd>
                  </div>
                  <div style={styles.metaCell}>
                    <dt style={styles.metaLabel}>VENUE</dt>
                    <dd style={styles.metaVal}>{item.venue}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="btn-wedding-outline"
                  onClick={() => toggleSave(item.id)}
                  style={{
                    marginTop: '1.25rem',
                    width: '100%',
                    backgroundColor: isSaved ? 'var(--bg-sage-tint)' : undefined,
                    border: isSaved ? '1px solid var(--sage)' : undefined,
                    color: isSaved ? 'var(--sage)' : undefined,
                  }}
                >
                  {isSaved ? '✓ SAVED TO MY PLAN' : '+ SAVE EVENT'}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const styles = {
  filterRow: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '0.55rem',
    marginBottom: '2.25rem',
  },
  filterBtn: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.8rem',
    fontWeight: 500,
    padding: '0.52rem 1.05rem',
    borderRadius: '999px',
    border: '1px solid var(--border-hairline)',
    backgroundColor: 'var(--bg-card)',
    color: 'var(--ink-secondary)',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  filterBtnActive: {
    backgroundColor: 'var(--burgundy)',
    borderColor: 'var(--burgundy)',
    color: '#ffffff',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    padding: '1.75rem',
    display: 'flex',
    flexDirection: 'column',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.5rem',
    marginBottom: '0.35rem',
  },
  eventTitle: {
    fontFamily: 'var(--font-ceremony)',
    fontWeight: 600,
    fontSize: '1.15rem',
    letterSpacing: '0.12em',
  },
  eventSubtitle: {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: '1.3rem',
    color: 'var(--ink-primary)',
    marginBottom: '0.6rem',
  },
  eventDesc: {
    fontSize: '0.93rem',
    color: 'var(--ink-secondary)',
    flex: 1,
    marginBottom: '1.25rem',
  },
  metaGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '0.75rem',
    paddingTop: '1rem',
    borderTop: '1px solid var(--border-hairline)',
  },
  metaCell: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.15rem',
  },
  metaLabel: {
    fontFamily: 'var(--font-ceremony)',
    fontSize: '0.68rem',
    letterSpacing: '0.14em',
    color: 'var(--ink-muted)',
  },
  metaVal: {
    fontSize: '0.9rem',
    fontWeight: 500,
    color: 'var(--ink-primary)',
  },
};
