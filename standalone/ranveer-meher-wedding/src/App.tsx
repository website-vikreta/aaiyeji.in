import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { dholAudio } from './audio/dholAudio';
import { DholStudioSection } from './components/DholStudioSection';
import { InvitationOpening } from './components/InvitationOpening';
import { PageTurnAlbumGallery } from './components/PageTurnAlbumGallery';
import { RsvpPatrikaSection } from './components/RsvpPatrikaSection';
import { ScrollBaraatMap } from './components/ScrollBaraatMap';
import { GalleryPhoto, WEDDING_CONFIG } from './data/wedding';

gsap.registerPlugin(ScrollTrigger);

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdown(): CountdownState {
  const diff = Math.max(0, new Date(WEDDING_CONFIG.dateISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function App() {
  const heroImgRef = useRef<HTMLImageElement | null>(null);
  const brideParallaxRef = useRef<HTMLDivElement | null>(null);
  const groomParallaxRef = useRef<HTMLDivElement | null>(null);

  const [navScrolled, setNavScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown);
  const [isGroovePlaying, setIsGroovePlaying] = useState(false);
  const [activeBeatSide, setActiveBeatSide] = useState<'dagga' | 'tilli' | 'both' | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 64);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tickerFn = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Hero slow downward photographic parallax
      if (heroImgRef.current) {
        gsap.to(heroImgRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Couple portraits moving at distinct parallax speeds
      if (brideParallaxRef.current) {
        gsap.fromTo(
          brideParallaxRef.current,
          { y: 24 },
          {
            y: -26,
            ease: 'none',
            scrollTrigger: {
              trigger: '#couple',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (groomParallaxRef.current) {
        gsap.fromTo(
          groomParallaxRef.current,
          { y: -18 },
          {
            y: 28,
            ease: 'none',
            scrollTrigger: {
              trigger: '#couple',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // Editorial image clip-path reveal + subtle scale settle
      gsap.utils.toArray<HTMLElement>('.reveal-frame').forEach((frame) => {
        const img = frame.querySelector('img');
        gsap.fromTo(
          frame,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.75 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 86%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.09 },
            {
              scale: 1,
              duration: 1.4,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: frame,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }
      });

      // Subtle background parallax inside dedicated frames
      gsap.utils.toArray<HTMLElement>('.parallax-img-wrap').forEach((wrap) => {
        const img = wrap.querySelector('.parallax-img');
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // Staggered typography reveals
      gsap.utils.toArray<HTMLElement>('.ed-reveal').forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      dholAudio.stopGroove();
    };
  }, []);

  const toggleGroove = () => {
    if (isGroovePlaying) {
      dholAudio.stopGroove();
      setIsGroovePlaying(false);
      setActiveBeatSide(null);
    } else {
      setIsGroovePlaying(true);
      dholAudio.startGroove((side) => {
        setActiveBeatSide(side);
        window.setTimeout(() => setActiveBeatSide(null), 110);
      });
    }
  };

  const navItems = [
    { href: '#couple', label: 'The Couple' },
    { href: '#celebrations', label: 'Celebrations' },
    { href: '#dhol-studio', label: 'Dhol Studio' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#venue', label: 'Venue' },
    { href: '#rsvp', label: 'RSVP' },
  ];

  // Alternating luxury tonal sequence across the 5 events
  const chapterTones: Array<'ivory' | 'champagne' | 'burgundy'> = [
    'champagne',
    'ivory',
    'burgundy',
    'ivory',
    'champagne',
  ];

  return (
    <div>
      {/* ==================== PARALLAX INVITATION OPENING ==================== */}
      <InvitationOpening />

      {/* ==================== MINIMAL LUXURY NAVIGATION ==================== */}
      <nav className={`lux-nav ${navScrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
        <a href="#hero" className="lux-nav-brand">
          Ranveer &amp; Meher
        </a>

        <div className="lux-nav-links">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="lux-nav-link">
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="lux-mobile-toggle"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
        >
          Menu
        </button>
      </nav>

      {/* Mobile Editorial Drawer */}
      {mobileMenuOpen && (
        <div className="lux-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '1.35rem',
              right: '1.5rem',
              background: 'transparent',
              border: '1px solid rgba(232,217,190,0.45)',
              color: '#F5F0E7',
              padding: '0.45rem 0.9rem',
              fontSize: '0.72rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Close
          </button>

          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-display"
              style={{
                color: '#F5F0E7',
                textDecoration: 'none',
                fontSize: '1.85rem',
                letterSpacing: '0.06em',
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      {/* ==================== HERO: FULL-VIEWPORT CINEMA OPENING ==================== */}
      <header id="hero" className="lux-hero">
        <div className="lux-hero-media">
          <img
            ref={heroImgRef}
            src={WEDDING_CONFIG.heroPhoto}
            alt="Ranveer and Meher together in the sunlit palace gardens at golden hour"
          />
        </div>
        <div className="lux-hero-scrim" aria-hidden="true" />

        {/* Small Monogram & Gurmukhi Invocation */}
        <div className="lux-hero-monogram">
          <span
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              color: '#E8D9BE',
            }}
          >
            R &amp; M
          </span>
          <span
            className="font-gurmukhi"
            style={{ fontSize: '0.88rem', color: 'rgba(245, 240, 231, 0.85)', letterSpacing: '0.04em' }}
          >
            {WEDDING_CONFIG.invocation.gurmukhi}
          </span>
        </div>

        {/* Center Editorial Title & Date */}
        <div className="lux-hero-content">
          <h1 className="lux-hero-names">
            {WEDDING_CONFIG.groom.firstName}
            <span className="lux-hero-amp">&amp;</span>
            {WEDDING_CONFIG.bride.firstName}
          </h1>

          <div className="lux-hero-sub">
            <p
              className="font-editorial"
              style={{
                fontSize: 'clamp(1.12rem, 2vw, 1.42rem)',
                fontStyle: 'italic',
                color: 'rgba(245, 240, 231, 0.92)',
                margin: '0 auto 0.85rem',
                maxWidth: '540px',
                lineHeight: 1.55,
              }}
            >
              Together with their families, invite you to celebrate three days of royal Punjabi
              tradition, music, and sacred vows.
            </p>
            <p
              style={{
                fontSize: '0.76rem',
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: '#E8D9BE',
                margin: 0,
              }}
            >
              {WEDDING_CONFIG.dateRangeLabel} · {WEDDING_CONFIG.venue.name}, Patiala
            </p>
          </div>
        </div>

        {/* Single Understated Scroll Indicator */}
        <a href="#couple" className="lux-scroll-cue" aria-label="Scroll to The Couple section">
          <span style={{ fontSize: '0.68rem', letterSpacing: '0.26em', textTransform: 'uppercase' }}>
            Scroll to unfold
          </span>
          <span className="lux-scroll-line" aria-hidden="true" />
        </a>
      </header>

      {/* ==================== SECTION A: THE COUPLE ==================== */}
      <section id="couple" className="couple-editorial">
        <div className="ed-container">
          {/* Dominant Full-Height Portrait + Bride Introduction */}
          <div className="couple-top-grid">
            <div ref={brideParallaxRef} className="reveal-frame couple-dominant-photo">
              <img
                src={WEDDING_CONFIG.bride.photo}
                alt={WEDDING_CONFIG.bride.fullName}
                className="cinema-img"
                style={{ objectPosition: 'center top' }}
                loading="lazy"
              />
            </div>

            <div className="ed-reveal" style={{ paddingBottom: '1rem' }}>
              <p className="eyebrow" style={{ margin: '0 0 1rem' }}>
                <span className="font-gurmukhi" style={{ letterSpacing: '0.04em', marginRight: '0.5rem' }}>
                  ਰੱਬ ਨੇ ਬਣਾਈ ਜੋੜੀ
                </span>
                · The Union
              </p>

              <h2
                className="font-display"
                style={{
                  fontSize: 'clamp(2.4rem, 4.8vw, 4rem)',
                  fontWeight: 400,
                  lineHeight: 1.04,
                  margin: '0 0 1.65rem',
                  color: '#451B27',
                }}
              >
                Two Families,<br />One Heritage
              </h2>

              <p
                className="font-editorial"
                style={{
                  fontSize: '1.28rem',
                  lineHeight: 1.72,
                  color: '#2C1119',
                  margin: '0 0 2.5rem',
                  maxWidth: '460px',
                }}
              >
                Born of shared winters between Chandigarh and Patiala, our story unfolds under the
                sandstone arches of Baradari, surrounded by elders’ blessings, heirloom textiles, and
                timeless music.
              </p>

              <div
                style={{
                  borderTop: '1px solid rgba(173, 137, 81, 0.35)',
                  paddingTop: '1.4rem',
                }}
              >
                <div className="eyebrow" style={{ color: '#451B27', marginBottom: '0.35rem' }}>
                  The Bride · Dulhan
                </div>
                <div
                  className="font-display"
                  style={{ fontSize: '1.75rem', color: '#2C1119', marginBottom: '0.3rem' }}
                >
                  {WEDDING_CONFIG.bride.fullName}
                </div>
                <div
                  className="font-editorial"
                  style={{ fontSize: '1.14rem', fontStyle: 'italic', color: '#5C3A43' }}
                >
                  {WEDDING_CONFIG.bride.parents} · {WEDDING_CONFIG.bride.city}
                </div>
              </div>
            </div>
          </div>

          {/* Staggered Second Portrait (Groom) + Supporting Family Introduction */}
          <div className="couple-secondary-grid">
            <div className="ed-reveal" style={{ maxWidth: '460px' }}>
              <div
                style={{
                  borderTop: '1px solid rgba(173, 137, 81, 0.35)',
                  paddingTop: '1.5rem',
                  marginBottom: '2.5rem',
                }}
              >
                <div className="eyebrow" style={{ color: '#451B27', marginBottom: '0.35rem' }}>
                  The Groom · Dulha
                </div>
                <div
                  className="font-display"
                  style={{ fontSize: '1.75rem', color: '#2C1119', marginBottom: '0.3rem' }}
                >
                  {WEDDING_CONFIG.groom.fullName}
                </div>
                <div
                  className="font-editorial"
                  style={{ fontSize: '1.14rem', fontStyle: 'italic', color: '#5C3A43' }}
                >
                  {WEDDING_CONFIG.groom.parents} · {WEDDING_CONFIG.groom.city}
                </div>
              </div>

              <p
                className="font-editorial"
                style={{
                  fontSize: '1.22rem',
                  lineHeight: 1.72,
                  color: '#5C3A43',
                  margin: 0,
                }}
              >
                {WEDDING_CONFIG.invocation.english}. We joyfully welcome our dearest family and
                friends to Patiala for three unforgettable days.
              </p>
            </div>

            <div ref={groomParallaxRef} className="reveal-frame couple-secondary-photo">
              <img
                src={WEDDING_CONFIG.groom.photo}
                alt={WEDDING_CONFIG.groom.fullName}
                className="cinema-img"
                style={{ objectPosition: 'center top' }}
                loading="lazy"
              />
            </div>
          </div>

          {/* Understated Editorial Countdown */}
          <div className="countdown-strip" aria-label="Countdown to wedding muhurat">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Minutes', value: countdown.minutes },
              { label: 'Seconds', value: countdown.seconds },
            ].map((unit) => (
              <div key={unit.label} className="countdown-cell">
                <div
                  className="font-display"
                  style={{ fontSize: 'clamp(1.75rem, 3.6vw, 2.85rem)', color: '#451B27', lineHeight: 1 }}
                >
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="eyebrow" style={{ marginTop: '0.55rem', fontSize: '0.66rem' }}>
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SECTION B: OUR CELEBRATION (CHAPTERS) ==================== */}
      <section id="celebrations" aria-label="Wedding celebrations">
        <div
          style={{
            backgroundColor: '#F5F0E7',
            padding: '4.5rem 0 3.5rem',
            borderTop: '1px solid rgba(173, 137, 81, 0.25)',
          }}
        >
          <div className="ed-container ed-reveal">
            <p className="eyebrow" style={{ margin: '0 0 0.75rem' }}>
              19 – 21 February 2027 · Patiala
            </p>
            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2.3rem, 4.8vw, 4rem)',
                fontWeight: 400,
                lineHeight: 1.06,
                margin: 0,
                color: '#451B27',
              }}
            >
              Our Celebration
            </h2>
          </div>
        </div>

        {WEDDING_CONFIG.ceremonies.map((event, idx) => {
          const tone = chapterTones[idx % chapterTones.length];
          const isReversed = idx % 2 === 1;
          const isDark = tone === 'burgundy';
          const isPortraitPhoto =
            event.photo.includes('mehendi') ||
            event.photo.includes('pheras') ||
            event.photo.includes('reception');

          return (
            <article key={event.id} className={`celebration-chapter tone-${tone}`}>
              <div className="ed-container">
                <div className={`chapter-grid ${isReversed ? 'is-reversed' : ''}`}>
                  {/* Chapter Large Photography */}
                  <div
                    className={`chapter-media reveal-frame parallax-img-wrap chapter-photo-box ${
                      isPortraitPhoto ? 'is-portrait' : ''
                    }`}
                  >
                    <img
                      src={event.photo}
                      alt={event.title}
                      className="cinema-img parallax-img"
                      style={{ objectPosition: 'center 25%' }}
                      loading="lazy"
                    />
                  </div>

                  {/* Chapter Editorial Details */}
                  <div className="ed-reveal">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.85rem',
                        marginBottom: '0.85rem',
                      }}
                    >
                      <span className={isDark ? 'eyebrow-light' : 'eyebrow'}>
                        Chapter 0{idx + 1}
                      </span>
                      <span
                        className="font-gurmukhi"
                        style={{
                          fontSize: '0.95rem',
                          color: isDark ? '#E8D9BE' : '#AD8951',
                        }}
                      >
                        {event.gurmukhi}
                      </span>
                    </div>

                    <h3
                      className="font-display"
                      style={{
                        fontSize: 'clamp(2rem, 3.8vw, 3.1rem)',
                        fontWeight: 400,
                        lineHeight: 1.08,
                        margin: '0 0 0.55rem',
                        color: isDark ? '#F5F0E7' : '#451B27',
                      }}
                    >
                      {event.title}
                    </h3>

                    <p
                      className="font-editorial"
                      style={{
                        fontSize: '1.15rem',
                        fontStyle: 'italic',
                        margin: '0 0 1.4rem',
                        color: isDark ? '#B88A86' : '#5C3A43',
                      }}
                    >
                      {event.punjabiSubtitle}
                    </p>

                    <p
                      className="font-editorial"
                      style={{
                        fontSize: '1.2rem',
                        lineHeight: 1.7,
                        margin: 0,
                        color: isDark ? 'rgba(245, 240, 231, 0.88)' : '#2C1119',
                      }}
                    >
                      {event.description}
                    </p>

                    <div className="meta-table">
                      <div className="meta-row">
                        <span className="meta-key">Date &amp; Time</span>
                        <span>
                          {event.dateLabel} · {event.timeLabel}
                        </span>
                      </div>
                      <div className="meta-row">
                        <span className="meta-key">Venue</span>
                        <span>{event.venue}</span>
                      </div>
                      <div className="meta-row">
                        <span className="meta-key">Dress Code</span>
                        <span>{event.dressCode}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* ==================== SECTION C: DHOL MUSICAL INTERLUDE ==================== */}
      <DholStudioSection
        isGroovePlaying={isGroovePlaying}
        activeBeatSide={activeBeatSide}
        onToggleGroove={toggleGroove}
      />

      {/* ==================== SECTION D: 3D PAGE-TURNING ALBUM & ARCHIVE ==================== */}
      <PageTurnAlbumGallery onSelectPhoto={setLightboxPhoto} />

      {/* ==================== SECTION E: BARAAT & VENUE ==================== */}
      <ScrollBaraatMap />

      {/* ==================== SECTION F: RSVP ==================== */}
      <RsvpPatrikaSection />

      {/* ==================== FOOTER ==================== */}
      <footer
        style={{
          backgroundColor: '#451B27',
          color: '#F5F0E7',
          padding: '4.5rem 1.5rem',
          textAlign: 'center',
        }}
      >
        <div className="ed-container">
          <p
            className="font-gurmukhi"
            style={{ fontSize: '1.05rem', color: '#E8D9BE', margin: '0 0 0.75rem' }}
          >
            ਜੀ ਆਇਆਂ ਨੂੰ · Tuada Swaagat Hai
          </p>
          <h3
            className="font-display"
            style={{
              fontSize: 'clamp(1.85rem, 3.6vw, 2.8rem)',
              fontWeight: 400,
              margin: '0 0 0.75rem',
              letterSpacing: '0.06em',
            }}
          >
            {WEDDING_CONFIG.groom.firstName} &amp; {WEDDING_CONFIG.bride.firstName}
          </h3>
          <p
            style={{
              margin: 0,
              fontSize: '0.76rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'rgba(232, 217, 190, 0.78)',
            }}
          >
            The Gill &amp; Kapoor Families · {WEDDING_CONFIG.dateRangeLabel} · Patiala
          </p>
          <p style={{ margin: '1.25rem 0 0', fontSize: '0.8rem', color: 'rgba(232, 217, 190, 0.78)' }}>
            Made with love by <a href="https://aaiyeji.in" target="_blank" rel="noreferrer" style={{ color: 'inherit' }}>Aaiyeji.in</a>
          </p>
        </div>
      </footer>

      {/* ==================== FULLSCREEN EDITORIAL LIGHTBOX ==================== */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(28, 10, 16, 0.94)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 1.5rem',
          }}
        >
          <img
            src={lightboxPhoto.src}
            alt={lightboxPhoto.title}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxHeight: '78vh',
              maxWidth: '90vw',
              objectFit: 'contain',
              boxShadow: '0 30px 90px rgba(0,0,0,0.65)',
            }}
          />
          <div style={{ marginTop: '1.25rem', textAlign: 'center', color: '#F5F0E7' }}>
            <div className="eyebrow-light" style={{ marginBottom: '0.35rem' }}>
              {lightboxPhoto.chapter}
            </div>
            <div className="font-display" style={{ fontSize: '1.45rem', fontWeight: 400 }}>
              {lightboxPhoto.title}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            className="btn-editorial-outline"
            style={{ marginTop: '1.35rem', color: '#E8D9BE', borderColor: 'rgba(232,217,190,0.45)' }}
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
