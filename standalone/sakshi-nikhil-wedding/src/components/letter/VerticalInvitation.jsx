import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, ChevronDown, Clock, Compass, MapPin, X } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import { CLIENT_PHOTOS, ROYAL_ASSETS } from '../../data/royalAssets';
import { downloadEventCalendar } from '../../utils/calendar';
import {
  ArchPortalReveal,
  DepthParallax,
  EditorialTitleReveal,
  FloralCanopyReveal,
  HeroStageReveal,
  MaskedArtReveal,
  ROYAL_EASE,
  RoyalArchCrownSvg,
  RoyalMonogramSeal,
  RoyalPlacard,
  RoyalSceneDivider,
  RoyalSvgFlourish,
  RoyalTasselDrop,
  ScrollProgressLine,
  StationeryReveal,
} from '../motion/RoyalMotionSystem';
import RSVPForm from '../RSVPForm';
import WeddingDateReveal from '../motion/WeddingDateReveal';

/**
 * Subtle cusped jharokha filigree crest crowning portrait frames
 */
function JharokhaFrameSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 280 78"
      fill="none"
      className={`vi-jharokha-svg ${className}`}
      aria-hidden="true"
    >
      <path
        d="M8 76 C12 46, 36 28, 68 24 C86 22, 102 10, 118 14 C128 8, 136 4, 140 2 C144 4, 152 8, 162 14 C178 10, 194 22, 212 24 C244 28, 268 46, 272 76"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path
        d="M20 76 C24 52, 46 36, 74 32 C90 30, 105 20, 120 22 C130 16, 136 12, 140 10 C144 12, 150 16, 160 22 C175 20, 190 30, 206 32 C234 36, 256 52, 260 76"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.65"
      />
      <circle cx="140" cy="4" r="2.6" fill="currentColor" />
    </svg>
  );
}

/**
 * Subtle atmospheric henna mandala peeking softly from Mehendi background edges
 */
