"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowUpRight,
  Check,
  CheckCheck,
  Lock,
  MapPin,
  MoreVertical,
  Navigation,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Phone } from "@/components/site/ui";
import { demoHref, linkPreviews } from "@/lib/demos";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LANGS = [
  { id: "en", label: "English", shot: "/site/features/lang-chintan-en.webp", cls: "" },
  { id: "hi", label: "हिंदी", shot: "/site/features/lang-chintan-hi.webp", cls: "font-deva" },
] as const;

interface ShowcaseItem {
  id: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  backdrop: string;
  visual: React.ReactNode;
}

/** Auto-plays a muted video inside a Phone mockup when scrolled into view, resets sound off on leave/reload. */
function PhoneVideoPreview({
  src,
  poster,
  label,
  bg,
  browserUrl,
  clickHref,
  overlay,
}: {
  src: string;
  poster: string;
  label: string;
  bg: string;
  browserUrl?: string;
  clickHref?: string;
  overlay: React.ReactNode;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  const ensureSrc = (v: HTMLVideoElement) => {
    if (!v.getAttribute("src")) v.src = src;
  };

  const start = (fromUser = false) => {
    const v = videoRef.current;
    if (!v) return;
    if (fromUser) userPausedRef.current = false;
    ensureSrc(v);
    if (fromUser) v.muted = !soundOn;
    void v
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const togglePlayback = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      start(true);
    } else {
      userPausedRef.current = true;
      v.pause();
      setPlaying(false);
    }
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    const next = !soundOn;
    setSoundOn(next);
    v.muted = !next;
    if (next) {
      userPausedRef.current = false;
      ensureSrc(v);
      void v
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  useEffect(() => {
    const stopAll = (resetPause = false) => {
      const v = videoRef.current;
      if (v) {
        v.muted = true;
        v.pause();
      }
      setSoundOn(false);
      setPlaying(false);
      if (resetPause) userPausedRef.current = false;
    };

    const el = cardRef.current;
    const observer =
      el && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) {
                const v = videoRef.current;
                if (v && !userPausedRef.current) {
                  ensureSrc(v);
                  v.muted = true;
                  setSoundOn(false);
                  void v
                    .play()
                    .then(() => setPlaying(true))
                    .catch(() => setPlaying(false));
                }
              } else {
                stopAll(true);
              }
            },
            { threshold: 0.35 },
          )
        : null;
    if (observer && el) observer.observe(el);

    const onVisibility = () => {
      if (document.hidden) stopAll();
    };
    const onPageHide = () => stopAll(true);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onPageHide);
      stopAll(true);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  const videoEl = (
    <video
      ref={videoRef}
      poster={poster}
      preload="none"
      playsInline
      muted={!soundOn}
      loop
      onClick={clickHref ? undefined : togglePlayback}
      aria-label={label}
      className="h-full w-full cursor-pointer object-cover object-top"
    />
  );

  return (
    <div ref={cardRef} className="relative flex h-[22rem] items-end justify-center pt-6 sm:h-[25rem]">
      <div className="f-vphone w-[12rem] translate-y-6 sm:w-[13.5rem]">
        <Phone bg={bg} light={false}>
          <div className="flex h-full w-full flex-col">
            {browserUrl && (
              <div className="-mt-[4cqw] flex shrink-0 items-center gap-1 border-b border-black/10 bg-[#f1f3f4] px-2 pb-1 pt-0.5 text-[8px] text-[#3c4043]">
                <div className="flex min-w-0 flex-1 items-center gap-1 rounded-full bg-white px-2 py-0.5 shadow-[0_1px_1px_rgb(0_0_0/0.06)]">
                  <Lock className="size-2 shrink-0 text-[#5f6368]" aria-hidden="true" />
                  <span className="truncate font-medium">{browserUrl}</span>
                </div>
                <span aria-hidden="true" className="grid size-3.5 shrink-0 place-items-center rounded-[3px] border border-[#5f6368] text-[7px] font-bold leading-none text-[#5f6368]">
                  1
                </span>
                <MoreVertical className="size-2.5 shrink-0 text-[#5f6368]" aria-hidden="true" />
              </div>
            )}
            <div className="relative min-h-0 flex-1">
              {clickHref ? (
                <a href={clickHref} aria-label={`Open live demos from ${label}`} className="block h-full w-full">
                  {videoEl}
                </a>
              ) : (
                videoEl
              )}
              {!playing && !clickHref && (
                <button
                  type="button"
                  onClick={() => start(true)}
                  aria-label={`Play ${label}`}
                  className="group absolute inset-0 z-10 flex items-center justify-center bg-ink/5 pt-[18%] transition-colors hover:bg-ink/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral"
                >
                  <span className="grid size-11 place-items-center rounded-full bg-white/95 text-coral shadow-[0_12px_30px_-8px_rgb(27_20_36/0.45)] transition-transform duration-200 group-hover:scale-105">
                    <Play className="ml-0.5 size-4 fill-current" aria-hidden="true" />
                  </span>
                </button>
              )}
            </div>
          </div>
        </Phone>
      </div>
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? "Turn video music off" : "Turn video music on"}
        aria-pressed={soundOn}
        className={`absolute bottom-3 left-[calc(50%+3.5rem)] z-20 grid size-6 place-items-center rounded-full border shadow-sm backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-coral sm:bottom-3.5 sm:left-[calc(50%+4.2rem)] ${
          soundOn
            ? "border-coral bg-coral text-white"
            : "border-line/70 bg-white/95 text-ink hover:bg-white"
        }`}
      >
        {soundOn ? <Volume2 className="size-3" aria-hidden="true" /> : <VolumeX className="size-3" aria-hidden="true" />}
      </button>
      {overlay}
    </div>
  );
}

