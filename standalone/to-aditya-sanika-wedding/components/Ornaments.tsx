import type { CSSProperties, ReactNode } from "react";

export function LotusMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 42"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M32 3.5c5.3 7.2 7.4 14.4 0 25.2-7.4-10.8-5.3-18 0-25.2Z" />
        <path d="M11.4 14.2c8.9.6 16.6 4.9 20.6 14.5-10 3.9-18.3-2-20.6-14.5Z" />
        <path d="M52.6 14.2c-8.9.6-16.6 4.9-20.6 14.5 10 3.9 18.3-2 20.6-14.5Z" />
        <path d="M2.3 28.8c10.6-2.6 22 .5 29.7 8.9C20 41.9 7.2 38.7 2.3 28.8Z" />
        <path d="M61.7 28.8c-10.6-2.6-22 .5-29.7 8.9C44 41.9 56.8 38.7 61.7 28.8Z" />
        <path d="M32 30.2v8" strokeLinecap="round" opacity=".7" />
      </g>
    </svg>
  );
}

export function OrnamentDivider({
  tone = "gold",
  className = "",
}: {
  tone?: "gold" | "ink";
  className?: string;
}) {
  return (
    <div className={`ornament-divider ornament-divider--${tone} ${className}`} aria-hidden="true">
      <span className="ornament-divider__line" />
      <span className="ornament-divider__diamond" />
      <LotusMark className="ornament-divider__lotus" />
      <span className="ornament-divider__diamond" />
      <span className="ornament-divider__line" />
    </div>
  );
}

export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4 116V38C4 18 18 4 38 4h78"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity=".65"
      />
      <path
        d="M16 116V44c0-15 13-28 28-28h72"
        stroke="currentColor"
        strokeWidth=".8"
        opacity=".35"
      />
      <path
        d="M33 28c9-7 19-4 21 5 1 7-5 13-12 11-6-2-8-9-4-14 4-4 10-2 11 3"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="38" cy="38" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function Monogram({
  variant = "dark",
  className = "",
  children,
}: {
  variant?: "dark" | "light";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <span className={`monogram monogram--${variant} ${className}`} aria-hidden="true">
      <span className="monogram__ring">
        <span className="monogram__initials">
          A<span className="monogram__amp">&amp;</span>S
        </span>
        {children}
      </span>
    </span>
  );
}

