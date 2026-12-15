import { useEffect, useState } from "react";
import { weddingConfig } from "../data/weddingConfig";

function computeTime(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
    secs: Math.floor((diff / 1000) % 60),
  };
}

export function WeddingCountdown() {
  const [time, setTime] = useState(() =>
    computeTime(weddingConfig.countdown.targetIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(computeTime(weddingConfig.countdown.targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const items = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.mins },
    { label: "Seconds", value: time.secs },
  ];

  return (
    <div className="mt-8 inline-flex items-center gap-6 border-y border-royal-gold/40 px-6 py-4 sm:gap-10">
      {items.map((item) => (
        <div key={item.label} className="text-center">
          <div className="font-serif text-2xl font-medium text-royal-ink sm:text-3xl">
            {String(item.value).padStart(2, "0")}
          </div>
          <div className="font-label text-[10px] uppercase tracking-[0.2em] text-royal-wine/75">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}
