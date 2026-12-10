"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  Icon,
  LotusMark,
  Monogram,
  OrnamentDivider,
  Petals,
  Starfield,
} from "@/components/Ornaments";
import { wedding, weddingDateParts } from "@/lib/wedding";

type FloatingLantern = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  sway: number;
};

export default function Finale({ guestName }: { guestName: string }) {
  const [lanterns, setLanterns] = useState<FloatingLantern[]>([]);
  const [message, setMessage] = useState("");
  const counter = useRef(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  function releaseLantern() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sender = guestName === "Guest" ? "you" : guestName;
    setMessage(
      reduced
        ? `A blessing rises for ${wedding.groom.name} & ${wedding.bride.name}.`
        : `A lantern rises for ${sender} — a wish of love for the couple.`,
    );

    if (reduced) return;

    const batch = Array.from({ length: 10 }, (_, index) => {
      counter.current += 1;
      return {
        id: counter.current,
        left: 8 + Math.random() * 84,
        size: 26 + Math.random() * 34,
        duration: 6.5 + Math.random() * 5,
        delay: index * 0.14 + Math.random() * 0.2,
        sway: (Math.random() - 0.5) * 120,
      };
    });

    setLanterns((current) => [...current.slice(-20), ...batch]);
    const ids = batch.map((lantern) => lantern.id);
    const timer = window.setTimeout(() => {
      setLanterns((current) => current.filter((lantern) => !ids.includes(lantern.id)));
    }, 13000);
    timers.current.push(timer);
  }

  return (
    <section className="finale" id="blessing" aria-labelledby="finale-title">
      <div className="finale__sky" aria-hidden="true">
        <Starfield count={64} seed={78} />
        <span className="finale__glow finale__glow--one" />
        <span className="finale__glow finale__glow--two" />
        <Petals count={18} seed={87} />
      </div>

      <div className="finale__lanterns" aria-hidden="true">
        {lanterns.map((lantern) => (
          <span
            key={lantern.id}
            className="finale__lantern"
            style={
              {
                left: `${lantern.left}%`,
                width: `${lantern.size}px`,
                height: `${lantern.size * 1.35}px`,
                animationDuration: `${lantern.duration}s`,
                animationDelay: `${lantern.delay}s`,
                "--float-sway": `${lantern.sway}px`,
              } as CSSProperties
            }
          >
            <Image src="/assets/lantern.webp" alt="" fill sizes="70px" />
            <span className="finale__lantern-glow" />
          </span>
        ))}
      </div>

      <div className="container finale__inner">
        <div className="finale__portrait-wrap" data-reveal>
          <div className="finale__portrait">
            <div className="finale__portrait-mat">
              <div className="finale__portrait-image">
                <Image
                  src={wedding.photo}
                  alt={`An illustrated royal portrait of ${wedding.groom.name} and ${wedding.bride.name}`}
                  fill
                  sizes="(max-width: 700px) 70vw, 340px"
                  className="finale__portrait-art"
                  unoptimized
                />
              </div>
              <p className="finale__portrait-names">
                {wedding.groom.name} <span>&amp;</span> {wedding.bride.name}
              </p>
            </div>
            <span className="finale__portrait-clip" aria-hidden="true">
              <LotusMark />
            </span>
          </div>
          <span className="finale__stamp" aria-hidden="true">
            A<span>&amp;</span>S
          </span>
        </div>

        <div className="finale__copy" data-reveal>
          <p className="caps finale__kicker">
            {weddingDateParts.day} · {weddingDateParts.month} · {weddingDateParts.year} · Udaipur
          </p>
          <h2 className="finale__title" id="finale-title">
            Your presence
            <br />
            is our blessing
          </h2>
          <p className="finale__hindi" lang="hi">
            आपकी उपस्थिति ही हमारा सौभाग्य है
          </p>
          <p className="finale__lede">
            Come, shower your love and blessings as we begin our journey together.
            Nothing would make us happier than having you by our side.
          </p>
          <OrnamentDivider />

          <button type="button" className="btn btn--gold finale__button" onClick={releaseLantern}>
            <Icon name="star" size={16} />
            <span>Release a sky lantern</span>
          </button>
          <p className="finale__wish" role="status" aria-live="polite">
            {message}
          </p>
        </div>

        <div className="finale__hosts" data-reveal>
          <span className="finale__hosts-mark" aria-hidden="true">
            <Monogram variant="light" />
          </span>
          <p className="caps">With best compliments</p>
          <p className="finale__hosts-names">{wedding.hosts}</p>
          <p className="finale__hashtag">{wedding.hashtag}</p>
        </div>
      </div>

      <footer className="site-footer">
        <div className="site-footer__brand">
          <span className="site-footer__lotus">
            <LotusMark />
          </span>
          <p className="caps">An Aayeji Signature experience</p>
          <a href="/studio" className="site-footer__link">
            {wedding.brand.packageName}
            <Icon name="arrow" size={13} />
          </a>
        </div>
        <div className="site-footer__meta">
          <span>Handcrafted with love for {wedding.groom.name} &amp; {wedding.bride.name}</span>
          <span className="site-footer__dot" aria-hidden="true" />
          <span>Udaipur · {weddingDateParts.year}</span>
        </div>
      </footer>
    </section>
  );
}
