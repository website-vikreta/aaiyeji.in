"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789&:·- ";

interface SplitFlapRowProps {
  label: string;
  value: string;
  startDelayMs?: number;
  active: boolean;
  highlight?: boolean;
}

/**
 * Vintage mechanical railway departure-board row.
 * Rapidly cycles characters like a physical split-flap board before locking onto the value.
 */
export function SplitFlapRow({
  label,
  value,
  startDelayMs = 0,
  active,
  highlight = false,
}: SplitFlapRowProps) {
  const target = value.toUpperCase();
  const [display, setDisplay] = useState(() => (active ? target : " ".repeat(target.length)));

  useEffect(() => {
    if (!active) {
      setDisplay(" ".repeat(target.length));
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    let cancelled = false;
    const timeouts: number[] = [];

    const startId = window.setTimeout(() => {
      const steps = 10;
      const intervalMs = 52;
      let tick = 0;

      const step = () => {
        if (cancelled) return;
        tick += 1;
        const next = target
          .split("")
          .map((ch, i) => {
            if (ch === " ") return " ";
            const lockAt = Math.max(2, Math.floor((i / target.length) * steps) + 3);
            if (tick >= lockAt) return ch;
            return CHARSET[(tick * 7 + i * 13) % (CHARSET.length - 1)];
          })
          .join("");
        setDisplay(next);
        if (tick < steps + 4) {
          timeouts.push(window.setTimeout(step, intervalMs));
        } else {
          setDisplay(target);
        }
      };

      step();
    }, startDelayMs);

    timeouts.push(startId);
    return () => {
      cancelled = true;
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [active, target, startDelayMs]);

  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <span className="font-sign text-[11px] font-semibold uppercase tracking-[0.26em] text-brass-bright sm:w-36 sm:shrink-0">
        {label}
      </span>
      <div
        className="flex flex-wrap gap-[2px] sm:flex-nowrap sm:justify-end"
        aria-label={`${label}: ${value}`}
      >
        {display.split("").map((ch, idx) => (
          <span
            key={idx}
            className={cn(
              "flap-tile inline-flex h-7 w-[17px] items-center justify-center rounded-[2px] font-sign text-sm font-bold tracking-normal sm:h-9 sm:w-[22px] sm:text-base",
              highlight ? "text-cream" : "text-aged",
              ch === " " && "opacity-35"
            )}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </div>
    </div>
  );
}
