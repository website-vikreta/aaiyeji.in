import { useState } from "react";
import { couple, navLinks, wedding } from "../data/wedding";
import { ArrowUp, LemonSlice, Mail, Spark } from "./Icons";

const confetti = Array.from({ length: 14 }, (_, index) => index);

export default function Closing() {
  const [burst, setBurst] = useState(0);
  const [wish, setWish] = useState("");

  const sendWish = () => {
    setBurst((current) => current + 1);
    setWish("A little luck, sent your way.");
    window.setTimeout(() => setWish(""), 2600);
  };

  return (
    <section className="closing">
      <div className="container closing__inner">
        <div className="closing__eyebrow" data-reveal>
          <p className="section-label section-label--light">
            <span>08</span>
            Arrivederci
          </p>
          <span>Until next summer</span>
        </div>

        <div className="closing__main">
          <h2 className="closing__title" data-reveal>
            Ci vediamo
            <br />
            <em>in Italia.</em>
          </h2>

          <div
            className="closing__sun-wrap"
            data-reveal
            style={{ "--reveal-delay": "120ms" }}
          >
            <button
              type="button"
              className="closing__sun"
              onClick={sendWish}
              aria-label="Tap the sun for good luck"
            >
              <LemonSlice className="closing__lemon" />
              <span className="closing__sun-ring" aria-hidden="true" />
            </button>
            <span className="closing__sun-hint">
              <Spark />
              Psst, tap the sun
            </span>
            <div className="closing__burst" key={burst} aria-hidden="true">
              {burst > 0 &&
                confetti.map((piece) => (
                  <i
                    key={piece}
                    style={{
                      "--i": piece,
                      "--distance": `${76 + (piece % 5) * 16}px`,
                    }}
                  />
                ))}
            </div>
            <span className="sr-only" aria-live="polite">
              {wish}
            </span>
          </div>
        </div>

        <div className="closing__note" data-reveal>
          <p>
            Save us a dance. We’ll save you a seat. And if you’re lucky, a
            second helping of lemon cake.
          </p>
          <span className="closing__signature">K &amp; Z</span>
        </div>

        <footer className="site-footer">
          <div className="site-footer__brand">
            <span className="site-footer__monogram">K&amp;Z</span>
            <p>
              Amalfi Coast, Italy
              <br />
              {wedding.dateShort}
            </p>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
            <a href="#rsvp">Reply</a>
          </nav>

          <div className="site-footer__contact">
            <a href={`mailto:${couple.email}`}>
              <Mail />
              {couple.email}
            </a>
            <span>{couple.hashtag}</span>
            <a className="site-footer__top" href="#top">
              Back to top
              <ArrowUp />
            </a>
          </div>

          <div className="site-footer__fine">
            <span>© 2027 Kian &amp; Zara</span>
            <span>Photography sourced from Pexels</span>
            <span>Made with love by <a href="https://aaiyeji.in" target="_blank" rel="noreferrer">Aaiyeji.in</a></span>
          </div>
        </footer>
      </div>
    </section>
  );
}
