import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingConfig } from '../config/weddingConfig';

interface NavSection {
  id: string;
  num: string;
  label: string;
}

const SECTIONS: NavSection[] = [
  { id: 'awakens', num: '01', label: 'The Palace' },
  { id: 'reveal', num: '02', label: 'The Couple' },
  { id: 'story', num: '03', label: 'The Story' },
  { id: 'celebrations', num: '04', label: 'Celebrations' },
  { id: 'destination', num: '05', label: 'Destination' },
  { id: 'guest', num: '06', label: 'Guest Pass' },
  { id: 'finale', num: '07', label: 'Finale' },
];

interface PalaceNavigationProps {
  doorsOpened: boolean;
  onJumpTo: (id: string) => void;
}

export function PalaceNavigation({ doorsOpened, onJumpTo }: PalaceNavigationProps) {
  const [activeId, setActiveId] = useState('awakens');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);

      const offsets = SECTIONS.map((s) => {
        const el = document.getElementById(s.id);
        if (!el) return { id: s.id, dist: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: s.id, dist: Math.abs(rect.top - window.innerHeight * 0.35) };
      });
      offsets.sort((a, b) => a.dist - b.dist);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Luxury Bar */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: doorsOpened || scrolled ? 1 : 0.85 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          padding: scrolled ? '0.85rem 0' : '1.35rem 0',
          background: scrolled
            ? 'linear-gradient(to bottom, rgba(9,7,8,0.92), rgba(9,7,8,0.72))'
            : 'linear-gradient(to bottom, rgba(9,7,8,0.68), transparent)',
          backdropFilter: scrolled ? 'blur(14px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212,175,55,0.14)' : '1px solid transparent',
          transition: 'all 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div
          className="royal-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => onJumpTo('awakens')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              color: '#F5EFE6',
              textAlign: 'left',
            }}
          >
            <span
              className="font-display"
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(212,175,55,0.5)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                letterSpacing: '0.08em',
                color: '#D4AF37',
              }}
            >
              {weddingConfig.couple.monogramInitials[0]}&amp;{weddingConfig.couple.monogramInitials[1]}
            </span>
            <span
              className="font-display"
              style={{
                fontSize: '0.72rem',
                letterSpacing: '0.26em',
                color: '#DFD5C5',
              }}
            >
              {weddingConfig.brand.title}
            </span>
          </button>

          {/* Desktop Chapter Links */}
          <nav
            aria-label="Palace Experiences"
            style={{
              display: 'none',
              alignItems: 'center',
              gap: '1.75rem',
            }}
            className="desktop-nav"
          >
            {SECTIONS.slice(1, 6).map((item) => {
              const active = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onJumpTo(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: active ? '#E5C158' : '#B8AE9F',
                    transition: 'color 0.3s ease',
                    position: 'relative',
                    padding: '0.3rem 0',
                  }}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="navUnderline"
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: 1,
                        background: '#D4AF37',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <button
              type="button"
              onClick={() => onJumpTo('guest')}
              className="font-sans"
              style={{
                padding: '0.55rem 1.15rem',
                fontSize: '0.68rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#070B0E',
                background: '#C8A96A',
                border: '1px solid #C8A96A',
                cursor: 'pointer',
              }}
            >
              RSVP &amp; Pass
            </button>

            <button
              type="button"
              aria-label="Toggle chapter menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="mobile-menu-btn"
              style={{
                background: 'rgba(20,11,13,0.8)',
                border: '1px solid rgba(212,175,55,0.35)',
                color: '#F5EFE6',
                width: 38,
                height: 38,
                display: 'inline-flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                cursor: 'pointer',
              }}
            >
              <span style={{ width: 16, height: 1, background: '#D4AF37' }} />
              <span style={{ width: 12, height: 1, background: '#D4AF37' }} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Side Progress Rail (Desktop) */}
      <aside
        aria-label="Experience progress"
        className="side-rail"
        style={{
          position: 'fixed',
          right: '1.5rem',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 55,
          display: 'none',
          flexDirection: 'column',
          gap: '0.85rem',
        }}
      >
        {SECTIONS.map((s) => {
          const active = activeId === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onJumpTo(s.id)}
              title={`${s.num} · ${s.label}`}
              aria-label={`Jump to ${s.label}`}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: '0.5rem',
                padding: '0.15rem 0',
              }}
            >
              <span
                className="font-sans"
                style={{
                  fontSize: '0.62rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: active ? '#E5C158' : 'transparent',
                  transition: 'color 0.3s ease',
                }}
              >
                {s.num}
              </span>
              <span
                style={{
                  width: active ? 22 : 8,
                  height: 2,
                  background: active ? '#D4AF37' : 'rgba(212,175,55,0.3)',
                  transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </button>
          );
        })}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 75,
              background: 'rgba(9,7,8,0.96)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '2rem',
            }}
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="font-display"
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                background: 'none',
                border: '1px solid rgba(212,175,55,0.4)',
                color: '#F5EFE6',
                padding: '0.5rem 0.9rem',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                cursor: 'pointer',
              }}
            >
              CLOSE
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem', maxWidth: 420, margin: '0 auto', width: '100%' }}>
              <p className="font-display" style={{ fontSize: '0.7rem', letterSpacing: '0.3em', color: '#D4AF37' }}>
                ROYAL CHAPTERS
              </p>
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onJumpTo(s.id);
                  }}
                  style={{
                    background: 'none',
                    border: 'none',
                    borderBottom: '1px solid rgba(212,175,55,0.16)',
                    paddingBottom: '0.9rem',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    color: activeId === s.id ? '#E5C158' : '#F5EFE6',
                  }}
                >
                  <span className="font-editorial" style={{ fontSize: '1.75rem' }}>
                    {s.label}
                  </span>
                  <span className="font-display" style={{ fontSize: '0.72rem', letterSpacing: '0.2em', color: '#B38B45' }}>
                    {s.num}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 960px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
          .side-rail { display: flex !important; }
        }
      `}</style>
    </>
  );
}