/** Smooth alternating vertical feature cards for /features (keeps homepage bento untouched). */
export function FeaturesVertical() {
  const root = useRef<HTMLElement>(null);
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [shot, setShot] = useState(0);
  const pv = linkPreviews[shot];

  useEffect(() => {
    const t = setTimeout(() => setShot((n) => (n + 1) % linkPreviews.length), 4500);
    return () => clearTimeout(t);
  }, [shot]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".f-row").forEach((row) => {
          gsap.from(row, {
            y: 36,
            autoAlpha: 0,
            duration: 0.95,
            ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 95%", once: true },
          });
          const phone = row.querySelector(".f-vphone");
          if (phone) {
            gsap.from(phone, {
              yPercent: 14,
              ease: "none",
              scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 0.5 },
            });
          }
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const items: ShowcaseItem[] = [
    {
      id: "whatsapp",
      title: "Your cover, in every chat",
      body: "Share the link and it opens as a proper card with your photo, your names and your date, not a bare blue link or a heavy PDF in the family WhatsApp group.",
      ctaLabel: `See ${pv.couple}'s invite`,
      ctaHref: pv.href,
      backdrop: "bg-[radial-gradient(circle_at_75%_25%,#f4e4e1,transparent_60%),linear-gradient(135deg,#faf5ef,#efe7dd)]",
      visual: (
        <div className="flex h-[24rem] items-center justify-center p-5 sm:h-[25rem] sm:p-7">
          <div className="w-full max-w-[21rem] rounded-[1.5rem] border border-line/60 bg-[#efe7dd] p-3 text-ink shadow-[0_24px_50px_-20px_rgb(27_20_36/0.35)] sm:p-4">
            <p className="w-fit rounded-xl rounded-tl-sm bg-white px-3 py-1.5 text-[13px] shadow-sm">Is the wedding date fixed? 👀</p>
            <div
              key={pv.couple}
              className="ml-auto mt-2.5 w-[88%] animate-[fadeUp_0.6s_cubic-bezier(0.22,1,0.36,1)] rounded-xl rounded-tr-sm bg-[#d9fdd3] p-1.5 shadow-sm motion-reduce:animate-none"
            >
              <div className="overflow-hidden rounded-lg bg-[#f6fbf4]">
                {/* eslint-disable-next-line @next/next/no-img-element -- the invite's real Open Graph cover */}
                <img src={pv.cover} alt={`${pv.couple}'s WhatsApp link preview`} width={1200} height={630} loading="lazy" className="aspect-[1200/630] w-full object-cover" />
                <div className="px-3 py-2">
                  <p className="line-clamp-2 min-h-[2.25rem] text-[13px] font-semibold leading-snug">{pv.title}</p>
                  <p className="mt-0.5 line-clamp-2 min-h-[2rem] text-xs text-ink-soft">{pv.description}</p>
                  <p className="mt-1 text-[11px] text-ink-soft/80">aaiyeji.in</p>
                </div>
              </div>
              <p className="truncate px-1.5 pb-0.5 pt-1.5 text-[13px] text-[#016694] underline">{pv.path}</p>
              <p className="flex items-center justify-end gap-1 px-1 text-[10px] text-ink-soft">
                12:45 <CheckCheck className="size-3.5 text-[#53bdeb]" aria-hidden="true" />
              </p>
            </div>
            <div className="mt-1 flex justify-center">
              {linkPreviews.map((l, j) => (
                <button
                  key={l.couple}
                  type="button"
                  aria-label={`Show ${l.couple}'s preview`}
                  aria-pressed={j === shot}
                  onClick={() => setShot(j)}
                  className="grid h-8 min-w-6 place-items-center px-2"
                >
                  <span className={`block h-1.5 rounded-full transition-all duration-300 ${j === shot ? "w-5 bg-coral" : "w-1.5 bg-ink/25"}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "languages",
      title: "In the language at home",
      body: "English plus Marathi, Hindi, Gujarati or Punjabi in the same link. Elders read warmly in their own script while friends switch to English. We confirm every word with you first.",
      ctaLabel: "Live demo: Chintan & Aishwarya",
      ctaHref: demoHref({ slug: "chintan-aishwarya" }),
      backdrop: "bg-[radial-gradient(circle_at_25%_25%,#e9ddf0,transparent_60%),linear-gradient(135deg,#f9f4ef,#f4e4e1)]",
      visual: (
        <div className="relative flex h-[22rem] items-end justify-center pt-6 sm:h-[25rem]">
          <div className="f-vphone w-[12rem] translate-y-6 sm:w-[13.5rem]">
            <Phone bg="#e6dcf3" light={false}>
              {LANGS.map((l) => (
                // eslint-disable-next-line @next/next/no-img-element -- static pre-sized screenshot
                <img
                  key={l.id}
                  src={l.shot}
                  alt={l.id === lang ? `Chintan & Aishwarya live invite in ${l.label}` : ""}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,filter] duration-500 ${
                    l.id === lang ? "opacity-100 blur-0" : "opacity-0 blur-[2px]"
                  }`}
                />
              ))}
            </Phone>
          </div>
          <div
            role="group"
            aria-label="Invite language"
            className="absolute bottom-6 left-4 z-10 flex gap-1 rounded-full border border-line/60 bg-white p-1.5 text-sm font-semibold text-ink shadow-[0_24px_48px_-16px_rgb(27_20_36/0.28)] sm:left-8"
          >
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={lang === l.id}
                onClick={() => setLang(l.id)}
                className={`rounded-full px-3.5 py-1.5 transition-colors duration-300 ${l.cls} ${
                  lang === l.id ? "bg-ink text-white" : "text-ink-soft hover:text-ink"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "video",
      title: "An invitation video, ready to share",
      body: "A vertical video reel crafted in the same theme as your website, sized for WhatsApp Status, Instagram and family groups. Included with both Signature and Royal.",
      ctaLabel: "Live demo: Vishal & Bhakti",
      ctaHref: demoHref({ slug: "vishal-bhakti", href: "/to-vishal-bhakti-wedding/en/" }),
      backdrop: "bg-[radial-gradient(circle_at_25%_25%,#f4e4e1,transparent_60%),linear-gradient(135deg,#fbf5ee,#efe2d2)]",
      visual: (
        <PhoneVideoPreview
          src="/site/features/invite-video.mp4"
          poster="/site/features/invite-video-poster.webp"
          label="Vishal & Bhakti wedding invitation video preview"
          bg="#f4e4d0"
          overlay={
            <div className="absolute bottom-6 left-4 z-10 whitespace-nowrap rounded-full border border-line/60 bg-white px-3 py-1 text-[11px] font-semibold text-ink shadow-[0_18px_40px_-14px_rgb(27_20_36/0.25)] sm:left-8 sm:px-3.5 sm:py-1.5 sm:text-xs">
              9:16 vertical · WhatsApp &amp; Reels
            </div>
          }
        />
      ),
    },
    {
      id: "card",
      title: "A matching invitation card",
      body: "A clean, high-resolution invitation card styled to match your website, ready to save on your phone, send on WhatsApp or print for elders. Included with both Signature and Royal.",
      ctaLabel: "Live demo: Dhurya Jawal",
      ctaHref: "/to-dhurya-jawal/",
      backdrop: "bg-[radial-gradient(circle_at_75%_25%,#dce9f7,transparent_60%),linear-gradient(135deg,#f5f8fc,#f8efe6)]",
      visual: (
        <div className="flex h-[22rem] items-start justify-center px-5 pt-4 sm:h-[25rem] sm:pt-6">
          <div className="w-[15.5rem] overflow-hidden rounded-t-2xl border border-b-0 border-line/70 bg-white p-1.5 pb-0 shadow-[0_28px_56px_-22px_rgb(27_20_36/0.35)] sm:w-[18.5rem]">
            {/* eslint-disable-next-line @next/next/no-img-element -- static pre-sized WebP card */}
            <img
              src="/site/features/invite-card-dhurya.webp"
              alt="Dhurya Jawal matching Marathi invitation card"
              width={800}
              height={1422}
              loading="lazy"
              className="h-auto w-full rounded-t-xl object-cover object-top"
            />
          </div>
        </div>
      ),
    },
    {
      id: "functions",
      title: "Every function, one link",
      body: "Haldi, mehendi, sangeet, wedding and reception, each with its own time, dress note and venue. Guests tap Directions and Google Maps takes them straight to the gate.",
      ctaLabel: "Live demo: Jitesh & Khushbu",
      ctaHref: demoHref({ slug: "khushbu-jitesh", href: "/to-khushbu-jitesh-wedding/" }),
      backdrop: "bg-[radial-gradient(circle_at_25%_20%,#f4e4e1,transparent_60%),linear-gradient(135deg,#faf5ef,#efe2d2)]",
      visual: (
        <PhoneVideoPreview
          src="/site/features/site-demo-video.mp4"
          poster="/site/features/site-demo-poster.webp"
          label="Jitesh & Khushbu wedding website preview"
          bg="#f1f3f4"
          browserUrl="aaiyeji.in/to-khushbu-jitesh-wedding"
          clickHref="/demo"
          overlay={
            <div className="absolute bottom-6 left-4 z-10 flex w-56 gap-3 rounded-2xl border border-line/60 bg-white p-3.5 text-ink shadow-[0_24px_48px_-16px_rgb(27_20_36/0.28)] sm:left-8">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#e4ead9]">
                <MapPin className="size-5 text-coral" aria-hidden="true" />
              </div>
              <div className="min-w-0 text-left">
                <p className="text-sm font-semibold">Mehndi</p>
                <p className="text-xs text-ink-soft">Fri 15 Jan · 4:00 pm</p>
                <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-coral">
                  <Navigation className="size-3" aria-hidden="true" /> Directions
                </p>
              </div>
            </div>
          }
        />
      ),
    },
    {
      id: "rsvp",
      title: "RSVPs without the phone calls",
      body: "Guests reply with a headcount right inside the invite, so you know who is coming before finalising the caterer or hotel rooms. Royal adds a live dashboard and guest export.",
      ctaLabel: "Live demo: Midnight Mosaic",
      ctaHref: demoHref({ slug: "ananya-kabir" }),
      backdrop: "bg-[radial-gradient(circle_at_75%_20%,#f6e6d0,transparent_60%),linear-gradient(135deg,#f8efe6,#f4e4e1)]",
      visual: (
        <div className="relative flex h-[22rem] items-end justify-center pt-6 sm:h-[25rem]">
          <div className="f-vphone w-[12rem] translate-y-6 sm:w-[13.5rem]">
            <Phone bg="#0f1b33" light>
              {/* eslint-disable-next-line @next/next/no-img-element -- static pre-sized screenshot */}
              <img src="/site/features/rsvp.webp" alt="Midnight Mosaic RSVP screen demo" loading="lazy" className="h-full w-full object-cover object-top" />
            </Phone>
          </div>
          <div className="absolute bottom-6 right-4 z-10 w-52 rounded-2xl border border-line/60 bg-white p-4 text-left text-ink shadow-[0_24px_48px_-16px_rgb(27_20_36/0.28)] sm:right-8">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft">New RSVP</p>
            <p className="mt-1 font-display text-lg font-semibold">Chatterjee family</p>
            <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-leaf">
              <Check className="size-3.5" aria-hidden="true" /> Attending · 3 guests
            </p>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section ref={root} id="features" className="mx-auto max-w-6xl px-5 pb-16 pt-8 sm:pb-24 sm:pt-12">
      <div className="space-y-8">
        {items.map((item, idx) => {
          const textFirst = idx % 2 === 1;
          return (
            <article
              key={item.id}
              className="f-row grid overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_24px_50px_-38px_rgb(27_20_36/0.28)] lg:grid-cols-2"
            >
              <div className={`overflow-hidden ${item.backdrop} ${textFirst ? "lg:order-last" : ""}`}>
                {item.visual}
              </div>

              <div className={`flex flex-col justify-center p-8 sm:p-10 lg:p-14 ${textFirst ? "lg:order-first" : ""}`}>
                <h2 className="font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-ink sm:text-4xl">
                  {item.title}
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft sm:text-base">{item.body}</p>
                <div className="mt-6">
                  <a
                    href={item.ctaHref}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral"
                  >
                    {item.ctaLabel} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
