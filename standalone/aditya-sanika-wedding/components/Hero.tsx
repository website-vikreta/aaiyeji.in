import Image from "next/image";
import { Petals } from "@/components/Ornaments";
import { wedding, weddingDate, weddingDateParts } from "@/lib/wedding";

function Bird({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 48 24" fill="none" aria-hidden="true">
      <path
        d="M2 17c7-9 14-9 22 0 8-9 15-9 22 0"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__ambient" aria-hidden="true" />

      <aside className="hero__side hero__side--left" aria-hidden="true">
        <span className="hero__side-rule" />
        <span>A royal celebration</span>
        <span className="hero__side-dot" />
        <span>Udaipur · Rajasthan</span>
        <span className="hero__side-rule" />
      </aside>

      <div className="hero__frame">
        <Image
          src="/assets/bg-palace-arch.webp"
          alt="A painted palace arch at dusk, with birds, a pale sun and domes above Lake Pichola"
          fill
          priority
          sizes="(max-width: 700px) 100vw, 560px"
          className="hero__image"
        />
        <span className="hero__vignette" aria-hidden="true" />
        <span className="hero__arch-glow" aria-hidden="true" />

        <Petals count={12} seed={31} className="hero__petals" />

        <div className="hero__birds" aria-hidden="true">
          <Bird className="hero__bird hero__bird--one" />
          <Bird className="hero__bird hero__bird--two" />
          <Bird className="hero__bird hero__bird--three" />
          <Bird className="hero__bird hero__bird--four" />
        </div>

        <div className="hero__content">
          <p className="hero__eyebrow">
            <span aria-hidden="true" />
            The wedding of
            <span aria-hidden="true" />
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__name hero__name--groom">{wedding.groom.name}</span>
            <span className="hero__weds">weds</span>
            <span className="hero__name hero__name--bride">{wedding.bride.name}</span>
          </h1>

          <div className="hero__details">
            <p className="hero__date">
              <span>{weddingDateParts.day}</span>
              <i aria-hidden="true">·</i>
              <span>{String(new Date(weddingDate.start).getUTCMonth() + 1).padStart(2, "0")}</span>
              <i aria-hidden="true">·</i>
              <span>{weddingDateParts.year}</span>
            </p>
            <p className="hero__venue">
              {wedding.venue.name}, {wedding.venue.city.split(",")[0]}
            </p>
          </div>
        </div>

        <a className="hero__scroll" href="#union" aria-label="Scroll to begin the invitation">
          <span>Scroll to begin</span>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="m6 9 6 6 6-6"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>

      <aside className="hero__side hero__side--right" aria-hidden="true">
        <span className="hero__side-rule" />
        <span>{wedding.hashtag}</span>
        <span className="hero__side-dot" />
        <span>Est. 2026</span>
        <span className="hero__side-rule" />
      </aside>
    </section>
  );
}
