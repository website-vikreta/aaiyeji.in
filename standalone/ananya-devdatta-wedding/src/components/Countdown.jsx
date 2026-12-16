import { useEffect, useState } from "react";
import { weddingConfig } from "../data/weddingConfig";

function getTimeLeft(targetDateStr) {
  const target = new Date(`${targetDateStr}T11:00:00+05:30`).getTime();
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function Countdown() {
  const [time, setTime] = useState(() => getTimeLeft(weddingConfig.weddingDate));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getTimeLeft(weddingConfig.weddingDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Mins", value: time.minutes },
    { label: "Secs", value: time.seconds },
  ];

  return (
    <div className="mt-6 flex items-center justify-center gap-5 sm:gap-8">
      {units.map((u) => (
        <div key={u.label} className="text-center">
          <div className="font-serif text-2xl font-semibold text-peshwa-gold sm:text-3xl">
            {String(u.value).padStart(2, "0")}
          </div>
          <div className="font-sans text-[10px] uppercase tracking-[0.2em] text-peshwa-parchment/70">
            {u.label}
          </div>
        </div>
      ))}
    </div>
  );
}
