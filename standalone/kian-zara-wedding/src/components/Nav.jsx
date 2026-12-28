import { useEffect, useRef, useState } from "react";
import { navLinks, wedding } from "../data/wedding";
import { ArrowRight, Close, Moon, Sun } from "./Icons";

export default function Nav({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const overlayRef = useRef(null);
  const hasOpenedRef = useRef(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const y = window.scrollY;
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(y > 24);
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
      frame = 0;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 80);

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !overlayRef.current) return;
      const focusable = Array.from(
        overlayRef.current.querySelectorAll(
          'a[href], button:not([disabled]):not([tabindex="-1"]), [tabindex="0"]',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      hasOpenedRef.current = true;
    } else if (hasOpenedRef.current) {
      menuButtonRef.current?.focus({ preventScroll: true });
    }
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to the good part
      </a>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <header className={`site-nav${scrolled ? " is-scrolled" : ""}`}>
        <div className="site-nav__inner">
          <a className="brand" href="#top" aria-label="Kian and Zara, back to top">
            <span className="brand__monogram">K&amp;Z</span>
            <span className="brand__sub">Amalfi · 2027</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-pressed={theme === "dusk"}
              aria-label={
                theme === "dusk"
                  ? "Switch to daylight colours"
                  : "Switch to dusk colours"
              }
            >
              {theme === "dusk" ? (
                <Sun className="theme-toggle__icon" />
              ) : (
                <Moon className="theme-toggle__icon" />
              )}
              <span className="theme-toggle__text">
                {theme === "dusk" ? "Day" : "Dusk"}
              </span>
            </button>

            <a className="nav-cta" href="#rsvp">
              Reply <ArrowRight className="nav-cta__arrow" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              className="menu-button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          ref={overlayRef}
          className="mobile-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="mobile-menu__top">
            <span className="mobile-menu__brand">Kian &amp; Zara</span>
            <button
              ref={closeButtonRef}
              type="button"
              className="mobile-menu__close"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              <Close className="mobile-menu__close-icon" />
            </button>
          </div>

          <nav className="mobile-menu__links" aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                <span>0{index + 1}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mobile-menu__bottom">
            <a className="mobile-menu__rsvp" href="#rsvp" onClick={closeMenu}>
              Reply by {wedding.rsvpBy}
              <ArrowRight className="mobile-menu__arrow" />
            </a>
            <p>
              {wedding.dateShort}
              <br />
              {wedding.town}, {wedding.region}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
