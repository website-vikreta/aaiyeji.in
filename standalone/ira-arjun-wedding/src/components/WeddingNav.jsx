import { useEffect, useState } from 'react';
import { RingsIcon } from './WeddingIcons';

const NAV_ITEMS = [
  { id: 'wedding-invitation', label: 'Invitation' },
  { id: 'bride-and-groom', label: 'Bride & Groom' },
  { id: 'love-story', label: 'Love Story' },
  { id: 'wedding-ceremony', label: 'Ceremonies' },
  { id: 'wedding-venue', label: 'Venue' },
  { id: 'final-promise', label: 'RSVP' },
];

export default function WeddingNav() {
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState('wedding-invitation');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0;
      setScrollPct(pct);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        <a href="#wedding-invitation" style={styles.brand}>
          <RingsIcon size={18} color="var(--gold)" />
          <span>ARJUN &amp; IRA</span>
        </a>

        <nav aria-label="Wedding sections" className="nav-links-desktop">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                style={{
                  ...styles.navLink,
                  ...(isActive ? styles.navLinkActive : null),
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="btn-wedding-outline nav-toggle-mobile"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          style={styles.mobileBtn}
        >
          {mobileOpen ? 'CLOSE' : 'MENU ▾'}
        </button>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile wedding sections" style={styles.mobileDrawer}>
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                style={{
                  ...styles.mobileLink,
                  ...(isActive ? styles.navLinkActive : null),
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}

      <div style={styles.progressTrack} aria-hidden="true">
        <div style={{ ...styles.progressFill, width: `${scrollPct}%` }} />
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.94)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border-hairline)',
  },
  inner: {
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '0.75rem 1.25rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
  },
  brand: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.55rem',
    fontFamily: 'var(--font-ceremony)',
    fontWeight: 600,
    fontSize: '1rem',
    letterSpacing: '0.18em',
    color: 'var(--ink-primary)',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  },
  navLink: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.82rem',
    fontWeight: 500,
    letterSpacing: '0.04em',
    color: 'var(--ink-secondary)',
    textDecoration: 'none',
    padding: '0.4rem 0.75rem',
    borderRadius: '999px',
    whiteSpace: 'nowrap',
    transition: 'color 0.2s ease, background-color 0.2s ease',
  },
  navLinkActive: {
    color: 'var(--burgundy)',
    backgroundColor: 'var(--burgundy-tint)',
  },
  mobileBtn: {
    padding: '0.42rem 0.9rem',
    fontSize: '0.72rem',
  },
  mobileDrawer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '0.5rem',
    padding: '0.85rem 1.25rem 1rem',
    borderTop: '1px solid var(--border-hairline)',
    backgroundColor: 'var(--bg-ivory)',
  },
  mobileLink: {
    fontFamily: 'var(--font-sans)',
    fontSize: '0.84rem',
    fontWeight: 500,
    color: 'var(--ink-primary)',
    textDecoration: 'none',
    padding: '0.55rem 0.85rem',
    borderRadius: '8px',
    border: '1px solid var(--border-hairline)',
    backgroundColor: 'var(--bg-card)',
    textAlign: 'center',
  },
  progressTrack: {
    width: '100%',
    height: '2px',
    backgroundColor: 'rgba(10, 10, 10, 0.1)',
  },
  progressFill: {
    height: '100%',
    background: '#0a0a0a',
    transition: 'width 0.12s linear',
  },
};
