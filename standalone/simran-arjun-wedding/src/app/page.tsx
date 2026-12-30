'use client';

import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import { dictionaries, Lang, weddingConfig } from '@/data/wedding';
import LanguageSwitch from '@/components/LanguageSwitch';
import GoldenThread from '@/components/GoldenThread';
import AtmosphereLayer from '@/components/AtmosphereLayer';
import PetalField from '@/components/PetalField';
import SectionHeading from '@/components/SectionHeading';
import Countdown from '@/components/Countdown';
import Timeline from '@/components/Timeline';
import EventCard from '@/components/EventCard';
import RsvpForm from '@/components/RsvpForm';
import FaqAccordion from '@/components/FaqAccordion';
import {
  CoupleNote,
  EldersBlessings,
  GuestSeatCard,
  HangingBellEdge,
  MarigoldSwag,
  MonogramWreath,
  RangoliFloor,
  WaxSealBadge,
  WishesWall,
} from '@/components/PersonalTouches';

export default function HomePage() {
  const [lang, setLang] = useState<Lang>(weddingConfig.defaultLang);
  const [stage, setStage] = useState<'preloader' | 'envelope' | 'open'>('preloader');
  const [guestName, setGuestName] = useState('');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [lowEnd, setLowEnd] = useState(false);
  const [sessionWishes, setSessionWishes] = useState<{ name: string; text: string }[]>([]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });

  // Persistent morphing background canvas
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.22, 0.46, 0.68, 0.85, 1],
    ['#FFF6E3', '#FCE4EC', '#F28C28', '#0F5C4A', '#FCE4EC', '#FFF6E3']
  );

  // 3 depth parallax layers
  const farParallax = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const nearParallax = useTransform(scrollYProgress, [0, 1], [0, -180]);

  const copy = dictionaries[lang];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    const saved = window.localStorage.getItem('wedding-lang');
    const initial: Lang =
      urlLang === 'en' || urlLang === 'pa'
        ? urlLang
        : /\/en\/?$/.test(window.location.pathname)
        ? 'en'
        : saved === 'en' || saved === 'pa'
        ? saved
        : weddingConfig.defaultLang;
    setLang(initial);

    const g = params.get('guest');
    if (g && g.trim()) setGuestName(g.trim());

    if (typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) {
      setLowEnd(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dictionaries[lang].meta.title;
    window.localStorage.setItem('wedding-lang', lang);
  }, [lang]);

  const handleLangSwitch = (next: Lang) => {
    setLang(next);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState({}, '', url.toString());
  };

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStage((prev) => (prev === 'preloader' ? 'envelope' : prev));
    }, 1650);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (stage !== 'open' || reducedMotion) return;
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [stage, reducedMotion]);

  const heroGreeting = guestName
    ? `${copy.hero.dearPrefix} ${guestName}`
    : copy.hero.fallbackGuest;

  const combinedWishes = [...sessionWishes, ...copy.wishes.initial];

  return (
    <div className="relative min-h-screen text-maroon overflow-x-hidden">
      {/* Persistent morphing background canvas */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? { backgroundColor: '#FFF6E3' } : { backgroundColor: bgColor }}
        className="fixed inset-0 -z-10 paper-grain transition-colors duration-700"
      />

      {/* Bokeh, light ray, golden-dust sparkles & warm vignette */}
      <AtmosphereLayer
        scrollYProgress={scrollYProgress}
        reducedMotion={reducedMotion}
        lowEnd={lowEnd}
      />

      {/* Far depth layer: blurred slow-parallax umbrellas */}
      <motion.img
        src="/to-simran-arjun-wedding/assets/04-umbrellas.webp"
        alt=""
        aria-hidden="true"
        width={220}
        height={220}
        style={reducedMotion ? undefined : { y: farParallax }}
        className="pointer-events-none select-none hidden md:block fixed top-24 left-8 w-28 opacity-45 blur-[4px] z-[3]"
      />

      {/* Near depth layer: blurred fast-parallax foreground foliage edges */}
      <motion.img
        src="/to-simran-arjun-wedding/assets/06-vine-border.webp"
        alt=""
        aria-hidden="true"
        width={180}
        height={540}
        style={reducedMotion ? undefined : { y: nearParallax }}
        className="pointer-events-none select-none hidden lg:block fixed -top-10 -left-4 h-[115vh] w-auto opacity-45 blur-[2px] z-[12]"
      />
      <motion.img
        src="/to-simran-arjun-wedding/assets/06-vine-border.webp"
        alt=""
        aria-hidden="true"
        width={180}
        height={540}
        style={reducedMotion ? undefined : { y: nearParallax }}
        className="pointer-events-none select-none hidden lg:block fixed -top-10 -right-4 h-[115vh] w-auto opacity-45 blur-[2px] -scale-x-100 z-[12]"
      />

      {/* Interactive Hanging Bells */}
      <HangingBellEdge side="left" />
      <HangingBellEdge side="right" />

      {/* Continuous Golden Thread */}
      <GoldenThread scrollYProgress={scrollYProgress} reducedMotion={reducedMotion} />

      {/* Reactive Petals (ambient + scroll breeze + tap burst + cursor trail) */}
      <PetalField reducedMotion={reducedMotion} lowEnd={lowEnd} />

      {/* Marigold scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-1 bg-gradient-to-r from-marigold via-haldi to-rani origin-left z-50"
      />

      <LanguageSwitch lang={lang} onChange={handleLangSwitch} />

      {/* 0. PRELOADER */}
      {stage === 'preloader' && (
        <div
          aria-label="Loading invitation"
          className="fixed inset-0 z-50 bg-cream paper-grain flex flex-col items-center justify-center gap-5 px-6"
        >
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(246,201,69,0.55)_0%,transparent_70%)] animate-breathe-glow"
            />
            <img
              src="/to-simran-arjun-wedding/assets/22-diya.webp"
              alt="Glowing diya"
              width={140}
              height={140}
              className="relative w-28 sm:w-32 h-auto cutout-shadow animate-flame"
            />
          </div>
          <p className="font-gurmukhi text-2xl sm:text-3xl text-maroon">
            {copy.preloaderGreeting}
          </p>
        </div>
      )}

      {/* 1. ENVELOPE */}
      {stage === 'envelope' && (
        <div className="fixed inset-0 z-50 bg-cream paper-grain flex flex-col items-center justify-center px-6 text-center">
          <button
            type="button"
            onClick={() => setStage('open')}
            className="relative focus:outline-none focus-visible:ring-2 focus-visible:ring-marigold rounded-2xl p-2"
          >
            <img
              src="/to-simran-arjun-wedding/assets/19-envelope.webp"
              alt={copy.envelopePrompt}
              width={360}
              height={270}
              className="w-64 sm:w-80 h-auto cutout-shadow animate-bob"
            />
            <span className="absolute bottom-6 left-1/2 -translate-x-1/2">
              <WaxSealBadge />
            </span>
          </button>
          <p
            className={`mt-4 text-2xl sm:text-3xl text-rani ${
              lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-script text-4xl'
            }`}
          >
            {copy.envelopePrompt}
          </p>
          <button
            type="button"
            onClick={() => setStage('open')}
            className="mt-5 text-xs tracking-[0.2em] uppercase text-maroon/70 hover:text-maroon underline underline-offset-4"
          >
            {copy.skipIntro}
          </button>
        </div>
      )}

      {/* Floating mobile RSVP pill */}
      {stage === 'open' && (
        <a
          href="#rsvp"
          className="fixed bottom-5 right-5 z-40 px-5 py-2.5 rounded-full bg-rani text-cream text-xs uppercase tracking-[0.2em] shadow-lg hover:bg-magenta transition-colors"
        >
          RSVP
        </a>
      )}

      {/* Language Crossfade Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={lang}
          initial={{ opacity: 0.25 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0.25 }}
          transition={{ duration: 0.35 }}
        >
          <main className="relative z-20">
            {/* 2. HERO (Golden Hour) */}
            <section
              id="hero"
              className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-20 pb-16 px-5"
            >
              <img
                src="/to-simran-arjun-wedding/assets/01-hero-scene.webp"
                alt="Hand-painted Punjabi haveli courtyard"
                width={1672}
                height={941}
                className="absolute inset-0 w-full h-full object-cover object-center opacity-55 select-none pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/40 via-cream/35 to-transparent"
              />

              <img
                src="/to-simran-arjun-wedding/assets/03-top-garland.webp"
                alt=""
                aria-hidden="true"
                width={1400}
                height={460}
                className="pointer-events-none select-none absolute -top-2 inset-x-0 w-full h-auto max-h-40 object-contain z-10 animate-sway cutout-shadow"
              />

              <img
                src="/to-simran-arjun-wedding/assets/05-marigold-strands.webp"
                alt=""
                aria-hidden="true"
                width={220}
                height={330}
                className="pointer-events-none select-none hidden sm:block absolute top-16 left-6 w-24 md:w-32 h-auto z-10 animate-sway cutout-shadow"
              />
              <img
                src="/to-simran-arjun-wedding/assets/05-marigold-strands.webp"
                alt=""
                aria-hidden="true"
                width={220}
                height={330}
                className="pointer-events-none select-none hidden sm:block absolute top-16 right-6 w-24 md:w-32 h-auto -scale-x-100 z-10 animate-sway cutout-shadow"
              />

              <div className="relative z-20 text-center max-w-2xl mx-auto soft-text-glow">
                <MonogramWreath
                  initials={copy.hero.monogram}
                  lang={lang}
                  reducedMotion={reducedMotion}
                />

                <p
                  className={`text-lg text-magenta font-semibold mt-2 mb-1 ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-serif'
                  }`}
                >
                  {copy.hero.greeting}
                </p>
                <p
                  className={`text-sm text-emerald font-semibold mb-3 ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans tracking-[0.2em] uppercase'
                  }`}
                >
                  {heroGreeting}
                </p>

                <h1
                  className={`text-4xl sm:text-6xl font-semibold text-maroon leading-tight ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
                  }`}
                >
                  {copy.hero.coupleNames}
                </h1>
                <p
                  className={`mt-2 text-base sm:text-lg text-maroon/90 ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading italic'
                  }`}
                >
                  {copy.hero.inviteLine}
                </p>

                {/* Couple with warm breathing glow */}
                <div className="relative mt-5 flex justify-center">
                  <span
                    aria-hidden="true"
                    className={`absolute w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(246,201,69,0.5)_0%,transparent_70%)] top-6 ${
                      reducedMotion ? '' : 'animate-breathe-glow'
                    }`}
                  />
                  <img
                    src="/to-simran-arjun-wedding/assets/02-couple.webp"
                    alt="Illustrated Punjabi couple"
                    width={320}
                    height={420}
                    className="relative w-44 sm:w-56 h-auto cutout-shadow animate-bob"
                  />
                </div>

                <p
                  className={`mt-4 text-base sm:text-xl text-maroon font-medium ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
                  }`}
                >
                  {copy.hero.dateCity}
                </p>
                <p className="mt-2 text-[11px] text-magenta/90 font-medium">
                  {copy.hero.tapHint}
                </p>
              </div>

              <a
                href="#countdown"
                aria-label={copy.hero.scrollCue}
                className="mt-6 relative z-20 flex flex-col items-center gap-1 text-maroon/80 hover:text-rani"
              >
                <span
                  className={`text-xs ${
                    lang === 'pa' ? 'font-gurmukhi' : 'font-sans uppercase tracking-[0.2em]'
                  }`}
                >
                  {copy.hero.scrollCue}
                </span>
                <ChevronDown className="w-4 h-4 animate-bounce" />
              </a>
            </section>

            {/* Marigold Swag bridge: Hero -> Countdown */}
            <MarigoldSwag />

            {/* 3. COUNTDOWN (Rosy Dusk) */}
            <section id="countdown" className="relative py-20 px-5 text-center overflow-hidden">
              <img
                src="/to-simran-arjun-wedding/assets/17-pattern-phulkari.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={1254}
                height={1254}
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-15"
              />
              <img
                src="/to-simran-arjun-wedding/assets/08-dhol-set.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={200}
                height={150}
                className="pointer-events-none select-none hidden sm:block absolute bottom-4 right-6 w-36 h-auto cutout-shadow opacity-90"
              />

              <div className="relative z-10 max-w-2xl mx-auto space-y-6 rounded-3xl bg-maroon/45 backdrop-blur-md px-6 py-10 text-cream border border-gold/45 shadow-xl">
                <h2
                  className={`text-2xl sm:text-4xl font-semibold text-cream ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
                  }`}
                >
                  {copy.countdown.heading}
                </h2>
                <Countdown
                  targetIso={weddingConfig.countdownTargetIso}
                  lang={lang}
                  labels={copy.countdown.labels}
                />
              </div>

              {/* Personalized Guest Seat Card when ?guest=Name is present */}
              <GuestSeatCard
                guestName={guestName}
                template={copy.seatCard.template}
                lang={lang}
              />
            </section>

            {/* 4. OUR STORY (Dusk) */}
            <section id="story" className="relative py-20 px-5">
              <div className="max-w-xl mx-auto text-center mb-10 relative">
                <div className="relative mx-auto max-w-md flex items-center justify-center">
                  <img
                    src="/to-simran-arjun-wedding/assets/07-jharokha-arch.webp"
                    alt={copy.story.heading}
                    loading="lazy"
                    width={420}
                    height={560}
                    className="w-72 sm:w-80 h-auto mx-auto cutout-shadow"
                  />
                  <div className="absolute inset-x-[23%] top-[32%] bottom-[24%] flex flex-col items-center justify-center text-center px-2">
                    <h2
                      className={`text-xl sm:text-3xl text-maroon font-semibold leading-tight ${
                        lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
                      }`}
                    >
                      {copy.story.heading}
                    </h2>
                    <p
                      className={`text-xs sm:text-sm text-maroon/90 mt-2 leading-relaxed max-w-[180px] sm:max-w-[210px] ${
                        lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading italic'
                      }`}
                    >
                      {copy.story.introQuote}
                    </p>
                  </div>
                </div>
              </div>

              <Timeline
                milestones={copy.story.milestones}
                lang={lang}
                reducedMotion={reducedMotion}
              />

              {/* Handwritten Note from the Couple */}
              <CoupleNote
                heading={copy.coupleNote.heading}
                lines={copy.coupleNote.lines}
                signature={copy.coupleNote.signature}
                lang={lang}
                reducedMotion={reducedMotion}
              />

              {/* Elders' Blessings on swaying paper tags */}
              <EldersBlessings
                heading={copy.elders.heading}
                blessings={copy.elders.blessings}
                lang={lang}
                reducedMotion={reducedMotion}
              />
            </section>

            {/* Marigold Swag bridge: Story -> Events */}
            <MarigoldSwag />

            {/* 5. EVENTS (Marigold Lantern Glow) */}
            <section id="events" className="relative py-24 px-5 overflow-hidden">
              <div className="relative z-10 max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <SectionHeading
                    title={copy.events.heading}
                    lang={lang}
                    reducedMotion={reducedMotion}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {copy.events.items.map((ev) => (
                    <EventCard
                      key={ev.id}
                      event={ev}
                      lang={lang}
                      labels={{
                        dressCodePrefix: copy.events.dressCodePrefix,
                        addToCalendar: copy.events.addToCalendar,
                        directions: copy.events.directions,
                      }}
                    />
                  ))}
                </div>

                <div className="mt-14 flex justify-center">
                  <img
                    src="/to-simran-arjun-wedding/assets/12-baraat.webp"
                    alt="Baraat procession"
                    loading="lazy"
                    width={460}
                    height={258}
                    className="w-80 sm:w-[420px] h-auto cutout-shadow"
                  />
                </div>
              </div>
            </section>

            {/* 6. VENUE (Deep Emerald Twilight) */}
            <section id="venue" className="relative py-24 px-5 overflow-hidden text-cream text-center bg-[#0B3B30]/75">
              <img
                src="/to-simran-arjun-wedding/assets/18-pattern-elephant.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={1254}
                height={1254}
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-20"
              />

              <div className="relative z-10 max-w-4xl mx-auto space-y-6">
                <SectionHeading
                  title={copy.venue.heading}
                  lang={lang}
                  light
                  reducedMotion={reducedMotion}
                />
                <p
                  className={`text-base sm:text-xl text-haldi ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading italic'
                  }`}
                >
                  {copy.venue.line}
                </p>

                <img
                  src="/to-simran-arjun-wedding/assets/20-haveli.webp"
                  alt={copy.venue.name}
                  loading="lazy"
                  width={480}
                  height={360}
                  className="w-72 sm:w-96 h-auto mx-auto cutout-shadow"
                />

                <p
                  className={`text-xl sm:text-2xl font-semibold text-cream ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
                  }`}
                >
                  {copy.venue.name}
                </p>
                <p
                  className={`text-sm sm:text-base text-cream/90 inline-flex items-center gap-2 justify-center ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans'
                  }`}
                >
                  <MapPin className="w-4 h-4 text-haldi shrink-0" />
                  <span>{copy.venue.address}</span>
                </p>

                <div>
                  <a
                    href={weddingConfig.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-gold bg-cream/90 text-emerald text-xs font-semibold hover:bg-haldi hover:text-maroon transition-colors"
                  >
                    {copy.venue.openInMaps}
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 text-left">
                  {copy.venue.notes.map((n) => (
                    <div
                      key={n.label}
                      className="rounded-2xl border border-gold/55 bg-[#0B3B30]/88 p-4 backdrop-blur-md shadow-md"
                    >
                      <p className="text-xs text-haldi font-semibold">{n.label}</p>
                      <p
                        className={`text-xs sm:text-sm text-cream mt-1 ${
                          lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans'
                        }`}
                      >
                        {n.value}
                      </p>
                    </div>
                  ))}
                </div>

                <RangoliFloor reducedMotion={reducedMotion} />
              </div>
            </section>

            {/* Marigold Swag bridge: Venue -> RSVP */}
            <MarigoldSwag />

            {/* 7. RSVP (Back to Cream-Pink Dawn) */}
            <section id="rsvp" className="relative py-24 px-5 overflow-hidden">
              <div className="relative z-10 max-w-xl mx-auto rounded-3xl border border-gold/60 bg-cream/85 backdrop-blur-md p-6 sm:p-10 shadow-xl text-center">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <img
                    src="/to-simran-arjun-wedding/assets/19-envelope.webp"
                    alt="RSVP"
                    loading="lazy"
                    width={160}
                    height={120}
                    className="w-28 h-auto cutout-shadow"
                  />
                  <WaxSealBadge />
                </div>
                <SectionHeading
                  title={copy.rsvp.heading}
                  lang={lang}
                  reducedMotion={reducedMotion}
                />
                <p
                  className={`text-sm text-maroon/80 mt-2 mb-6 ${
                    lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans'
                  }`}
                >
                  {copy.rsvp.line}
                </p>
                <RsvpForm
                  defaultGuestName={guestName}
                  lang={lang}
                  copy={copy.rsvp}
                  events={copy.events.items}
                  onWishAdded={(wish) => setSessionWishes((prev) => [wish, ...prev])}
                />
              </div>

              {/* Floating Wishes Wall */}
              <WishesWall heading={copy.wishes.heading} wishes={combinedWishes} lang={lang} />
            </section>

            {/* 8. FAQ */}
            <section id="faq" className="py-16 px-5">
              <div className="text-center mb-10">
                <SectionHeading
                  title={copy.faq.heading}
                  lang={lang}
                  reducedMotion={reducedMotion}
                />
              </div>
              <FaqAccordion items={copy.faq.items} lang={lang} />
            </section>
          </main>

          {/* 9. CLOSING */}
          <footer className="relative pt-16 pb-0 overflow-hidden text-center">
            <div className="max-w-2xl mx-auto px-6 space-y-4">
              <MonogramWreath
                initials={copy.hero.monogram}
                lang={lang}
                reducedMotion={reducedMotion}
              />
              <img
                src="/to-simran-arjun-wedding/assets/02-couple.webp"
                alt={copy.hero.coupleNames}
                loading="lazy"
                width={280}
                height={370}
                className="w-48 sm:w-56 h-auto mx-auto cutout-shadow"
              />
              <p
                className={`text-xl sm:text-2xl text-maroon ${
                  lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading italic'
                }`}
              >
                {copy.closing.blessings}
              </p>
              <p
                className={`text-2xl sm:text-3xl font-semibold text-maroon ${
                  lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
                }`}
              >
                {copy.closing.families}
              </p>
              <p
                className={`text-3xl text-rani ${
                  lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-script text-5xl'
                }`}
              >
                {copy.closing.thankYou}
              </p>
              <p className="font-sans text-xs tracking-[0.26em] uppercase text-emerald font-semibold">
                {copy.closing.hashtag}
              </p>
              <img
                src="/to-simran-arjun-wedding/assets/09-cushion-lounge.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={340}
                height={226}
                className="w-64 sm:w-80 h-auto mx-auto pt-4 cutout-shadow"
              />
            </div>

            <div className="relative mt-6 py-5 overflow-hidden text-cream">
              <img
                src="/to-simran-arjun-wedding/assets/18-pattern-elephant.webp"
                alt=""
                aria-hidden="true"
                loading="lazy"
                width={1254}
                height={1254}
                className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-emerald/88" />
              <p className="relative z-10 font-sans text-xs tracking-[0.24em] uppercase">
                {copy.closing.madeWithLove}
              </p>
            </div>
            <p className="relative z-10 py-5 px-4 text-center text-xs text-emerald">Made with love by{" "}<a href="https://aaiyeji.in" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Aaiyeji.in</a>{" · "}<a href="/to-simran-arjun-wedding/en" className="underline underline-offset-4">English</a>{" · "}<a href="/to-simran-arjun-wedding/?lang=pa" lang="pa" className="underline underline-offset-4">ਪੰਜਾਬੀ</a></p>
          </footer>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