function mulberry32(seed: number) {
  let a = seed;
  return function random() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function Starfield({
  count = 38,
  seed = 9,
  className = "",
}: {
  count?: number;
  seed?: number;
  className?: string;
}) {
  const random = mulberry32(seed);
  const stars = Array.from({ length: count }, (_, index) => {
    const size = 1 + random() * 2.2;
    return {
      key: index,
      x: random() * 100,
      y: random() * 100,
      size,
      delay: random() * -8,
      duration: 4 + random() * 6,
      opacity: 0.25 + random() * 0.65,
    };
  });

  return (
    <div className={`starfield ${className}`} aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.key}
          className="starfield__star"
          style={
            {
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

const petalFiles = [
  "/assets/petal-1.webp",
  "/assets/petal-2.webp",
  "/assets/petal-3.webp",
  "/assets/petal-4.webp",
];

export function Petals({
  count = 14,
  seed = 4,
  className = "",
  light = false,
}: {
  count?: number;
  seed?: number;
  className?: string;
  light?: boolean;
}) {
  const random = mulberry32(seed);
  const petals = Array.from({ length: count }, (_, index) => {
    const size = 9 + random() * 16;
    return {
      key: index,
      x: random() * 100,
      delay: -random() * 22,
      duration: 16 + random() * 17,
      durationFall: 11 + random() * 15,
      drift: (random() - 0.5) * 130,
      rotate: random() * 360,
      size,
      file: petalFiles[Math.floor(random() * petalFiles.length)],
      opacity: 0.55 + random() * 0.4,
    };
  });

  return (
    <div
      className={`petals ${light ? "petals--light" : ""} ${className}`}
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <span
          key={petal.key}
          className="petal"
          style={
            {
              left: `${petal.x}%`,
              width: `${petal.size}px`,
              height: `${petal.size * 1.25}px`,
              backgroundImage: `url(${petal.file})`,
              opacity: petal.opacity,
              animationDelay: `${petal.delay}s`,
              animationDuration: `${petal.duration + petal.durationFall}s`,
              "--petal-drift": `${petal.drift}px`,
              "--petal-rotate": `${petal.rotate}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

type IconName =
  | "map"
  | "phone"
  | "calendar"
  | "share"
  | "plane"
  | "train"
  | "bed"
  | "music"
  | "check"
  | "close"
  | "chevron"
  | "whatsapp"
  | "arrow"
  | "download"
  | "lock"
  | "users"
  | "mail"
  | "instagram"
  | "star";

export function Icon({
  name,
  size = 18,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
    focusable: false,
  };

  switch (name) {
    case "map":
      return (
        <svg {...common}>
          <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <path d="M6.6 3.5 9 9l-2 1.5c1 2.2 2.8 4 5 5L13.5 13l5.5 2.4v3.1c0 1.1-.9 2-2 2C9.4 20.2 3.8 14.6 3.5 6.9c0-1.1.9-2 2-2h1.1Z" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3.5" y="5" width="17" height="16" rx="2.5" />
          <path d="M7.5 3v4M16.5 3v4M3.5 10h17M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
        </svg>
      );
    case "share":
      return (
        <svg {...common}>
          <circle cx="18" cy="5" r="2.5" />
          <circle cx="6" cy="12" r="2.5" />
          <circle cx="18" cy="19" r="2.5" />
          <path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" />
        </svg>
      );
    case "plane":
      return (
        <svg {...common}>
          <path d="M3 13.5 21 4l-4.4 17-5-6.4-6.1 2.2 2.2-4.9L3 13.5Z" />
          <path d="m11.6 14.6 4.8-5.2" />
        </svg>
      );
    case "train":
      return (
        <svg {...common}>
          <rect x="5" y="3" width="14" height="14" rx="4" />
          <path d="M5 10h14M9 17l-2 4M15 17l2 4M8.5 6.5h.01M15.5 6.5h.01M9 13h6" />
        </svg>
      );
    case "bed":
      return (
        <svg {...common}>
          <path d="M3 19v-8h18v8M3 16h18M3 11V7M21 11V7" />
          <path d="M6 11V8h5a2 2 0 0 1 2 2v1M13 11V9h3a2 2 0 0 1 2 2" />
        </svg>
      );
    case "music":
      return (
        <svg {...common}>
          <path d="M9 18V5l10-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="16" cy="16" r="3" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m4.5 12.5 5 5 10-11" />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M20.2 11.7a8.3 8.3 0 0 1-12.4 7.2L3.5 20l1.2-4A8.3 8.3 0 1 1 20.2 11.7Z" />
          <path d="M8.3 8.1c.3-.6.6-.6.9-.6h.7c.2 0 .5.1.7.5l.8 1.8c.1.3.1.5-.1.8l-.5.7c-.1.2-.2.4-.1.7.5.9 1.2 1.6 2.2 2.1.3.1.5.1.7-.1l.7-.8c.2-.2.4-.2.7-.1l1.8.8c.3.2.4.4.4.7v.7c0 .3 0 .6-.6.9-1.5.7-3.3.3-5.1-.7a12 12 0 0 1-4.2-4.1c-.8-1.4-.9-2.8-.1-4Z" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...common}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "download":
      return (
        <svg {...common}>
          <path d="M12 3v12M7.5 10.5 12 15l4.5-4.5M4 19.5h16" />
        </svg>
      );
    case "lock":
      return (
        <svg {...common}>
          <rect x="4.5" y="10" width="15" height="11" rx="2.5" />
          <path d="M8 10V7a4 4 0 1 1 8 0v3M12 14v3" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          <path d="M16 5.5a3 3 0 0 1 0 5.8M17 14c2.4.3 4 2.5 4 5" />
        </svg>
      );
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 7 8 6 8-6" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.8" />
          <path d="M17 7h.01" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <path d="m12 3 2.2 6.1L21 10l-5 4.2L17.5 21 12 17.4 6.5 21 8 14.2 3 10l6.8-.9L12 3Z" />
        </svg>
      );
    default:
      return null;
  }
}
