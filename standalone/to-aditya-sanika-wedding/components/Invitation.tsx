"use client";

import { useEffect, useRef, useState } from "react";
import Couple from "@/components/Couple";
import Events from "@/components/Events";
import Finale from "@/components/Finale";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import MusicToggle from "@/components/MusicToggle";
import Rsvp from "@/components/Rsvp";
import SaveTheDate from "@/components/SaveTheDate";
import Union from "@/components/Union";
import Venue from "@/components/Venue";
import { useInvitationMusic } from "@/lib/useInvitationMusic";

export default function Invitation({ guestName }: { guestName: string }) {
  const [introOpen, setIntroOpen] = useState(false);
  const [quickRsvp, setQuickRsvp] = useState(false);
  const progressRef = useRef<HTMLSpanElement | null>(null);
  const rsvpInViewRef = useRef(false);
  const quickRsvpRef = useRef(false);
  const music = useInvitationMusic();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!introOpen) {
      root.classList.add("intro-locked");
      document.body.style.overflow = "hidden";
    } else {
      root.classList.remove("intro-locked");
      document.body.style.overflow = "";
    }
    return () => {
      root.classList.remove("intro-locked");
      document.body.style.overflow = "";
    };
  }, [introOpen]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!introOpen) return;
    const rsvpSection = document.getElementById("rsvp");
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }

      const next = window.scrollY > window.innerHeight * 0.85 && !rsvpInViewRef.current;
      const rsvpTop = rsvpSection?.getBoundingClientRect().top;
      const reachedRsvp = rsvpTop !== undefined && rsvpTop <= 0;
      const nextVisible = next && !reachedRsvp;
      if (nextVisible !== quickRsvpRef.current) {
        quickRsvpRef.current = nextVisible;
        setQuickRsvp(nextVisible);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        rsvpInViewRef.current = entry.isIntersecting;
        onScroll();
      },
      { threshold: 0.08 },
    );

    if (rsvpSection) observer.observe(rsvpSection);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [introOpen]);

  return (
    <>
      <MusicToggle
        playing={music.playing}
        supported={music.supported}
        onToggle={music.toggle}
      />

      <Intro
        guestName={guestName}
        onPrime={music.prime}
        onOpening={music.open}
        onOpened={() => setIntroOpen(true)}
      />

      <div className="reading-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <main id="invitation" inert={!introOpen}>
        <Hero />
        <Union />
        <Couple />
        <SaveTheDate />
        <Events />
        <Venue />
        <Rsvp guestName={guestName} />
        <Finale guestName={guestName} />
      </main>

      <a
        href="#rsvp"
        className={`quick-rsvp ${quickRsvp ? "is-visible" : ""}`}
        tabIndex={quickRsvp ? 0 : -1}
        aria-hidden={!quickRsvp}
      >
        <span className="quick-rsvp__pulse" aria-hidden="true" />
        <span className="quick-rsvp__script">RSVP</span>
        <span className="quick-rsvp__arrow" aria-hidden="true">
          ↓
        </span>
      </a>
    </>
  );
}
