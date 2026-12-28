import { useEffect, useRef } from "react";
import { couple, weekend } from "../data/wedding";
import { downloadCalendar } from "../lib/calendar";
import { ArrowDown, Calendar, LemonSlice, Spark } from "./Icons";

export default function Hero() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const image = imageRef.current;
    if (!hero || !image) return undefined;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return undefined;

    let frame = 0;
    const update = () => {
      const shift = Math.min(window.scrollY * 0.075, 64);
      image.style.setProperty("--hero-parallax", `${shift}px`);
      frame = 0;
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={heroRef}>
      <div className="hero__grid">
        <div className="hero__copy">
          <div className="hero__eyebrow">
            <Spark className="hero__spark" />
            <span>Positano to Ravello · June 2027</span>
          </div>

          <h1 className="hero__title" aria-label={`${couple.firstName} and ${couple.secondName}`}>
            <span className="hero__line">Kian</span>
            <span className="hero__line hero__line--last">
              <em>&amp;</em> Zara
            </span>
          </h1>

          <p className="hero__deck">
            Two people, one coastline, and a very long lunch. Meet us in
            Ravello for the weekend.
          </p>

          <div className="hero__actions">
            <a className="button button--solid" href="#weekend">
              See the weekend
              <ArrowDown className="button__icon" />
            </a>
            <button
              type="button"
              className="button button--quiet"
              onClick={() => downloadCalendar(weekend[1].calendar)}
            >
              <Calendar className="button__icon" />
              Save the date
            </button>
          </div>

          <dl className="hero__meta">
            <div>
              <dt>The date</dt>
              <dd>Sat 12 June 2027</dd>
            </div>
            <div>
              <dt>The place</dt>
              <dd>Villa Cimbrone, Ravello</dd>
            </div>
            <div>
              <dt>Reply by</dt>
              <dd>1 April 2027</dd>
            </div>
          </dl>

          <LemonSlice className="hero__lemon" />
        </div>

        <figure className="hero__media">
          <span className="hero__rail" aria-hidden="true">
            <span>Amalfi Coast</span>
            <span>12 . 06 . 27</span>
            <span>Con amore</span>
          </span>
          <img
            ref={imageRef}
            className="hero__image"
            src="/to-kian-zara-wedding/images/hero-positano.webp"
            alt="A flower-filled balcony in Positano overlooking the bright blue sea"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero__stamp" aria-hidden="true">
            <span>Save the date</span>
            <strong>12·06·27</strong>
            <span>Ravello, Italia</span>
          </div>
          <figcaption className="hero__caption">
            <span>Positano, looking east</span>
            <span>18:42</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
