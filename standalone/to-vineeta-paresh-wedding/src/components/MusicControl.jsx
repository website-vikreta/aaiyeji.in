import { useState } from 'react';

export default function MusicControl({ isPlaying, onToggle }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={styles.wrapper}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {(hovered || isPlaying) && (
        <div style={styles.trackPill} aria-hidden="true">
          <span style={styles.trackNote}>{isPlaying ? '♪ NOW PLAYING' : '♪ SOUNDTRACK'}</span>
          <span style={styles.trackTitle}>Deewangi Deewangi</span>
        </div>
      )}

      <div style={styles.btnCol}>
        <button
          type="button"
          onClick={onToggle}
          title={
            isPlaying
              ? 'Pause Deewangi Deewangi'
              : 'Play Deewangi Deewangi – Om Shanti Om'
          }
          aria-label={
            isPlaying ? 'Pause background music' : 'Play background music'
          }
          aria-pressed={isPlaying}
          style={{
            ...styles.button,
            ...(isPlaying ? styles.buttonPlaying : {}),
          }}
        >
          {isPlaying ? (
            <span style={styles.eqWrap} aria-hidden="true">
              <span className="eq-bar" style={{ animationDelay: '0s' }} />
              <span className="eq-bar" style={{ animationDelay: '0.2s' }} />
              <span className="eq-bar" style={{ animationDelay: '0.4s' }} />
            </span>
          ) : (
            <span style={styles.icon} aria-hidden="true">
              ♫
            </span>
          )}
        </button>
        <span style={styles.label} aria-hidden="true">
          {isPlaying ? 'PAUSE' : 'MUSIC'}
        </span>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    position: 'fixed',
    bottom: '1.5rem',
    right: '1.5rem',
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  trackPill: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    padding: '0.45rem 0.85rem',
    borderRadius: '6px',
    backgroundColor: 'rgba(10, 10, 10, 0.86)',
    backdropFilter: 'blur(8px)',
    border: '1px solid rgba(212, 175, 55, 0.45)',
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.7)',
    pointerEvents: 'none',
  },
  trackNote: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.68rem',
    letterSpacing: '0.18em',
    color: 'var(--color-champagne)',
  },
  trackTitle: {
    fontFamily: 'var(--font-playfair)',
    fontStyle: 'italic',
    fontSize: '0.82rem',
    color: 'var(--color-cream)',
    whiteSpace: 'nowrap',
  },
  btnCol: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.25rem',
  },
  button: {
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    border: '2px solid var(--color-champagne)',
    backgroundColor: 'rgba(18, 6, 8, 0.9)',
    backdropFilter: 'blur(8px)',
    color: 'var(--color-gold)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: '0 4px 18px rgba(0, 0, 0, 0.75), 0 0 14px rgba(212, 175, 55, 0.28)',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
  },
  buttonPlaying: {
    borderColor: 'var(--color-gold)',
    boxShadow: '0 0 24px rgba(255, 215, 0, 0.55), 0 0 12px rgba(220, 20, 60, 0.45)',
    transform: 'scale(1.06)',
  },
  icon: {
    fontSize: '1.25rem',
    lineHeight: 1,
  },
  eqWrap: {
    display: 'inline-flex',
    alignItems: 'flex-end',
    gap: '3px',
    height: '16px',
  },
  label: {
    fontFamily: 'var(--font-bebas)',
    fontSize: '0.68rem',
    letterSpacing: '0.2em',
    color: 'var(--color-champagne)',
    textShadow: '0 1px 4px rgba(0, 0, 0, 0.9)',
  },
};
