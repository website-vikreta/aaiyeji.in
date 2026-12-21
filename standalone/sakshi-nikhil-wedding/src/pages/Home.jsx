import { useCallback, useRef, useState } from 'react';
import { ChevronDown, Compass, ExternalLink, MapPin, Menu, X } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import LanguageSwitcher from '../components/LanguageSwitcher';
import RSVPForm from '../components/RSVPForm';
import GwaliorFortScene from '../components/three/GwaliorFortScene';
import { LANDMARK_STOPS, SCROLL_STOPS } from '../components/three/fortStops';
import { EventSvgIcon } from '../components/icons/EventIcons';

export default function Home({ t, language, onLanguageChange }) {
  const progressBarRef = useRef(null);
  const [activeStop, setActiveStop] = useState(SCROLL_STOPS[0]);
  const [showRsvpDestination, setShowRsvpDestination] = useState(false);
  const [showScrollCue, setShowScrollCue] = useState(true);
  const [hasDragged, setHasDragged] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHindi = language === 'hi';

  const handleStopChange = useCallback((stop) => {
    setActiveStop((prev) => (prev.id === stop.id ? prev : stop));
  }, []);

  const handleFirstDrag = useCallback(() => {
    setHasDragged(true);
  }, []);

  const jumpToProgress = (targetT) => {
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    window.scrollTo({ top: targetT * maxScroll, behavior: 'smooth' });
    setMenuOpen(false);
  };

  const quickNav = [
    { id: 'gate', t: 0.0, label: t.nav.home },
    { id: 'portrait-couple', t: 0.35, label: t.nav.couple },
    { id: 'mehendi', t: 0.55, label: t.nav.celebrations },
    { id: 'wedding', t: 0.81, label: isHindi ? 'विवाह' : 'Wedding' },
    { id: 'rsvp', t: 1.0, label: t.nav.rsvp },
  ];

  const activeEvent = activeStop.eventId
    ? WEDDING_DATA.events.find((e) => e.id === activeStop.eventId)
    : null;

  return (
    <div className="scroll-fort">
      {/* Persistent Full-Viewport 3D Gwalior Fort & Man Mandir Palace */}
      <GwaliorFortScene
        language={language}
        progressBarRef={progressBarRef}
        onStopChange={handleStopChange}
        onRsvpVisibilityChange={setShowRsvpDestination}
        onCueVisibilityChange={setShowScrollCue}
        onFirstDrag={handleFirstDrag}
      />
      <div className="cinema-grain" aria-hidden="true" />

      {/* Minimal Architectural Top Strip with Easy Quick-Jump & EN/हिंदी Switcher */}
      <header className="fort-topbar">
        <button
          type="button"
          className="fort-topbar__brand"
          onClick={() => jumpToProgress(0)}
          aria-label="Return to Royal Entrance"
        >
          <span>Sakshi</span>
          <span className="fort-topbar__amp">&amp;</span>
          <span>Nikhil</span>
        </button>

        <nav className="fort-topbar__nav" aria-label="Palace sections">
          {quickNav.map((item) => (
            <button
              key={item.id}
              type="button"
              className="fort-topbar__link"
              onClick={() => jumpToProgress(item.t)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="fort-topbar__actions">
          <LanguageSwitcher language={language} onChange={onLanguageChange} />
          <button
            type="button"
            className="fort-topbar__menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </header>

      {/* Compact Touch-Friendly Mobile Jump Menu */}
      {menuOpen && (
        <nav className="fort-menu-overlay" aria-label="Mobile palace navigation">
          {LANDMARK_STOPS.map((stop, idx) => (
            <button
              key={stop.id}
              type="button"
              className={`fort-menu-overlay__item ${
                activeStop.id === stop.id ? 'is-active' : ''
              }`}
              onClick={() => jumpToProgress(stop.t)}
            >
              <span className="fort-menu-overlay__num">0{idx + 1}</span>
              <span>{isHindi ? stop.hi : stop.en}</span>
            </button>
          ))}
        </nav>
      )}

      {/* Unobtrusive Side Scroll Progress Rail with Clickable Landmarks */}
      <aside className="scroll-hud" aria-label="Fort journey progress">
        <div className="scroll-hud__badge">
          <Compass size={13} aria-hidden="true" />
          <span>{isHindi ? activeStop.hi : activeStop.en}</span>
        </div>
        <div className="scroll-hud__rail-wrap">
          <div className="scroll-hud__rail">
            <div ref={progressBarRef} className="scroll-hud__bar" style={{ height: '0%' }} />
          </div>
          <div className="scroll-hud__dots">
            {LANDMARK_STOPS.map((stop) => {
              const isCurrent =
                activeStop.id === stop.id ||
                (stop.id === 'wedding' && activeStop.id === 'wedding-view');
              return (
                <button
                  key={stop.id}
                  type="button"
                  className={`scroll-hud__dot ${isCurrent ? 'is-active' : ''}`}
                  style={{ top: `${Math.round(stop.t * 100)}%` }}
                  onClick={() => jumpToProgress(stop.t)}
                  title={isHindi ? stop.hi : stop.en}
                  aria-label={isHindi ? stop.hi : stop.en}
                />
              );
            })}
          </div>
        </div>
      </aside>

      {/* Subtle Entrance Scroll + Drag Hint */}
      <div
        className={`scroll-cue ${showScrollCue ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        <span>
          {isHindi
            ? 'प्रवेश करने के लिए नीचे स्क्रॉल करें'
            : 'Scroll down to enter the fort'}
        </span>
        {!hasDragged && (
          <span className="scroll-cue__drag">
            {isHindi ? '↔ देखने के लिए बाएँ-दाएँ खींचें' : '↔ Drag to look around'}
          </span>
        )}
        <ChevronDown size={17} />
      </div>

      {/* Contextual Bottom Venue Strip on Event Stops */}
      <div
        className={`scroll-event-strip ${
          activeEvent && !showRsvpDestination ? 'is-visible' : ''
        }`}
        aria-hidden={!(activeEvent && !showRsvpDestination)}
      >
        {activeEvent && (
          <>
            <div className="scroll-event-strip__info">
              {activeEvent.id !== 'wedding' ? (
                <EventSvgIcon eventId={activeEvent.id} size={20} />
              ) : (
                <MapPin size={14} aria-hidden="true" />
              )}
              <span>
                <strong>{isHindi ? activeEvent.venueHi : activeEvent.venueEn}</strong>
                {' · '}
                {isHindi ? activeEvent.dateHi : activeEvent.dateEn}
                {' · '}
                {isHindi ? activeEvent.timeHi : activeEvent.timeEn}
                {!isHindi && activeEvent.descriptionEn ? ` · ${activeEvent.descriptionEn}` : ''}
                {isHindi && activeEvent.descriptionHi ? ` · ${activeEvent.descriptionHi}` : ''}
              </span>
            </div>

            {activeEvent.mapsUrl && (
              <a
                href={activeEvent.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="fort-pill"
              >
                <span>{t.events.mapsButton}</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            )}
          </>
        )}
      </div>

      {/* Continuous Scroll Track Driving the Complete 3D Fort Journey */}
      <div className="scroll-fort__track">
        {/* Final Scroll Destination: Clean Horizontal RSVP Panel in Front of the Wall Heart */}
        <section
          id="rsvp"
          className={`scroll-rsvp-destination ${showRsvpDestination ? 'is-visible' : ''}`}
          aria-label={t.rsvp.heading}
        >
          <div className="heart-rsvp-stage">
            <div className="heart-rsvp-stage__panel">
              <RSVPForm language={language} t={t} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
