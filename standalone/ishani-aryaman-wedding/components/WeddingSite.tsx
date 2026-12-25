'use client';

import { useEffect, type MouseEvent as ReactMouseEvent } from 'react';
import { copy, localizeDigits, PALACE_MAP_URL, type Locale } from '@/lib/content';
import Countdown from '@/components/Countdown';
import Header from '@/components/Header';
import RoyalGate from '@/components/RoyalGate';
import SectionHeading from '@/components/SectionHeading';
import {
  BlessingsSection,
  EventsShowcase,
  FeastMenu,
  GallerySection,
  StoryChapters,
} from '@/components/Interactive';
import RsvpForm from '@/components/RsvpForm';
import { HeroBackdrop, LogoMark, MapArt, Monogram, OrnamentDivider } from '@/components/Ornaments';

function CornerFlourish({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
      <path d="M4 4h30M4 4v30M4 14c16 0 26 10 26 26M14 4c0 16 10 26 26 26" opacity=".8" />
      <path d="M4 24c24 0 42 18 42 42M24 4c0 24 18 42 42 42" opacity=".5" />
      <path d="M48 48c6-8 14-8 20 0-6 8-14 8-20 0Z" opacity=".7" />
      <circle cx="58" cy="48" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function WeddingSite({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const h = c.hero;
  const inv = c.invitation;
  const tr = c.travel;
  const r = c.rsvp;
  const f = c.footer;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleFooterLanguage = (event: ReactMouseEvent<HTMLAnchorElement>, target: '/to-ishani-aryaman-wedding/' | '/to-ishani-aryaman-wedding/en/') => {
    event.preventDefault();
    const isSame = (locale === 'bn' && target === '/to-ishani-aryaman-wedding/') || (locale === 'en' && target === '/to-ishani-aryaman-wedding/en/');
    if (isSame) return;
    window.location.assign(`${target}${window.location.hash}`);
  };

  const mapChip = locale === 'bn' ? 'রাজপ্রাসাদ · ৪ কিমি' : 'Palace · 4 km';
  const northLabel = locale === 'bn' ? 'উ' : 'N';

  return (
    <div id="top" className={`site locale-${locale}`} lang={locale}>
      <a className="skip-link" href="#main">
        {c.header.skipLink}
      </a>

      <Header locale={locale} />
      <RoyalGate locale={locale} />

      <main id="main" tabIndex={-1}>
        {/* ---------------------------------------------------------- */}
        {/*  Hero                                                     */}
        {/* ---------------------------------------------------------- */}
        <section className="hero" aria-labelledby="hero-title">
          <HeroBackdrop className="hero-backdrop" />
          <div className="hero-vignette" aria-hidden="true" />

          <div className="container hero-inner">
            <p className="hero-blessing">{h.blessing}</p>
            <p className="hero-kicker">
              <span className="hero-kicker-line" aria-hidden="true" />
              {h.kicker}
              <span className="hero-kicker-line" aria-hidden="true" />
            </p>

            <p className="hero-topline">{h.titleTop}</p>

            <h1 id="hero-title" className="hero-names" aria-label={`${h.bride} ${h.joiner} ${h.groom}`}>
              <span className="hero-name" aria-hidden="true">{h.bride}</span>
              <span className="hero-joiner" aria-hidden="true">
                <i />
                <b>{h.joiner}</b>
                <i />
              </span>
              <span className="hero-name" aria-hidden="true">{h.groom}</span>
            </h1>

            <OrnamentDivider className="hero-divider" />

            <p className="hero-date">{h.date}</p>
            <p className="hero-venue">{h.venue}</p>
            <p className="hero-tagline">{h.tagline}</p>

            <div className="hero-ctas">
              <a className="btn btn--gold" href="#invitation">
                {h.ctaInvite}
                <span aria-hidden="true">↓</span>
              </a>
              <a className="btn btn--ghost-light" href="#story">
                {h.ctaStory}
              </a>
            </div>

            <Countdown locale={locale} />

            <a className="hero-scroll" href="#invitation">
              <span>{h.scroll}</span>
              <i aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        {/*  Royal invitation                                         */}
        {/* ---------------------------------------------------------- */}
        <section id="invitation" className="section section--parchment invitation-section">
          <div className="pattern-dots" aria-hidden="true" />
          <div className="container">
            <SectionHeading kicker={inv.kicker} title={inv.title} sub={inv.sub} />

            <div className="invitation-layout">
              <article className="edict">
                <CornerFlourish className="edict-corner edict-corner--tl" />
                <CornerFlourish className="edict-corner edict-corner--tr" />
                <CornerFlourish className="edict-corner edict-corner--bl" />
                <CornerFlourish className="edict-corner edict-corner--br" />

                <p className="edict-kicker">{inv.edictKicker}</p>
                <p className="edict-invocation">{inv.invocation}</p>
                <OrnamentDivider className="edict-divider" />

                <p className="edict-line edict-line--top">{inv.requestTop}</p>

                <div className="edict-person">
                  <p className="edict-parents">{inv.brideParents}</p>
                  <p className="edict-name">{inv.brideName}</p>
                </div>

                <p className="edict-join">{inv.requestMid}</p>

                <div className="edict-person">
                  <p className="edict-parents">{inv.groomParents}</p>
                  <p className="edict-name">{inv.groomName}</p>
                </div>

                <p className="edict-body">{inv.requestBottom}</p>

                <span className="edict-mark" aria-hidden="true">✦</span>

                <p className="edict-date">{inv.dateLine}</p>
                <p className="edict-venue">{inv.venueLine}</p>

                <p className="edict-closing">{inv.closing}</p>
                <p className="edict-signature">{inv.signature}</p>
              </article>

              <aside className="invitation-aside" aria-label={inv.asideKicker}>
                <div className="aside-seal" aria-hidden="true">
                  <Monogram locale={locale} />
                </div>
                <p className="aside-kicker">{inv.asideKicker}</p>

                <div className="aside-muhurat">
                  <span>{inv.asideMuhuratLabel}</span>
                  <strong>{inv.asideMuhuratTime}</strong>
                  <p>{inv.asideMuhuratDate}</p>
                </div>

                <OrnamentDivider className="aside-divider" />

                <dl className="aside-list">
                  <div>
                    <dt>{inv.asideVenueLabel}</dt>
                    <dd>{inv.asideVenue}</dd>
                  </div>
                  <div>
                    <dt>{inv.asideDressLabel}</dt>
                    <dd>{inv.asideDress}</dd>
                  </div>
                  <div>
                    <dt>{inv.asideRsvpLabel}</dt>
                    <dd>{inv.asideRsvp}</dd>
                  </div>
                </dl>

                <p className="aside-quote">{inv.quote}</p>
              </aside>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        {/*  Story, events and feast                                  */}
        {/* ---------------------------------------------------------- */}
        <StoryChapters locale={locale} />
        <EventsShowcase locale={locale} />
        <FeastMenu locale={locale} />

        {/* ---------------------------------------------------------- */}
        {/*  Travel                                                   */}
        {/* ---------------------------------------------------------- */}
        <section id="travel" className="section section--sand travel-section">
          <div className="container">
            <SectionHeading kicker={tr.kicker} title={tr.title} sub={tr.sub} />

            <div className="travel-layout">
              <div className="travel-info">
                <p className="travel-place">{tr.place}</p>
                <p className="travel-address">{tr.address}</p>

                <h3 className="travel-subtitle">{tr.routeTitle}</h3>
                <ol className="route-list">
                  {tr.routes.map((route, index) => (
                    <li key={route.label}>
                      <span className="route-num" aria-hidden="true">
                        {localizeDigits(String(index + 1).padStart(2, '0'), locale)}
                      </span>
                      <div className="route-copy">
                        <h4>{route.label}</h4>
                        <p className="route-value">{route.value}</p>
                        <p className="route-note">{route.note}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="stay-card">
                  <h3>{tr.stayTitle}</h3>
                  <p>{tr.stayText}</p>
                </div>

                <a className="btn btn--wine" href={PALACE_MAP_URL} target="_blank" rel="noopener noreferrer">
                  {tr.mapCta}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <figure className="map-figure">
                <MapArt
                  labels={tr.mapLabels}
                  ariaLabel={tr.mapAlt}
                  chip={mapChip}
                  north={northLabel}
                  className="map-svg"
                />
                <figcaption>{tr.mapNote}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <GallerySection locale={locale} />
        <BlessingsSection locale={locale} />

        {/* ---------------------------------------------------------- */}
        {/*  RSVP                                                     */}
        {/* ---------------------------------------------------------- */}
        <section id="rsvp" className="section section--emerald rsvp-section">
          <div className="rsvp-pattern" aria-hidden="true" />
          <div className="container rsvp-layout">
            <div className="rsvp-intro">
              <p className="section-kicker section-kicker--left">{r.kicker}</p>
              <h2 className="section-title">{r.title}</h2>
              <OrnamentDivider className="rsvp-divider" />
              <p className="rsvp-sub">{r.sub}</p>
              <p className="rsvp-deadline">{r.deadline}</p>

              <div className="privacy-card">
                <span className="privacy-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3l7 3v5c0 4.6-2.9 8.2-7 10-4.1-1.8-7-5.4-7-10V6l7-3Z" />
                    <path d="M9 12l2.2 2.2L15.2 10" />
                  </svg>
                </span>
                <div>
                  <h3>{r.privacyTitle}</h3>
                  <p>{r.privacyText}</p>
                </div>
              </div>

              <div className="rsvp-aside-quote">
                <Monogram locale={locale} className="rsvp-mono" />
                <p>“{f.quote}”</p>
              </div>
            </div>

            <div className="rsvp-card">
              <RsvpForm locale={locale} />
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------ */}
      {/*  Footer                                                      */}
      {/* ------------------------------------------------------------ */}
      <footer className="site-footer">
        <div className="footer-pattern" aria-hidden="true" />
        <div className="container footer-inner">
          <div className="footer-brand">
            <LogoMark className="footer-logo" />
            <p className="footer-names">{f.names}</p>
            <p className="footer-date">
              {f.date} · {f.venue}
            </p>
            <p className="footer-quote">“{f.quote}”</p>
            <p className="footer-hashtag">{f.hashtag}</p>
          </div>

          <nav className="footer-col" aria-label={f.navTitle}>
            <h3>{f.navTitle}</h3>
            <ul>
              {c.header.nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3>{f.langTitle}</h3>
            <ul className="footer-lang">
              <li>
                <a
                  href="/to-ishani-aryaman-wedding/"
                  lang="bn"
                  hrefLang="bn"
                  className={locale === 'bn' ? 'is-active' : ''}
                  aria-current={locale === 'bn' ? 'page' : undefined}
                  onClick={(event) => handleFooterLanguage(event, '/to-ishani-aryaman-wedding/')}
                >
                  বাংলা
                </a>
              </li>
              <li>
                <a
                  href="/to-ishani-aryaman-wedding/en/"
                  lang="en"
                  hrefLang="en"
                  className={locale === 'en' ? 'is-active' : ''}
                  aria-current={locale === 'en' ? 'page' : undefined}
                  onClick={(event) => handleFooterLanguage(event, '/to-ishani-aryaman-wedding/en/')}
                >
                  en
                </a>
              </li>
            </ul>
            <a className="footer-top-link" href="#top">
              {f.backTop} <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <p>
            Made with love by <a href="https://aaiyeji.in" target="_blank" rel="noreferrer">Aaiyeji.in</a>
          </p>
          <p className="footer-blessing">{f.blessing}</p>
        </div>
      </footer>
    </div>
  );
}