function MehendiHennaMandala({ className = '' }) {
  return (
    <svg viewBox="0 0 220 220" fill="none" className={className} aria-hidden="true">
      <circle cx="110" cy="110" r="96" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
      <circle cx="110" cy="110" r="78" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="110" cy="110" r="56" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="110" cy="110" r="30" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="110" cy="110" r="10" fill="currentColor" fillOpacity="0.22" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 30} 110 110)`}>
          <path
            d="M110 32 C122 44, 122 64, 110 78 C98 64, 98 44, 110 32 Z"
            stroke="currentColor"
            strokeWidth="1.05"
            fill="currentColor"
            fillOpacity="0.06"
          />
          <path
            d="M110 14 C116 20, 116 27, 110 32 C104 27, 104 20, 110 14 Z"
            stroke="currentColor"
            strokeWidth="0.9"
          />
          <circle cx="110" cy="48" r="2.1" fill="currentColor" fillOpacity="0.45" />
          <path
            d="M110 80 Q116 88 110 98 Q104 88 110 80 Z"
            stroke="currentColor"
            strokeWidth="0.85"
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * Subtle henna lotus botanical emblem for Mehendi accent
 */
function HennaCornerMotif({ className = '' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path d="M4 60 C12 36, 28 20, 56 8" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.5" />
      <path d="M22 36 C16 28, 14 20, 18 14 C24 18, 26 26, 22 36 Z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.14" />
      <path d="M30 28 C38 22, 46 20, 52 24 C48 30, 40 32, 30 28 Z" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.14" />
      <circle cx="16" cy="44" r="2" fill="currentColor" fillOpacity="0.45" />
      <circle cx="42" cy="14" r="1.8" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

const EVENTS_BY_ID = Object.fromEntries(WEDDING_DATA.events.map((e) => [e.id, e]));
const MEHENDI_EVENT = EVENTS_BY_ID.mehendi;
const SANGEET_EVENT = EVENTS_BY_ID.sangeet;
const HALDI_EVENT = EVENTS_BY_ID.haldi;
const WEDDING_EVENT = EVENTS_BY_ID.wedding;

export default function VerticalInvitation({ t, language = 'hi' }) {
  const [lightbox, setLightbox] = useState(null);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [inactivityTriggered, setInactivityTriggered] = useState(false);
  const inactivityHandledRef = useRef(false);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const isHi = language === 'hi';

  // One-time 5-second inactivity reminder after the envelope opens:
  // never auto-scrolls and never interrupts if the visitor scrolls early.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 36) {
        setHasScrolled(true);
        if (!inactivityHandledRef.current) {
          inactivityHandledRef.current = true;
          window.clearTimeout(timer);
        }
      }
      const docHeight = document.documentElement.scrollHeight;
      const nearEnd = docHeight - y - window.innerHeight < 140;
      setIsNearBottom((prev) => (prev === nearEnd ? prev : nearEnd));
    };

    const timer = window.setTimeout(() => {
      if (!inactivityHandledRef.current && window.scrollY <= 36) {
        inactivityHandledRef.current = true;
        setInactivityTriggered(true);
      }
    }, 5000);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Compute separate language route URLs cleanly for both standalone (`/`, `/en`)
  // and subpath hosting (`/to-sakshi-nikhil-wedding`, `/to-sakshi-nikhil-wedding/en`)
  const { hiHref, enHref } = useMemo(() => {
    const currentPath = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : '';
    const basePath = currentPath.replace(/\/(en|hi)$/, '') || '';
    return { hiHref: basePath || '/', enHref: `${basePath}/en` };
  }, []);

  const mehendi = MEHENDI_EVENT;
  const sangeet = SANGEET_EVENT;
  const haldi = HALDI_EVENT;
  const wedding = WEDDING_EVENT;

  // Exact localized helper fields while keeping approved client data verbatim
  const copy = {
    eyebrowHero: isHi
      ? 'जैन परिवार का स्नेहिल आमंत्रण'
      : 'The Jain Family Cordially Invites You to the Wedding Ceremony of',
    coupleDisplayA: isHi ? 'साक्षी' : 'Sakshi',
    coupleDisplayB: isHi ? 'निखिल' : 'Nikhil',
    dateDisplay: isHi ? WEDDING_DATA.date.hi : WEDDING_DATA.date.en,
    locDisplay: isHi ? WEDDING_DATA.location.displayHi : WEDDING_DATA.location.displayEn,
    scrollCue: isHi ? 'आमंत्रण देखने के लिए नीचे स्क्रॉल करें' : 'Scroll to explore the invitation',
    viewCouple: isHi ? 'साक्षी और निखिल का चित्र देखें' : 'View portrait of Sakshi & Nikhil',
    portraitsEyebrow: isHi ? 'मान मंदिर महल · शाही चित्र दीर्घा' : 'Man Mandir Palace · Portrait Gallery',
    portraitsHeading: isHi ? 'वधू एवं वर' : 'The Bride & The Groom',
    portraitsCopy: isHi
      ? 'ग्वालियर किले और मान मंदिर महल की नक्काशीदार बलुआ पत्थर विरासत के बीच, दो हृदय और दो परिवार एक नई शुरुआत का उत्सव मना रहे हैं।'
      : 'Amidst the carved sandstone heritage of Gwalior Fort and Man Mandir Palace, two hearts and two families unite to celebrate forever.',
    brideRole: isHi ? 'वधू' : 'The Bride',
    groomRole: isHi ? 'वर' : 'The Groom',
    familiesEyebrow: isHi ? 'सादर आशीर्वाद सहित' : 'With Blessings From',
    familiesHeading: isHi ? 'दो परिवार, एक बंधन' : 'Two Families, One Union',
    brideFamLabel: isHi ? 'वधू पक्ष' : "Bride's Family",
    groomFamLabel: isHi ? 'वर पक्ष' : "Groom's Family",
    ceremony1: isHi ? 'समारोह I · मेहंदी और पुष्प' : 'Ceremony I · Henna & Florals',
    ceremony2: isHi ? 'समारोह II · संगीत और नृत्य' : 'Ceremony II · Music & Dance',
    ceremony3: isHi ? 'समारोह III · प्रातः कालीन उत्सव' : 'Ceremony III · Morning Courtyard',
    ceremony4: isHi ? 'समारोह IV · पावन परिणय' : 'Ceremony IV · The Sacred Union',
    weddingTitle: isHi ? 'शुभ विवाह' : 'The Wedding',
    dressCode: isHi ? 'पोशाक: पीला' : 'Dress Code: Yellow',
    addCal: isHi ? 'कैलेंडर में जोड़ें' : 'Add to Calendar',
    directions: isHi ? 'मार्ग देखें' : 'Get Directions',
    finaleEyebrow: isHi ? 'ग्वालियर की तारों भरी संध्या में' : 'Under the Stars of Gwalior',
    finaleQuote: isHi
      ? 'आपकी उपस्थिति हमारे इस पावन उत्सव को और भी अविस्मरणीय बनाएगी।'
      : 'Your presence will make our celebration even more special.',
    finaleSig: isHi ? 'साक्षी एवं निखिल' : 'Sakshi & Nikhil',
    invitedBy: isHi
      ? 'सादर आमंत्रण: मधु जैन एवं समस्त परिवार जन'
      : 'Invited by Madhu Jain & entire family',
    madeWithLove: isHi ? 'Aaiyeji द्वारा स्नेहपूर्वक निर्मित' : 'Made with love by Aaiyeji',
  };

  const coupleHero = {
    src: CLIENT_PHOTOS.couple,
    name: `${copy.coupleDisplayA} & ${copy.coupleDisplayB}`,
    objectPosition: '50% 24%',
  };

  const individualPortraits = [
    {
      src: CLIENT_PHOTOS.bride,
      role: copy.brideRole,
      name: copy.coupleDisplayA,
      objectPosition: '50% 6%',
    },
    {
      src: CLIENT_PHOTOS.groom,
      role: copy.groomRole,
      name: copy.coupleDisplayB,
      objectPosition: '50% 20%',
    },
  ];

  return (
    <div className={`vi-letter ${isHi ? 'vi-lang-hi' : 'vi-lang-en'}`}>
      {/* Discreet antique-gold reading progress hairline — NO navigation bar */}
      <ScrollProgressLine />

      {/* Subtle continuous Gwalior Fort horizon continuity */}
      <div className="vi-fort-backdrop" aria-hidden="true">
        <img
          src={ROYAL_ASSETS.gwaliorFort}
          alt=""
          className="vi-fort-backdrop__img"
          fetchPriority="high"
        />
        <div className="vi-fort-backdrop__wash" />
      </div>

      <main className="vi-scroll-sheet">
        <span className="vi-sheet-border" aria-hidden="true" />
        <span className="vi-sheet-inner-line" aria-hidden="true" />

        {/* ================================================================
            1. OPENING HERO — INFORMATION FIRST + REAL COUPLE AS CENTERPIECE
            Embossed S & N monogram, couple names, date, and real couple portrait
            framed inside a sculpted Gwalior jharokha arch against soft dawn fort.
            ================================================================ */}
        <section id="vi-hero" className="vi-section vi-hero">
          <div className="vi-hero__atmos" aria-hidden="true">
            <img
              src={`${import.meta.env.BASE_URL}assets/backgrounds/gwalior-fort-hero.webp`}
              alt=""
              className="vi-hero__atmos-img"
              width="1080"
              height="514"
              decoding="async"
            />
            <div className="vi-hero__atmos-tint" />
            <div className="vi-hero__sunbeam" />
          </div>
          <div className="vi-stone-grain" aria-hidden="true" />

          <div className="vi-container vi-center vi-rel vi-hero__inner">
            <motion.div
              className="rm-jain-symbol"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.64, delay: 0.12, ease: ROYAL_EASE }}
            >
              <img
                src={ROYAL_ASSETS.jainSymbol}
                alt={
                  isHi
                    ? 'जैन प्रतीक — परस्परोपग्रहो जीवानाम'
                    : 'Jain Symbol — Parasparopagraho Jivanam'
                }
                className="rm-jain-symbol__img"
                width="384"
                height="618"
                decoding="async"
              />
            </motion.div>

            <motion.p
              className={`vi-eyebrow vi-hero__eyebrow ${
                inactivityTriggered && !hasScrolled ? 'is-reminded' : ''
              }`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.18, ease: ROYAL_EASE }}
            >
              {copy.eyebrowHero}
            </motion.p>

            <motion.h1
              className="vi-hero__names"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.64, delay: 0.24, ease: ROYAL_EASE }}
            >
              <span>{copy.coupleDisplayA}</span>
              <em aria-hidden="true">&amp;</em>
              <span>{copy.coupleDisplayB}</span>
            </motion.h1>

            {/* Signature Antique-Gold Scratch-to-Reveal Wedding Date Plaque */}
            <WeddingDateReveal dateText={copy.dateDisplay} language={language} />

            <motion.p
              className="vi-hero__location"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.3, ease: ROYAL_EASE }}
            >
              {copy.locDisplay}
            </motion.p>

            {/* Primary Emotional Centerpiece: Real Photograph of Sakshi & Nikhil Together */}
            <HeroStageReveal className="vi-hero-portrait-wrap" delay={0.28}>
              <button
                type="button"
                className="vi-hero-portrait"
                onClick={() => setLightbox(coupleHero)}
                aria-label={copy.viewCouple}
              >
                <JharokhaFrameSvg className="vi-hero-portrait__crest" />
                <div className="vi-hero-portrait__arch">
                  <img
                    src={coupleHero.src}
                    alt="Sakshi & Nikhil"
                    style={{ objectPosition: coupleHero.objectPosition }}
                    width="1195"
                    height="1316"
                    fetchPriority="high"
                  />
                  <span className="vi-jharokha-frame__sheen" aria-hidden="true" />
                </div>
                <span className="vi-hero-portrait__pedestal" aria-hidden="true" />
              </button>
            </HeroStageReveal>

            {/* Subtle Scroll Invitation Indicator below main Hero content */}
            <motion.div
              className={`vi-scroll-cue ${hasScrolled ? 'is-dismissed' : ''} ${
                inactivityTriggered && !hasScrolled ? 'is-reminded' : ''
              }`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: hasScrolled ? 0 : 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48, ease: ROYAL_EASE }}
              aria-hidden={hasScrolled}
            >
              <span className={`vi-scroll-cue__text ${isHi ? 'vi-scroll-cue__text--hi' : ''}`}>
                {copy.scrollCue}
              </span>
              <ChevronDown size={18} strokeWidth={1.75} className="vi-scroll-cue__arrow" aria-hidden="true" />
            </motion.div>
          </div>

          <RoyalSceneDivider tone="hero-to-gallery" />
        </section>

        {/* ================================================================
            2. BRIDE & GROOM INDIVIDUAL PORTRAITS + MAN MANDIR HERITAGE
            Balanced dual vertical palace arches against dissolved Man Mandir facade
            ================================================================ */}
        <section id="vi-couple" className="vi-section vi-couple">
          <div className="vi-jaali-texture" aria-hidden="true" />
          <div className="vi-stone-grain" aria-hidden="true" />

          <div className="vi-mandir-backdrop-wrap">
            <ArchPortalReveal className="vi-mandir-backdrop">
              <img
                src={ROYAL_ASSETS.manMandirFacade}
                alt="Man Mandir Palace facade in Gwalior with turquoise tile inlays"
                className="vi-mandir-img"
                width="1200"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </ArchPortalReveal>
          </div>

          <div className="vi-container vi-center vi-rel vi-couple__intro">
            <StationeryReveal>
              <span className="vi-eyebrow">{copy.portraitsEyebrow}</span>
            </StationeryReveal>
            <h2 className="vi-heading vi-heading--editorial">
              <EditorialTitleReveal>{copy.portraitsHeading}</EditorialTitleReveal>
            </h2>
            <RoyalSvgFlourish />
            <StationeryReveal>
              <p className="vi-copy">{copy.portraitsCopy}</p>
            </StationeryReveal>
          </div>

          <div className="vi-container vi-rel">
            <div className="vi-dual-portraits">
              {individualPortraits.map((photo, idx) => (
                <MaskedArtReveal key={photo.src} delay={idx * 0.12} className="vi-dual-portraits__slot">
                  <button
                    type="button"
                    className="vi-jharokha-frame"
                    onClick={() => setLightbox(photo)}
                    aria-label={`View portrait of ${photo.name}`}
                  >
                    <JharokhaFrameSvg />
                    <div className="vi-jharokha-frame__arch">
                      <img
                        src={photo.src}
                        alt={photo.name}
                        style={{ objectPosition: photo.objectPosition }}
                        width="880"
                        height="1131"
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="vi-jharokha-frame__sheen" aria-hidden="true" />
                    </div>
                    <span className="vi-jharokha-frame__plate">
                      <small>{photo.role}</small>
                      <strong>{photo.name}</strong>
                    </span>
                  </button>
                </MaskedArtReveal>
              ))}
            </div>
          </div>

          <RoyalSceneDivider tone="gallery-to-families" />
        </section>

        {/* ================================================================
            3. FAMILY BLESSINGS — UNIFIED ARCHITECTURAL MONUMENT
            ================================================================ */}
        <section id="vi-families" className="vi-section vi-families-sec">
          <div className="vi-jaali-texture vi-jaali-texture--warm" aria-hidden="true" />
          <div className="vi-stone-grain" aria-hidden="true" />

          <div className="vi-container vi-rel vi-center">
            <div className="vi-section-seal-rule" aria-hidden="true">
              <span className="vi-section-seal-rule__line" />
              <RoyalMonogramSeal size="divider" />
              <span className="vi-section-seal-rule__line" />
            </div>

            <div className="vi-family-monument">
              <ArchPortalReveal className="vi-colonnade-crown">
                <div className="vi-colonnade-arch-well" aria-hidden="true">
                  <div className="vi-colonnade-backdrop-glow" />
                </div>
                <img
                  src={ROYAL_ASSETS.palaceArches}
                  alt="Carved sandstone palace arches and octagonal jharokhas"
                  className="vi-colonnade-img"
                  width="1000"
                  height="500"
                  loading="lazy"
                  decoding="async"
                />
              </ArchPortalReveal>

              <div className="vi-monument-lintel" aria-hidden="true">
                <span className="vi-monument-lintel__gem" />
              </div>

              <RoyalPlacard variant="families" className="vi-family-tablet" delay={0.1}>
                <span className="vi-eyebrow">{copy.familiesEyebrow}</span>
                <h2 className="vi-heading vi-heading--editorial">
                  <EditorialTitleReveal>{copy.familiesHeading}</EditorialTitleReveal>
                </h2>
                <RoyalSvgFlourish />

                <div className="vi-family-grid">
                  <StationeryReveal delay={0.12} className="vi-family-col">
                    <span className="vi-family-label">{copy.brideFamLabel}</span>
                    <p className="vi-family-names">
                      <span className="vi-name-chunk">Sumat Kumar Jain</span>{' '}
                      <span className="vi-name-amp">&amp;</span>{' '}
                      <span className="vi-name-chunk">Krishna Jain</span>
                    </p>
                  </StationeryReveal>

                  <span className="vi-family-sep" aria-hidden="true" />

                  <StationeryReveal delay={0.18} className="vi-family-col">
                    <span className="vi-family-label">{copy.groomFamLabel}</span>
                    <p className="vi-family-names">
                      <span className="vi-name-chunk">Late Dr. Sunil Kumar Jain</span>{' '}
                      <span className="vi-name-amp">&amp;</span>{' '}
                      <span className="vi-name-chunk">Madhu Jain</span>
                    </p>
                  </StationeryReveal>
                </div>
              </RoyalPlacard>
            </div>
          </div>

          <RoyalSceneDivider tone="families-to-mehendi" />
        </section>

        {/* ================================================================
            4. MEHENDI — BOTANICAL EMERALD & FLOWING CALLIGRAPHIC SERIF
            ================================================================ */}
        <section id="vi-mehendi" className="vi-section vi-mehendi">
          <div className="vi-mehendi__trellis" aria-hidden="true" />
          <motion.div
            className="vi-mehendi__henna-bg"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 1.0, ease: ROYAL_EASE }}
          >
            <MehendiHennaMandala className="vi-mehendi__mandala vi-mehendi__mandala--l" />
            <MehendiHennaMandala className="vi-mehendi__mandala vi-mehendi__mandala--r" />
          </motion.div>
          <div className="vi-stone-grain" aria-hidden="true" />
          <HennaCornerMotif className="vi-henna-motif vi-henna-motif--bl" />
          <HennaCornerMotif className="vi-henna-motif vi-henna-motif--br" />

          <div className="vi-canopy-stage">
            <div className="vi-canopy-rail" aria-hidden="true" />
            <RoyalTasselDrop side="left" />
            <RoyalTasselDrop side="right" />
            <FloralCanopyReveal className="vi-toran-full">
              <img
                src={ROYAL_ASSETS.marigoldGarlands}
                alt=""
                className="vi-toran-full__img"
                width="1120"
                height="373"
                loading="lazy"
                decoding="async"
              />
            </FloralCanopyReveal>
          </div>

          <div className="vi-container vi-rel vi-center vi-mehendi__content">
            <RoyalMonogramSeal size="badge" />
            <StationeryReveal>
              <span className="vi-ceremony-num vi-ceremony-num--mehendi">{copy.ceremony1}</span>
            </StationeryReveal>
            <h2 className="vi-title-mehendi">
              <EditorialTitleReveal>{t.events.names.mehendi}</EditorialTitleReveal>
            </h2>
            <RoyalSvgFlourish variant="botanical" />

            <RoyalPlacard variant="mehendi" delay={0.1}>
              <div className="vi-ledger-row">
                <Clock size={16} aria-hidden="true" />
                <span>
                  <strong className="vi-date-strong">{isHi ? mehendi.dateHi : mehendi.dateEn}</strong>
                  <span className="vi-row-sep" aria-hidden="true">·</span>
                  <span>{isHi ? mehendi.timeHi : mehendi.timeEn}</span>
                </span>
              </div>
              <div className="vi-ledger-row vi-ledger-row--venue">
                <span className="vi-venue-line">
                  <MapPin size={16} aria-hidden="true" />
                  <strong className="vi-venue-strong">{isHi ? mehendi.venueHi : mehendi.venueEn}</strong>
                </span>
                <span className="vi-address-text">
                  {isHi
                    ? 'फ्लैट नं. G-1, गिरराज अपार्टमेंट, कृष्णापुरी, मुरार, ग्वालियर।'
                    : 'Flat No. G-1, Girraj Apartment, Krishnapuri, Morar, Gwalior.'}
                </span>
              </div>

              <div className="vi-btn-row vi-btn-row--center">
                <button
                  type="button"
                  className="vi-btn vi-btn--emerald"
                  onClick={() => downloadEventCalendar(mehendi, 'Mehendi')}
                >
                  <CalendarPlus size={15} aria-hidden="true" />
                  <span>{copy.addCal}</span>
                </button>
              </div>
            </RoyalPlacard>
          </div>
        </section>

        {/* ================================================================
            5. SANGEET — CINEMATIC RAJASTHANI CELEBRATION & INTEGRATED STAGE
            Expressive Cinzel Decorative foil lettering + cohesive layered troupe
            ================================================================ */}
        <section id="vi-sangeet" className="vi-section vi-sangeet">
          <div className="vi-sangeet__backdrop-jaali" aria-hidden="true" />
          <div className="vi-sangeet__spotlight" aria-hidden="true" />
          <div className="vi-sangeet__side-glow vi-sangeet__side-glow--l" aria-hidden="true" />
          <div className="vi-sangeet__side-glow vi-sangeet__side-glow--r" aria-hidden="true" />

          <div className="vi-container vi-center vi-rel">
            <RoyalMonogramSeal size="badge" className="rm-monogram--on-dark" />
            <StationeryReveal>
              <span className="vi-eyebrow vi-eyebrow--light">{copy.ceremony2}</span>
            </StationeryReveal>
            <h2 className="vi-title-sangeet">
              <EditorialTitleReveal>{t.events.names.sangeet}</EditorialTitleReveal>
            </h2>
            <RoyalSvgFlourish light />

            {/* 1. FIRST: Rajasthani Folk Musicians (Primary Opening Visual) */}
            <div className="vi-sangeet-pavilion vi-sangeet-pavilion--musicians">
              <RoyalArchCrownSvg className="vi-sangeet-pavilion__arch" stroke="#E2BE66" />
              <div className="vi-sangeet-pavilion__backdrop" aria-hidden="true" />
              <MaskedArtReveal delay={0.08} className="vi-sangeet-solo vi-sangeet-solo--musicians">
                <img
                  src={ROYAL_ASSETS.folkMusicians}
                  alt="Rajasthani folk musicians performing with dholak, shehnai, harmonium and sarangi"
                  className="vi-sangeet-musicians"
                  width="1000"
                  height="500"
                  loading="lazy"
                  decoding="async"
                />
              </MaskedArtReveal>
              <div className="vi-sangeet-floor" aria-hidden="true">
                <span className="vi-stage-dais" />
              </div>
            </div>

            {/* 2. SECOND: Event Information & CTAs */}
            <RoyalPlacard variant="nocturne" delay={0.12}>
              <div className="vi-ledger-row vi-ledger-row--light">
                <Clock size={16} aria-hidden="true" />
                <span>
                  <strong className="vi-date-strong--light">{isHi ? sangeet.dateHi : sangeet.dateEn}</strong>
                  <span className="vi-row-sep" aria-hidden="true">·</span>
                  <span>{isHi ? sangeet.timeHi : sangeet.timeEn}</span>
                </span>
              </div>
              <div className="vi-ledger-row vi-ledger-row--light vi-ledger-row--venue">
                <span className="vi-venue-line">
                  <MapPin size={16} aria-hidden="true" />
                  <strong className="vi-venue-strong--light">{isHi ? sangeet.venueHi : sangeet.venueEn}</strong>
                </span>
                <span className="vi-address-text">
                  {isHi
                    ? 'मेला ग्राउंड रोड, ग्वालियर, मध्य प्रदेश।'
                    : 'Mela Ground Road, Gwalior, Madhya Pradesh.'}
                </span>
              </div>

              <div className="vi-btn-row vi-btn-row--center">
                <button
                  type="button"
                  className="vi-btn vi-btn--gold-ghost"
                  onClick={() => downloadEventCalendar(sangeet, 'Sangeet')}
                >
                  <CalendarPlus size={15} aria-hidden="true" />
                  <span>{copy.addCal}</span>
                </button>
                <a
                  href={sangeet.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vi-btn vi-btn--gold-solid"
                >
                  <Compass size={15} aria-hidden="true" />
                  <span>{copy.directions}</span>
                </a>
              </div>
            </RoyalPlacard>

            {/* 3. THIRD: Ghoomar Dancers (Celebratory Visual Conclusion) */}
            <div className="vi-sangeet-dancers-stage">
              <div className="vi-sangeet-dancers-stage__glow" aria-hidden="true" />
              <MaskedArtReveal delay={0.14} className="vi-sangeet-solo vi-sangeet-solo--dancers">
                <img
                  src={ROYAL_ASSETS.ghoomarDancers}
                  alt="Rajasthani Ghoomar dancers in royal maroon, mustard and emerald attire"
                  className="vi-sangeet-dancers"
                  width="1000"
                  height="500"
                  loading="lazy"
                  decoding="async"
                />
              </MaskedArtReveal>
              <div className="vi-sangeet-floor" aria-hidden="true">
                <span className="vi-stage-dais" />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            6. HALDI — REFINED IVORY, SOFT TURMERIC & SUNLIT COURTYARD
            ================================================================ */}
        <section id="vi-haldi" className="vi-section vi-haldi">
          <div className="vi-jaali-texture vi-jaali-texture--gold" aria-hidden="true" />
          <div className="vi-stone-grain" aria-hidden="true" />

          <div className="vi-container vi-center vi-rel">
            <RoyalMonogramSeal size="badge" />
            <StationeryReveal>
              <span className="vi-ceremony-num vi-ceremony-num--haldi">{copy.ceremony3}</span>
            </StationeryReveal>
            <h2 className="vi-title-haldi">
              <EditorialTitleReveal>{t.events.names.haldi}</EditorialTitleReveal>
            </h2>
            <RoyalSvgFlourish variant="haldi" />

            <ArchPortalReveal className="vi-haldi-celebration" delay={0.08}>
              <RoyalArchCrownSvg className="vi-courtyard-crown" stroke="#9B6E18" />
              <div className="vi-haldi-celebration__frame">
                <img
                  src={ROYAL_ASSETS.haldiCelebration}
                  alt={
                    isHi
                      ? 'हल्दी समारोह में साक्षी और निखिल परिवार के साथ'
                      : 'Sakshi and Nikhil celebrating Haldi surrounded by family applying turmeric amidst marigold decorations'
                  }
                  className="vi-haldi-celebration__img"
                  width="1024"
                  height="576"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="vi-attire-dais vi-attire-dais--warm" aria-hidden="true" />
            </ArchPortalReveal>

            <StationeryReveal delay={0.1} className="vi-dresscode-wrap">
              <span className="vi-dresscode">{copy.dressCode}</span>
            </StationeryReveal>

            <RoyalPlacard variant="haldi" delay={0.12}>
              <div className="vi-ledger-row">
                <Clock size={16} aria-hidden="true" />
                <span>
                  <strong className="vi-date-strong">{isHi ? haldi.dateHi : haldi.dateEn}</strong>
                  <span className="vi-row-sep" aria-hidden="true">·</span>
                  <span>{isHi ? haldi.timeHi : haldi.timeEn}</span>
                </span>
              </div>
              <div className="vi-ledger-row vi-ledger-row--venue">
                <span className="vi-venue-line">
                  <MapPin size={16} aria-hidden="true" />
                  <strong className="vi-venue-strong">{isHi ? haldi.venueHi : haldi.venueEn}</strong>
                </span>
                <span className="vi-address-text">
                  {isHi
                    ? 'मेला ग्राउंड रोड, ग्वालियर, मध्य प्रदेश।'
                    : 'Mela Ground Road, Gwalior, Madhya Pradesh.'}
                </span>
              </div>

              <div className="vi-btn-row vi-btn-row--center">
                <button
                  type="button"
                  className="vi-btn vi-btn--outline"
                  onClick={() => downloadEventCalendar(haldi, 'Haldi')}
                >
                  <CalendarPlus size={15} aria-hidden="true" />
                  <span>{copy.addCal}</span>
                </button>
                <a
                  href={haldi.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vi-btn vi-btn--maroon"
                >
                  <Compass size={15} aria-hidden="true" />
                  <span>{copy.directions}</span>
                </a>
              </div>
            </RoyalPlacard>
          </div>
        </section>

        {/* ================================================================
            7. THE WEDDING — GRANDEST CEREMONIAL PALACE UNION
            Layered royal doorway silhouette + uncropped mandap + S & N monogram
            ================================================================ */}
        <section id="vi-wedding" className="vi-section vi-wedding">
          <div className="vi-wedding__door-ghost" aria-hidden="true">
            <img src={ROYAL_ASSETS.palaceDoors} alt="" width="1000" height="666" loading="lazy" decoding="async" />
          </div>
          <div className="vi-wedding__glow" aria-hidden="true" />
          <div className="vi-wedding__arch-halo" aria-hidden="true" />

          <div className="vi-container vi-center vi-rel">
            <RoyalMonogramSeal size="wedding" />

            <StationeryReveal>
              <span className="vi-eyebrow vi-eyebrow--light">{copy.ceremony4}</span>
            </StationeryReveal>
            <h2 className="vi-title-wedding">
              <EditorialTitleReveal>{copy.weddingTitle}</EditorialTitleReveal>
            </h2>
            <RoyalSvgFlourish light />

            <ArchPortalReveal className="vi-mandap-stage" delay={0.08}>
              <RoyalArchCrownSvg className="vi-mandap-crown" stroke="#E2BE66" />
              <DepthParallax distance={10}>
                <img
                  src={ROYAL_ASSETS.weddingMandap}
                  alt="Grand royal sandstone wedding mandap draped in crimson silk, jasmine garlands and golden lanterns"
                  className="vi-mandap-img"
                  width="1120"
                  height="747"
                  loading="lazy"
                  decoding="async"
                />
              </DepthParallax>
              <div className="vi-stage-dais" aria-hidden="true" />
            </ArchPortalReveal>

            <RoyalPlacard variant="nocturne" delay={0.12}>
              <p className="vi-climax-couple">
                {copy.coupleDisplayA} &amp; {copy.coupleDisplayB}
              </p>

              <div className="vi-ledger-row vi-ledger-row--light">
                <Clock size={16} aria-hidden="true" />
                <span>
                  <strong className="vi-date-strong--light">{isHi ? wedding.dateHi : wedding.dateEn}</strong>
                  <span className="vi-row-sep" aria-hidden="true">·</span>
                  <span>{isHi ? wedding.timeHi : wedding.timeEn}</span>
                </span>
              </div>
              <div className="vi-ledger-row vi-ledger-row--light vi-ledger-row--venue">
                <span className="vi-venue-line">
                  <MapPin size={16} aria-hidden="true" />
                  <strong className="vi-venue-strong--light">{isHi ? wedding.venueHi : wedding.venueEn}</strong>
                </span>
                <span className="vi-address-text">
                  {isHi
                    ? 'मेला ग्राउंड रोड, ग्वालियर, मध्य प्रदेश।'
                    : 'Mela Ground Road, Gwalior, Madhya Pradesh.'}
                </span>
              </div>

              <div className="vi-btn-row vi-btn-row--center">
                <button
                  type="button"
                  className="vi-btn vi-btn--gold-ghost"
                  onClick={() => downloadEventCalendar(wedding, 'The Wedding')}
                >
                  <CalendarPlus size={15} aria-hidden="true" />
                  <span>{copy.addCal}</span>
                </button>
                <a
                  href={wedding.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vi-btn vi-btn--gold-solid"
                >
                  <Compass size={15} aria-hidden="true" />
                  <span>{copy.directions}</span>
                </a>
              </div>
            </RoyalPlacard>
          </div>
        </section>

        {/* ================================================================
            8. EVENING LAMP BRIDGE, ILLUMINATED FORT, RSVP & AAIYEJI FOOTER
            ================================================================ */}
        <section id="vi-finale" className="vi-section vi-finale">
          <div className="vi-finale__sky" aria-hidden="true" />

          <div className="vi-container vi-center vi-rel">
            <StationeryReveal className="vi-finale__lamps" delay={0.08}>
              <div className="vi-finale__lamp-aura" aria-hidden="true" />
              <img
                src={ROYAL_ASSETS.brassDiyaLantern}
                alt="Traditional brass standing diya flanked by glowing crimson-glass lanterns and rose petals"
                width="900"
                height="450"
                loading="lazy"
                decoding="async"
              />
            </StationeryReveal>

            <StationeryReveal>
              <span className="vi-eyebrow vi-eyebrow--light">{copy.finaleEyebrow}</span>
            </StationeryReveal>
            <h2 className="vi-heading vi-heading--light vi-finale__headline">
              <EditorialTitleReveal>{copy.finaleQuote}</EditorialTitleReveal>
            </h2>
            <StationeryReveal delay={0.1}>
              <p className="vi-finale__sig">{copy.finaleSig}</p>
            </StationeryReveal>
            <RoyalSvgFlourish light />
          </div>

          <div className="vi-finale__fort-band" aria-hidden="true">
            <img
              src={ROYAL_ASSETS.gwaliorFortNight}
              alt=""
              className="vi-finale__fort-img"
              width="1380"
              height="690"
              loading="lazy"
              decoding="async"
            />
            <div className="vi-finale__fort-fade" />
          </div>

          <div className="vi-container vi-rel vi-rsvp-wrap">
            <RSVPForm language={language} t={t} />
          </div>

          {/* Dedicated Royal Closing Footer — S & N Monogram, Aaiyeji Credit & Separate Language Links */}
          <footer className="vi-footer-royal">
            <div className="vi-footer-royal__rule" aria-hidden="true">
              <span />
              <em />
              <span />
            </div>

            <RoyalMonogramSeal size="footer" />

            <p className="vi-footer-royal__couple">
              {copy.coupleDisplayA} &amp; {copy.coupleDisplayB}
            </p>
            <p className="vi-footer-royal__date">
              {copy.dateDisplay} · {copy.locDisplay}
            </p>

            {/* Two Separate Links — Hindi (default base route) & English (/en), NOT a toggle */}
            <nav className="vi-footer-royal__langs" aria-label="Invitation languages">
              <a href={hiHref} className={language === 'hi' ? 'is-current' : ''}>
                हिन्दी
              </a>
              <span aria-hidden="true">·</span>
              <a href={enHref} className={language === 'en' ? 'is-current' : ''}>
                English
              </a>
            </nav>

            <p className="vi-footer-royal__invited">{copy.invitedBy}</p>

            <p className="vi-footer-royal__credit" data-brand="aaiyeji">
              Made with love by{' '}
              <a
                href="https://aaiyeji.in"
                target="_blank"
                rel="noopener noreferrer"
                className="vi-footer-royal__link"
              >
                Aaiyeji.in
              </a>
            </p>
          </footer>
        </section>
      </main>

      {/* Persistent 50%-transparent royal scroll line hovering cleanly over each section */}
      <div
        className={`vi-hover-scroll-hint ${isHi ? 'vi-hover-scroll-hint--hi' : ''} ${
          isNearBottom ? 'is-hidden' : ''
        }`}
        aria-hidden="true"
      >
        <span>{isHi ? 'आमंत्रण देखने के लिए स्क्रॉल करें' : 'Scroll to see invite'}</span>
        <ChevronDown size={14} strokeWidth={2} className="vi-hover-scroll-hint__arrow" />
      </div>

      {/* Authentic High-Res Portrait Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="vi-lightbox"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="vi-lightbox__close"
              onClick={closeLightbox}
              aria-label="Close photo preview"
            >
              <X size={20} />
            </button>
            <motion.img
              src={lightbox.src}
              alt={lightbox.name}
              className="vi-lightbox__img"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
