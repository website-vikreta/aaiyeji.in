import React, { useEffect, useRef, useState } from 'react';
import { CalendarPlus, ExternalLink, MapPin, RotateCcw, Heart, Share2 } from 'lucide-react';
import { CLIENT_PHOTOS } from '../content/photos';
import { WEDDING_CONTENT } from '../content/wedding';
import { gsap, prefersReducedMotion } from '../motion/gsapSetup';
import { ParticleCanvas } from './gate/ParticleCanvas';
import { DREAMY_FILTER, VenueScene } from './VenueScene';
import { FarmanSheet, InvitationFace, OPEN_H } from './farman/Farman';
import { ElephantPairIcon, GaneshIcon, HaldiIcon, KalashIcon, MandapIcon, RingsIcon } from './illustrations/CeremonyIcons';

interface CarpetWalkProps {
  onReplay: () => void;
}

function downloadIcs(title: string, startIso: string, endIso: string, location: string) {
  const fmt = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//VishalAndBhakti//Wedding//EN',
    'BEGIN:VEVENT',
    `DTSTART:${fmt(startIso)}`,
    `DTEND:${fmt(endIso)}`,
    `SUMMARY:${title} — Vishal & Bhakti`,
    `LOCATION:${location}`,
    'DESCRIPTION:With the blessings of Lord Ganesha, celebrating Vishal Jori & Bhakti Kadam.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${title.toLowerCase().replace(/\s+/g, '-')}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/** Native share sheet on phones; WhatsApp link where the Web Share API is missing. */
function shareInvite() {
  const url = `${location.origin}${location.pathname}`;
  const { shareText, invitationAria } = WEDDING_CONTENT.ui;
  if (navigator.share) {
    navigator.share({ title: invitationAria, text: shareText, url }).catch(() => undefined); // dismissed
  } else {
    window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`)}`, '_blank', 'noopener');
  }
}

// Akshata (rice) + petals for the finale: [left %, delay s, duration s, drift px, kind]
const AKSHATA = Array.from({ length: 64 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return [r(1) * 100, r(2) * 2.4, 2.6 + r(3) * 2.2, (r(4) - 0.5) * 120, i % 7 === 0 ? 'm' : i % 9 === 0 ? 'p' : i % 3 === 0 ? 'k' : 'r'] as const;
});

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

interface WindowResult {
  opacity: number;
  enterT: number; // 0 -> 1 eased enter progress
  local: number; // 0 -> 1 raw progress in window
  y: number;
  visible: boolean;
}

function easedWindow(
  p: number,
  start: number,
  end: number,
  opts?: { holdStart?: boolean; keepAtEnd?: boolean }
): WindowResult {
  const holdStart = opts?.holdStart ?? false;
  const keepAtEnd = opts?.keepAtEnd ?? false;
  if (p < start && !holdStart) return { opacity: 0, enterT: 0, local: 0, y: 26, visible: false };
  if (p > end && !keepAtEnd) return { opacity: 0, enterT: 1, local: 1, y: -22, visible: false };

  const span = Math.max(0.001, end - start);
  const local = Math.min(1, Math.max(0, (p - start) / span));

  if (!holdStart && local < 0.25) {
    const t = easeInOutCubic(local / 0.25);
    return { opacity: t, enterT: t, local, y: (1 - t) * 26, visible: t > 0.005 };
  }
  if (!keepAtEnd && local > 0.75) {
    const t = easeInOutCubic((1 - local) / 0.25);
    return { opacity: t, enterT: 1, local, y: -(1 - t) * 22, visible: t > 0.005 };
  }
  return { opacity: 1, enterT: 1, local, y: 0, visible: true };
}

const STOPS: [number, number][] = [
  [0.0, 0.1], // invite
  [0.09, 0.19], // blessing
  [0.18, 0.28], // families
  [0.27, 0.37], // engagement
  [0.36, 0.46], // photo
  [0.45, 0.55], // haldi
  [0.54, 0.64], // wedding
  [0.63, 0.73], // venue
  [0.72, 0.83], // satyanarayan puja (at the residence)
  [0.82, 0.95], // closing — then the farman rolls away for the finale
];

const smoothstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** How far the farman is unrolled for one stop: opens early in its window, rolls up late in it. */
function rollEnvelope(p: number, start: number, end: number, holdStart: boolean, keepAtEnd: boolean) {
  const local = (p - start) / Math.max(0.001, end - start);
  if (local < 0 && !holdStart) return 0;
  if (local > 1 && !keepAtEnd) return 0;
  const open = holdStart ? 1 : smoothstep(0.02, 0.3, local);
  const close = keepAtEnd ? 1 : 1 - smoothstep(0.7, 0.98, local);
  return Math.min(open, close);
}

const BTN_PRIMARY =
  'font-label inline-flex min-h-[44px] max-w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#8B1A1E] px-6 py-2.5 text-center text-xs font-semibold tracking-[0.08em] sm:tracking-[0.14em] text-[#FBF3E4] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#6E1215] active:scale-95';

const MILESTONES = [
  { p: 0.0, label: 'Invitation' },
  { p: 0.11, label: 'Blessing' },
  { p: 0.2, label: 'Families' },
  { p: 0.29, label: 'Engagement' },
  { p: 0.38, label: 'Moments' },
  { p: 0.47, label: 'Haldi' },
  { p: 0.56, label: 'Wedding' },
  { p: 0.65, label: 'Venue' },
  { p: 0.74, label: 'Satyanarayan' },
  { p: 0.84, label: 'Blessing' },
  { p: 0.95, label: 'Mandap' },
]

