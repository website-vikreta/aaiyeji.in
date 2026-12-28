'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { copy, localizeDigits, type Locale } from '@/lib/content';
import { Icon } from '@/components/Icons';
import { LogoMark } from '@/components/Ornaments';

export default function Header({ locale }: { locale: Locale }) {
  const t = copy[locale].header;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const base = locale === 'bn' ? '/to-rukmini-aritra-wedding/bn/' : '/to-rukmini-aritra-wedding/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const handleLanguage = (event: MouseEvent<HTMLAnchorElement>, target: '/to-rukmini-aritra-wedding/' | '/to-rukmini-aritra-wedding/bn/', active: boolean) => {
    if (active) {
      event.preventDefault();
      return;
    }
    event.preventDefault();
    const hash = window.location.hash;
    window.location.assign(`${target}${hash}`);
  };

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-menu-open' : ''}`}>
      <div className="header-inner">
        <a className="brand" href={`${base}#top`} aria-label={t.brandAria} onClick={() => setOpen(false)}>
          <LogoMark className="brand-mark" />
          <span className="brand-copy">
            <span className="brand-overline">{t.overline}</span>
            <span className="brand-name">{t.brandName}</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label={t.navAria}>
          {t.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-label={item.aria}>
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
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>

          <div className="lang-switch" role="group" aria-label={t.langLabel}>
            <a
              href="/to-rukmini-aritra-wedding/"
              lang="en"
              hrefLang="en"
              className={locale === 'en' ? 'is-active' : ''}
              aria-current={locale === 'en' ? 'page' : undefined}
              aria-label={locale === 'en' ? 'en' : t.langEnAria}
              onClick={(event) => handleLanguage(event, '/to-rukmini-aritra-wedding/', locale === 'en')}
            >
              en
            </a>
            <a
              href="/to-rukmini-aritra-wedding/bn/"
              lang="bn"
              hrefLang="bn"
              className={locale === 'bn' ? 'is-active' : ''}
              aria-current={locale === 'bn' ? 'page' : undefined}
              aria-label={locale === 'bn' ? 'বাংলা' : t.langBnAria}
              onClick={(event) => handleLanguage(event, '/to-rukmini-aritra-wedding/bn/', locale === 'bn')}
            >
              বাংলা
            </a>
          </div>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`}>
        <nav aria-label={t.navAria}>
          {t.nav.map((item, index) => (
            <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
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
