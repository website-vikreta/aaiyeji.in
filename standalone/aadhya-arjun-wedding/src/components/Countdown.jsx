import { useEffect, useState } from "react";

function computeTimeLeft(isoDate) {
  const diff = Math.max(0, new Date(isoDate).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function Countdown({ targetDate }) {
  const [remaining, setRemaining] = useState(() => computeTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setRemaining(computeTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "Days", value: remaining.days },
    { label: "Hours", value: remaining.hours },
    { label: "Minutes", value: remaining.minutes },
    { label: "Seconds", value: remaining.seconds },
  ];

  return (
    <div className="mx-auto grid max-w-lg grid-cols-4 gap-3 sm:gap-5">
      {units.map((u) => (
        <div
          key={u.label}
          className="rounded-xl border border-gold/45 bg-cream/90 px-2 py-4 text-center shadow-[0_10px_30px_rgba(16,41,31,0.06)]"
        >
          <div className="font-cormorant text-3xl font-semibold text-forestPrimary sm:text-4xl">
            {String(u.value).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-earthy/75 sm:text-xs">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}