export const CarpetWalk: React.FC<CarpetWalkProps> = ({ onReplay }) => {
  const [progress, setProgress] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mandapRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);

  const reduced = prefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        isDesktop: '(min-width: 768px)',
        isMobile: '(max-width: 767px)',
      },
      (ctx) => {
        const { isMobile } = ctx.conditions as { isMobile: boolean };

        const updateScene = (p: number) => {
          setProgress(p);


          // Gentle walking bob (±2.5px, 2 cycles per 10% of p)
          const bobY = Math.sin(p * Math.PI * 40) * 2.5;

          // Layered depth now lives in <VenueScene>; this wrapper only keeps the gate's
          // final framing (scale 1.18, y -2%) plus a gentle walking bob.
          if (mandapRef.current) {
            mandapRef.current.style.transform = `translate3d(0, calc(-2% + ${(bobY * 0.4).toFixed(1)}px), 0) scale(1.18)`;
          }

          // Warm light builds toward the mandap — kept low so art stays saturated
          if (raysRef.current) {
            raysRef.current.style.opacity = String((0.04 + easeOutCubic(p) * 0.1).toFixed(3));
          }
        };

        // Render from the scrubbed tween value (not the raw scroll position) so the
        // walk eases behind the finger instead of stepping with each touch event.
        const state = { p: 0 };
        const st = gsap.to(
          state,
          {
            p: 1,
            ease: 'none',
            onUpdate: () => updateScene(state.p),
            scrollTrigger: {
              trigger: track,
              start: 'top top',
              end: 'bottom bottom',
              // Longer catch-up on phones: the walk glides after a flick instead of tracking every touch.
              scrub: isMobile ? 1.8 : 1,
            },
          }
        );

        updateScene(0);

        return () => {
          st.scrollTrigger?.kill();
          st.kill();
        };
      }
    );

    return () => mm.revert();
  }, [reduced]);

  // 10 stops along the aisle; windows overlap gently so there are zero dead zones
  const ws = STOPS.map(([s0, e0], i) =>
    easedWindow(progress, s0, e0, { holdStart: i === 0 })
  );
  const [wInvite, wBlessing, wFamilies, wEvent1, wPhoto2, wEvent2, wEvent3, wVenue, wPuja, wClosing] = ws;
  // elephants belong to the first face only; they toggle while the farman is rolled up
  const active = ws.reduce((best, w, i) => (w.opacity > ws[best].opacity ? i : best), 0);
  // Finale at the mandap: farman gone, akshata falls, शुभमंगल सावधान
  const wFinale = easedWindow(progress, 0.93, 1.0, { keepAtEnd: true });
  // The farman rolls up as you leave a stop and unrolls at the next, so the aisle shows while you walk
  const roll = Math.max(
    ...STOPS.map(([s0, e0], i) => rollEnvelope(progress, s0, e0, i === 0, false))
  );

  const photoEngagement = CLIENT_PHOTOS[1];
  const venueAddress = WEDDING_CONTENT.venue.addressEn;
  // banquet-hall events get the hall's address; the puja's venue line is already a full address
  const eventLocation = (ev: { venueEn: string }) =>
    ev.venueEn === WEDDING_CONTENT.venue.nameEn ? `${ev.venueEn}, ${venueAddress}` : ev.venueEn;

  // A face of the farman: cross-fades in place, only interactive when mostly visible
  const face = (w: WindowResult, node: React.ReactNode) =>
    w.visible && (
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-7 text-center"
        style={{
          opacity: w.opacity,
          transform: `translate3d(0, ${(w.y * 0.5).toFixed(1)}px, 0)`,
          pointerEvents: w.opacity > 0.6 ? 'auto' : 'none',
        }}
      >
        {node}
      </div>
    );

  const eventFace = (i: 0 | 1 | 2 | 3, art: React.ReactNode) => {
    const ev = WEDDING_CONTENT.events[i];
    return (
      <>
        {art}
        <h2 className="mt-3 font-serif-royal text-4xl leading-tight [@media(max-height:679px)]:mt-1 font-semibold text-[#8B1A1E]">{ev.titleEn}</h2>
        <p className="font-label mt-3 text-xs font-semibold tracking-[0.08em] sm:tracking-[0.16em] text-[#23140C]">
          {ev.dayEn}, {ev.dateEn}
        </p>
        <p className="mt-1 font-serif-royal text-3xl font-semibold text-[#7A2E14]">{ev.timeEn}</p>
        <p className="mt-1 font-serif-royal text-lg italic text-[#3D2416]">{ev.venueEn}</p>
        <button
          type="button"
          onClick={() => downloadIcs(ev.titleEn, ev.startIso, ev.endIso, eventLocation(ev))}
          className={`mt-6 [@media(max-height:679px)]:mt-3 ${BTN_PRIMARY}`}
        >
          <CalendarPlus className="h-4 w-4" />
          <span>{WEDDING_CONTENT.ui.addToCalendar}</span>
        </button>
      </>
    );
  };

  if (reduced) {
    // Reduced-motion accessible static stacked layout
    return (
      <div className="relative z-10 w-full px-4 py-12 space-y-10 text-center text-[#23140C]">
        <div className="mx-auto max-w-2xl rounded-3xl border border-[#B8893A]/60 bg-[#FBF3E4]/95 p-8">
          <GaneshIcon className="mx-auto h-24 w-24" title={WEDDING_CONTENT.ui.ganeshaAlt} />
          <p className="mt-2 font-serif-royal font-bold text-xl text-[#8B1A1E]">
            {WEDDING_CONTENT.invocation.english}
          </p>
          <h1 className="mt-3 font-serif-royal font-bold text-4xl text-[#23140C]">
            {WEDDING_CONTENT.couple.combinedEn}
          </h1>
          <p className="mt-2 font-sans-clean text-lg text-[#3D2416]">
            {WEDDING_CONTENT.couple.supportingEn}
          </p>
        </div>

        <div className="mx-auto max-w-3xl grid grid-cols-1 sm:grid-cols-2 gap-6">
          {CLIENT_PHOTOS.map((p) => (
            <figure
              key={p.id}
              className="rounded-3xl border border-[#B8893A]/60 bg-[#FBF3E4]/95 p-4"
            >
              <img
                src={p.src800}
                fetchPriority="low"
                decoding="async"
                alt={p.alt}
                width={p.width}
                height={p.height}
                style={{ objectPosition: p.objectPosition }}
                className="aspect-[3/4] w-full rounded-2xl object-cover"
              />
              <figcaption className="mt-3 font-sans-clean text-sm font-bold text-[#3D2416]">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {WEDDING_CONTENT.events.map((ev) => (
          <div
            key={ev.id}
            className="mx-auto max-w-2xl rounded-3xl border border-[#B8893A]/60 bg-[#FBF3E4]/95 p-8"
          >
            <h2 className="font-serif-royal font-bold text-3xl text-[#8B1A1E]">{ev.titleEn}</h2>
            <p className="mt-2 font-sans-clean text-lg font-bold">
              {ev.dayEn}, {ev.dateEn} • {ev.timeEn}
            </p>
            <p className="mt-1 font-sans-clean text-base">{ev.venueEn}</p>
            <button
              type="button"
              onClick={() => downloadIcs(ev.titleEn, ev.startIso, ev.endIso, eventLocation(ev))}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B8893A] px-6 py-2 font-sans-clean text-xs font-bold uppercase tracking-wider"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>{WEDDING_CONTENT.ui.addToCalendar}</span>
            </button>
          </div>
        ))}

        <div className="mx-auto max-w-2xl rounded-3xl border border-[#B8893A]/60 bg-[#FBF3E4]/95 p-8">
          <h2 className="font-serif-royal font-bold text-3xl text-[#8B1A1E]">
            {WEDDING_CONTENT.venue.nameEn}
          </h2>
          <p className="mt-2 font-sans-clean text-base">{venueAddress}</p>
          <a
            href={WEDDING_CONTENT.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8B1A1E] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FBF3E4]"
          >
            <MapPin className="h-4 w-4" />
            <span>{WEDDING_CONTENT.venue.ctaEn}</span>
          </a>
        </div>

        <div className="mx-auto max-w-2xl rounded-3xl border border-[#B8893A]/60 bg-[#FBF3E4]/95 p-8">
          <h2 className="font-serif-royal font-bold text-3xl text-[#8B1A1E]">{WEDDING_CONTENT.closing.finaleEn}</h2>
          <p className="mt-2 font-sans-clean text-lg">{WEDDING_CONTENT.closing.blessingEn}</p>
          <button
            type="button"
            onClick={shareInvite}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8B1A1E] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FBF3E4]"
          >
            <Share2 className="h-4 w-4" />
            <span>{WEDDING_CONTENT.ui.share}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={trackRef} className="relative w-full h-[1200vh] md:h-[1000vh]">
      {/* Sticky 1-Point Perspective Venue Walk Stage. CSS sticky (not a GSAP pin, which freezes
          the height in px) + .stage-h so no page strip shows when the mobile URL bar hides. */}
      <div
        ref={stageRef}
        className="stage-h sticky top-0 w-full overflow-hidden bg-[#32190F]"
      >
        {/* LAYER 1: Seamless Illustrated Venue Aisle & Mandap (starts at scale 1.18 matching GateJourney) */}
        <div
          ref={mandapRef}
          className="pointer-events-none absolute inset-0 z-0 will-change-transform"
          style={{ transform: 'translate3d(0, -2%, 0) scale(1.18)', filter: DREAMY_FILTER }}
        >
          <VenueScene progress={progress} />
        </div>

        {/* LAYER 5: Continuous Volumetric Golden Light Rays */}
        <div
          ref={raysRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-15 mix-blend-screen"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(255, 238, 175, 0.85) 0%, rgba(232, 137, 43, 0.25) 50%, transparent 78%)',
          }}
        />

        {/* LAYER 6: Foreground Drifting Petals & Dust Motes */}
        <ParticleCanvas active speedMultiplier={1.15} />

        {/* LAYER 7: Soft Atmospheric Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, transparent 48%, rgba(35, 20, 12, 0.46) 100%)',
          }}
        />

        {/* LAYER 8: Fog clouds drifting at the floor and the canopy edges; centre stays clear */}
        <div aria-hidden="true" className="venue-fog pointer-events-none absolute inset-0 z-20"><i /><i /><i /><i /></div>

        {/* THE FARMAN — the same scroll from the opening; only its text changes as you walk */}
        <div
          className="stage-gap relative z-30 flex h-full w-full items-center justify-center px-4 pointer-events-none"
          style={{ opacity: 1 - wFinale.opacity, visibility: wFinale.opacity > 0.99 ? 'hidden' : undefined }}
        >
          <FarmanSheet height={`max(14px, calc(${OPEN_H} * ${roll.toFixed(3)}))`} elephants={active === 0}>
            {face(
              wInvite,
              <InvitationFace />
            )}

            {face(
              wBlessing,
              <>
                <GaneshIcon className="h-24 w-24" title={WEDDING_CONTENT.ui.ganeshaAlt} />
                <p className="mt-3 whitespace-nowrap font-serif-royal text-xl font-semibold text-[#8B1A1E] sm:text-2xl">
                  {WEDDING_CONTENT.invocation.english}
                </p>
                <p className="mt-4 font-serif-royal text-xl font-medium leading-relaxed text-[#3D2416]">
                  {WEDDING_CONTENT.couple.supportingEn}
                </p>
              </>
            )}

            {face(
              wFamilies,
              <>
                <p className="font-label text-[11px] font-semibold tracking-[0.22em] text-[#7A2E14]">
                  {WEDDING_CONTENT.families.headingEn}
                </p>
                <p className="mt-3 font-serif-royal text-[1.7rem] leading-tight font-semibold text-[#8B1A1E] sm:text-3xl">
                  {WEDDING_CONTENT.families.groomFamilyEn}
                </p>
                <KalashIcon className="my-3 h-16 w-16" title={WEDDING_CONTENT.ui.kalashAlt} />
                <p className="font-serif-royal text-[1.7rem] leading-tight font-semibold text-[#8B1A1E] sm:text-3xl">
                  {WEDDING_CONTENT.families.brideFamilyEn}
                </p>
                <p className="mx-auto mt-3 max-w-[58%] font-serif-royal text-lg leading-snug italic text-[#23140C] sm:text-xl">{WEDDING_CONTENT.families.requestEn}</p>
              </>
            )}

            {face(wEvent1, eventFace(0, <RingsIcon className="h-28 w-60 max-w-full" title="" />))}

            {face(
              wPhoto2,
              <>
                <div className="w-[80%] rounded-lg bg-[linear-gradient(135deg,#FBE7A6,#C8933A_45%,#7E5214)] p-[5px] shadow-[0_10px_24px_rgba(60,30,10,0.28)]">
                <div className="aspect-[3/4] overflow-hidden rounded-[5px] border-2 border-[#FBF3E4] bg-[#F6E9D3]">
                  <picture>
                    <source media="(min-width: 1024px)" srcSet={photoEngagement.src1600} />
                    <img
                      src={photoEngagement.src800}
                      fetchPriority="low"
                      decoding="async"
                      alt={photoEngagement.alt}
                      width={photoEngagement.width}
                      height={photoEngagement.height}
                      style={{
                        objectPosition: photoEngagement.objectPosition,
                        transform: `scale(${(1 + wPhoto2.local * 0.06).toFixed(4)})`,
                      }}
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
                </div>
                {(() => {
                  const [title, date] = photoEngagement.caption.split(' • ');
                  return (
                    <>
                      <p className="mt-4 font-serif-royal text-2xl font-semibold text-[#8B1A1E]">{title}</p>
                      {date && (
                        <p className="font-label mt-1 text-xs font-semibold tracking-[0.08em] text-[#23140C] sm:tracking-[0.16em]">
                          {date}
                        </p>
                      )}
                    </>
                  );
                })()}
              </>
            )}

            {face(wEvent2, eventFace(1, <HaldiIcon className="h-24 w-44" title="" />))}
            {face(wEvent3, eventFace(2, <MandapIcon className="h-28 w-28" title="" />))}

            {face(
              wVenue,
              <>
                <p className="font-label text-[11px] font-semibold tracking-[0.22em] text-[#3D5229]">
                  {WEDDING_CONTENT.venue.headingEn}
                </p>
                <h2 className="mt-3 font-serif-royal text-4xl font-semibold text-[#8B1A1E]">
                  {WEDDING_CONTENT.venue.nameEn}
                </h2>
                <p className="mt-3 font-serif-royal text-xl font-medium text-[#23140C]">{venueAddress}</p>
                <a
                  href={WEDDING_CONTENT.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 ${BTN_PRIMARY}`}
                >
                  <MapPin className="h-4 w-4" />
                  <span>{WEDDING_CONTENT.venue.ctaEn}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </>
            )}

            {face(wPuja, eventFace(3, <KalashIcon className="h-24 w-24" title="" />))}

            {face(
              wClosing,
              <>
                <ElephantPairIcon className="mb-3 w-[88%] max-w-[17rem]" title="" />
                <p className="font-serif-royal text-[1.7rem] sm:text-3xl font-semibold leading-snug text-[#8B1A1E]">
                  {WEDDING_CONTENT.closing.blessingEn}
                </p>
                <p className="font-label mt-3 text-[11px] font-semibold tracking-[0.2em] text-[#7A2E14]">
                  {WEDDING_CONTENT.closing.hostsEn}
                </p>
                <button type="button" onClick={shareInvite} className={`mt-6 ${BTN_PRIMARY}`}>
                  <Share2 className="h-4 w-4" />
                  <span>{WEDDING_CONTENT.ui.share}</span>
                </button>
              </>
            )}
          </FarmanSheet>
        </div>

        {/* FINALE — akshata shower over the mandap */}
        {wFinale.visible && (
          <div className="absolute inset-0 z-30" style={{ opacity: wFinale.opacity }}>
            <div aria-hidden="true" className="akshata pointer-events-none absolute inset-0 overflow-hidden">
              {AKSHATA.map(([left, delay, dur, dx, kind], i) => (
                <i
                  key={i}
                  className={`akshata-${kind}`}
                  style={{ left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${dur}s`, ['--dx' as string]: `${dx}px` }}
                />
              ))}
            </div>
            <div
              className="flex h-full flex-col items-center justify-center px-6 text-center"
              style={{ transform: `translate3d(0, ${wFinale.y.toFixed(1)}px, 0)` }}
            >
              <div className="max-w-full rounded-[2rem] bg-[radial-gradient(ellipse_at_center,rgba(251,243,228,0.92)_0%,rgba(251,243,228,0.75)_55%,rgba(251,243,228,0)_75%)] px-4 py-12 sm:px-10">
                <GaneshIcon className="mx-auto h-16 w-16" title={WEDDING_CONTENT.ui.ganeshaAlt} />
                <h2 className="mt-3 font-serif-royal text-[2.4rem] font-semibold leading-tight text-[#8B1A1E] [text-wrap:balance] sm:text-5xl">
                  {WEDDING_CONTENT.closing.finaleEn}
                </h2>
                <p className="font-script mt-2 text-4xl text-[#7A2E14]">{WEDDING_CONTENT.couple.combinedEn}</p>
                <p className="font-label mt-3 text-xs font-semibold tracking-[0.22em] text-[#23140C]">
                  {WEDDING_CONTENT.couple.datesSummaryEn}
                </p>
                <button type="button" onClick={onReplay} className={`mt-6 ${BTN_PRIMARY}`}>
                  <RotateCcw className="h-4 w-4" />
                  <span>{WEDDING_CONTENT.closing.replayEn}</span>
                </button>
                <footer lang="en" className="mt-6 font-serif-royal text-[15px] text-[#3D2416]">
                  <p>
                    Designed with{' '}
                    <Heart aria-label="love" className="inline h-3.5 w-3.5 -translate-y-px fill-[#8B1A1E] text-[#8B1A1E]" /> by{' '}
                    <a href="https://aaiyeji.in" target="_blank" rel="noopener" className="font-semibold text-[#8B1A1E] underline-offset-2 hover:underline">
                      aaiyeji.in
                    </a>
                  </p>
                  <p className="mt-1">
                    {WEDDING_CONTENT.ui.readItIn}{' '}
                    <a
                      href={WEDDING_CONTENT.ui.switchHref}
                      lang={WEDDING_CONTENT.ui.switchLang}
                      className="font-semibold text-[#8B1A1E] underline underline-offset-2"
                    >
                      {WEDDING_CONTENT.ui.switchLabel}
                    </a>
                  </p>
                </footer>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Journey Progress Marker (gold line with diyas that light per placard) */}
        <div
          aria-hidden="true"
          className="stage-pill-b pointer-events-none absolute left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 rounded-full border border-[#B8893A]/65 bg-[#FBF3E4]/92 px-3.5 py-1.5 shadow-md"
        >
          {MILESTONES.map((m, idx) => {
            const lit = progress >= m.p - 0.03;
            return (
              <React.Fragment key={m.label}>
                <span
                  title={m.label}
                  className={`h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full transition-all duration-400 ${
                    lit
                      ? 'bg-[#E8892B] shadow-[0_0_8px_rgba(232,137,43,0.9)] scale-110'
                      : 'bg-[#B8893A]/35'
                  }`}
                />
                {idx < MILESTONES.length - 1 && (
                  <span className="hidden sm:block h-[1px] w-3.5 bg-[#B8893A]/40" />
                )}
              </React.Fragment>
            );
          })}
        </div>

      </div>
    </div>
  );
};
