import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';

const SECTION_IDS = ['home', 'couple', 'celebrations', 'gallery', 'venue', 'rsvp'];

export default function Navbar({ t, language, onLanguageChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navItems = [
    { id: 'home', href: '#home', label: t.nav.home },
    { id: 'couple', href: '#couple', label: t.nav.couple },
    { id: 'celebrations', href: '#celebrations', label: t.nav.celebrations },
    { id: 'gallery', href: '#gallery', label: t.nav.gallery },
    { id: 'venue', href: '#venue', label: t.nav.venue },
    { id: 'rsvp', href: '#rsvp', label: t.nav.rsvp },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`navbar ${scrolled || menuOpen ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" onClick={handleLinkClick}>
          <span>Sakshi</span>
          <span className="navbar__brand-amp">&amp;</span>
          <span>Nikhil</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          {navItems.map((item, idx) => (
            <div key={item.href} className="navbar__item">
              <a
                href={item.href}
                className={`navbar__link ${activeId === item.id ? 'is-active' : ''}`}
              >
                {item.label}
                {activeId === item.id && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="navbar__active-bar"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
              {idx < navItems.length - 1 && (
                <span className="navbar__sep" aria-hidden="true">
                  &#9670;
                </span>
              )}
            </div>
          ))}
        </nav>

        <div className="navbar__actions">
          <LanguageSwitcher language={language} onChange={onLanguageChange} />
          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="navbar__mobile-overlay"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`navbar__mobile-link ${activeId === item.id ? 'is-active' : ''}`}
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
