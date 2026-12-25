'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { copy, localizeDigits, type Locale } from '@/lib/content';
import { LogoMark } from '@/components/Ornaments';

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      {open ? (
        <>
          <path d="M5 5l14 14M19 5 5 19" />
        </>
      ) : (
        <>
          <path d="M4 7h16M4 12h16M4 17h10" />
        </>
      )}
    </svg>
  );
}

export default function Header({ locale }: { locale: Locale }) {
  const t = copy[locale].header;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const ids = t.nav.map((item) => item.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0, 0.15, 0.4, 0.75] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [t.nav]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleLanguage = (
    event: MouseEvent<HTMLAnchorElement>,
    target: '/to-ishani-aryaman-wedding/' | '/to-ishani-aryaman-wedding/en/',
    isActive: boolean,
  ) => {
    event.preventDefault();
    if (isActive) return;
    const hash = window.location.hash;
    window.location.assign(`${target}${hash}`);
  };

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-menu-open' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#top" onClick={closeMenu} aria-label={t.brandAria}>
          <LogoMark className="brand-mark" />
          <span className="brand-copy">
            <span className="brand-overline">{t.overline}</span>
            <span className="brand-name">{t.brandName}</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label={t.navAria}>
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : ''}
              aria-current={active === item.id ? 'location' : undefined}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            ref={menuButtonRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
          </button>

          <div className="lang-switch" role="group" aria-label={t.langLabel}>
            <a
              href="/to-ishani-aryaman-wedding/"
              lang="bn"
              hrefLang="bn"
              className={locale === 'bn' ? 'is-active' : ''}
              aria-current={locale === 'bn' ? 'page' : undefined}
              aria-label={locale === 'bn' ? 'বাংলা' : t.langBnAria}
              onClick={(event) => handleLanguage(event, '/to-ishani-aryaman-wedding/', locale === 'bn')}
            >
              বাংলা
            </a>
            <span className="lang-sep" aria-hidden="true" />
            <a
              href="/to-ishani-aryaman-wedding/en/"
              lang="en"
              hrefLang="en"
              className={locale === 'en' ? 'is-active' : ''}
              aria-current={locale === 'en' ? 'page' : undefined}
              aria-label={locale === 'en' ? 'en' : t.langEnAria}
              onClick={(event) => handleLanguage(event, '/to-ishani-aryaman-wedding/en/', locale === 'en')}
            >
              en
            </a>
          </div>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`}>
        <nav aria-label={t.navAria}>
          {t.nav.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : ''}
              onClick={() => {
                setActive(item.id);
                setOpen(false);
              }}
            >
              <span className="mobile-nav-num">{localizeDigits(String(index + 1).padStart(2, '0'), locale)}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="mobile-menu-foot">{t.menuFoot}</p>
      </div>
    </header>
  );
}
