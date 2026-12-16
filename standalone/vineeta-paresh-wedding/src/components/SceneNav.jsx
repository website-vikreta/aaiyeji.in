import { useEffect, useState } from 'react';

const SCENES = [
  { id: 'grand-premiere', label: 'Premiere' },
  { id: 'main-characters', label: 'Starring' },
  { id: 'bollywood-dialogues', label: 'Dialogues' },
  { id: 'shooting-schedule', label: 'Schedule' },
  { id: 'venue-location', label: 'Venue' },
  { id: 'final-credits', label: 'Credits & RSVP' },
];

export default function SceneNav() {
  const [activeId, setActiveId] = useState('grand-premiere');

  useEffect(() => {
    const sections = SCENES.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToScene = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav aria-label="Scene navigation" style={styles.nav} className="scene-nav-desktop">
      {SCENES.map((scene) => {
        const isActive = activeId === scene.id;
        return (
          <button
            key={scene.id}
            type="button"
            onClick={() => scrollToScene(scene.id)}
            aria-label={`Jump to ${scene.label}`}
            title={scene.label}
            style={{
              ...styles.dot,
              ...(isActive ? styles.dotActive : {}),
            }}
          />
        );
      })}
    </nav>
  );
}

const styles = {
  nav: {
    position: 'fixed',
    right: '1.25rem',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 900,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    padding: '0.6rem 0.4rem',
    borderRadius: '999px',
    backgroundColor: 'rgba(10, 10, 10, 0.55)',
    backdropFilter: 'blur(6px)',
    border: '1px solid rgba(212, 175, 55, 0.25)',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    border: '1.5px solid var(--color-champagne)',
    backgroundColor: 'transparent',
    padding: 0,
    cursor: 'pointer',
    transition: 'transform 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease',
  },
  dotActive: {
    backgroundColor: 'var(--color-gold)',
    transform: 'scale(1.35)',
    boxShadow: '0 0 10px rgba(255, 215, 0, 0.75)',
  },
};
