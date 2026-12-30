import { useEffect, useState } from "react";
import { Heart, MessageCircle } from "lucide-react";
import { weddingData } from "../data/weddingData";
import PetalRain from "../components/PetalRain";

function getRemaining(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function FinalInvitationSection() {
  const [timeLeft, setTimeLeft] = useState(() =>
    getRemaining(weddingData.dates.countdownTarget)
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getRemaining(weddingData.dates.countdownTarget));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      id="rsvp"
      className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-ivory via-[#F2DBD5] to-blush py-24 text-center"
    >
      {/* Distant garden backdrop */}
      <img
        src="/to-ananya-devansh-wedding/assets/scenes/garden-landscape.webp"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-45"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ivory via-ivory/50 to-blush/70" />

      {/* Floral corners */}
      <img
        src="/to-ananya-devansh-wedding/assets/sprites/florals/florals-3.webp"
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="pointer-events-none absolute -left-6 bottom-0 w-44 opacity-70 sm:w-64"
      />
      <img
        src="/to-ananya-devansh-wedding/assets/sprites/florals/florals-4.webp"
        alt=""
        onError={(e) => (e.currentTarget.style.display = "none")}
        className="pointer-events-none absolute -right-6 bottom-0 w-44 opacity-70 sm:w-64"
      />

      <PetalRain count={14} className="absolute inset-0 z-10" />

      <div className="relative z-20 mx-auto max-w-2xl px-6">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-gold">
          {weddingData.closing.eyebrow}
        </p>

        <h2 className="mt-4 font-display text-4xl font-normal text-forest sm:text-6xl">
          {weddingData.couple.bride}{" "}
          <span className="font-script text-gold">&amp;</span>{" "}
          {weddingData.couple.groom}
        </h2>

        <p className="mx-auto mt-4 max-w-lg font-serif text-xl italic text-forest/85">
          &ldquo;{weddingData.closing.quote}&rdquo;
        </p>

        {/* Live Countdown */}
        <div className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-3 sm:gap-5">
          {[
            { label: "Days", value: timeLeft.days },
            { label: "Hours", value: timeLeft.hours },
            { label: "Mins", value: timeLeft.minutes },
            { label: "Secs", value: timeLeft.seconds },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-gold/45 bg-ivory/80 px-2 py-3 shadow-sm backdrop-blur-sm"
            >
              <div className="font-display text-2xl text-forest sm:text-3xl">
                {String(item.value).padStart(2, "0")}
              </div>
              <div className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-forest/70">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Couple illustration */}
        <div className="mt-10 flex justify-center">
          <img
            src="/to-ananya-devansh-wedding/assets/couple/bride-and-groom.webp"
            alt={`${weddingData.couple.bride} and ${weddingData.couple.groom}`}
            className="h-56 w-auto object-contain drop-shadow-[0_14px_24px_rgba(67,90,70,0.18)] sm:h-64"
          />
        </div>

        <p className="mt-6 text-xs text-forest/80 sm:text-sm">
          {weddingData.closing.rsvpNote}
        </p>

        <a
          href={weddingData.closing.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-gold/70 bg-forest px-8 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory shadow-md transition-all duration-300 hover:bg-forest/90"
        >
          <MessageCircle className="h-4 w-4 text-blush" />
          <span>Confirm Attendance</span>
        </a>

        <div className="mt-12 flex items-center justify-center gap-2 text-xs tracking-widest text-forest/70">
          <Heart className="h-3.5 w-3.5 text-dustyRose" />
          <span>{weddingData.closing.footer}</span>
        </div>
      </div>
      <p className="relative z-10 mt-8 px-4 text-center text-xs normal-case tracking-wide opacity-80">Made with love by{" "}<a href="https://aaiyeji.in" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Aaiyeji.in</a></p>
    </footer>
  );
}
