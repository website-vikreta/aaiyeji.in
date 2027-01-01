import { ArrowRight, Wifi } from "lucide-react";
import type { Invite } from "@/lib/invites";
import { Motif } from "./motif";

/** iOS status bar: time, signal, wifi, battery. Sized in em, so it scales with the phone's font size. */
export function StatusBar({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-between px-[9%] pt-[0.9em] font-semibold ${light ? "text-white" : "text-ink"} ${className}`}>
      <span>9:41</span>
      <span className="flex items-center gap-[0.36em]">
        <span className="flex items-end gap-[0.14em]">
          {[3, 5, 7, 9].map((h) => (
            <span key={h} className="w-[0.23em] rounded-[0.1em] bg-current" style={{ height: `${h / 11}em` }} />
          ))}
        </span>
        <Wifi className="size-[1.1em]" strokeWidth={2.6} />
        <span className="ml-[0.18em] h-[0.91em] w-[1.82em] rounded-[0.27em] border border-current/40 p-[0.14em]">
          <span className="block h-full w-3/4 rounded-[0.1em] bg-current" />
        </span>
      </span>
    </div>
  );
}

/**
 * The one iPhone used across the site: titanium rim, side buttons, black bezel, Dynamic Island,
 * status bar and home indicator. Everything is sized from its own width (container units), so the
 * same phone works from a 70px thumbnail to a full-width card; only the screen content changes.
 * Children fill the screen below the status bar; pass `bare` to draw the whole screen yourself.
 */
export function Phone({ children, bg = "#fff", light = false, bare = false, tall = 19.3 / 9, className = "" }: { children: React.ReactNode; bg?: string; light?: boolean; bare?: boolean; /** Screen height / width. */ tall?: number; className?: string }) {
  return (
    <div className={`@container ${className}`}>
      <div className="relative rounded-[20cqw] bg-[linear-gradient(145deg,#8a8a8e,#3a3a3c_30%,#636366_55%,#2c2c2e_80%,#8a8a8e)] p-[1.25cqw] text-[4.6cqw] leading-none shadow-[0_40px_80px_-30px_rgb(27_20_36/0.6)]">
        <span aria-hidden="true" className="absolute -left-[1.25cqw] top-[18%] h-[4%] w-[1.25cqw] rounded-l-sm bg-[#4a4a4c]" />
        <span aria-hidden="true" className="absolute -left-[1.25cqw] top-[25%] h-[7%] w-[1.25cqw] rounded-l-sm bg-[#4a4a4c]" />
        <span aria-hidden="true" className="absolute -left-[1.25cqw] top-[34%] h-[7%] w-[1.25cqw] rounded-l-sm bg-[#4a4a4c]" />
        <span aria-hidden="true" className="absolute -right-[1.25cqw] top-[28%] h-[10%] w-[1.25cqw] rounded-r-sm bg-[#4a4a4c]" />
        <div className="rounded-[18.7cqw] bg-black p-[2.5cqw]">
          <div className="relative overflow-hidden rounded-[16cqw]" style={{ background: bg, aspectRatio: 1 / tall }}>
            <span aria-hidden="true" className="absolute left-1/2 top-[3.75cqw] z-30 h-[7.7cqw] w-[29%] -translate-x-1/2 rounded-full bg-black" />
            {bare ? (
              children
            ) : (
              <>
                <StatusBar light={light} className="absolute inset-x-0 top-0 z-20" />
                <div className="h-full pt-[16.7cqw]">{children}</div>
              </>
            )}
            <span aria-hidden="true" className={`pointer-events-none absolute bottom-[2.5cqw] left-1/2 z-30 h-[1.7cqw] w-[34%] -translate-x-1/2 rounded-full ${light ? "bg-white/70" : "bg-black/80"}`} />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Small tilted design swatch that sits inline in a headline. */
export function InlinePill({ invite, tilt = -6, className = "" }: { invite: Invite; tilt?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid h-[0.78em] w-[1.25em] place-items-center rounded-[0.18em] align-[-0.06em] shadow-[0_10px_24px_-10px_rgb(27_20_36/0.5)] ${className}`}
      style={{ background: invite.bg, color: invite.accent, rotate: `${tilt}deg` }}
    >
      <Motif name={invite.motif} className="h-[0.55em] w-[0.55em]" />
    </span>
  );
}

export function ButtonLink({ href, children, variant = "dark", className = "", onClick }: { href: string; children: React.ReactNode; variant?: "dark" | "light" | "coral" | "outline"; className?: string; onClick?: () => void }) {
  const styles = {
    dark: "bg-ink text-white hover:bg-coral",
    light: "bg-white text-ink hover:bg-marigold",
    coral: "bg-coral text-white hover:bg-ink",
    outline: "border border-ink/15 bg-white/60 text-ink hover:border-ink",
  }[variant];
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external && { target: "_blank", rel: "noopener" })}
      className={`group inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors duration-300 active:scale-[0.97] ${styles} ${className}`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}

/**
 * The aaiyeji.in logo: heart-infinity mark + AAIYEJI wordmark.
 * The mark is aaiyeji-mark-108.webp (lossless, 3x the 36 px it shows at, 5 KB; the 256 px PNG is only the source).
 * `nav`: the first thing on screen, so it is fetched with high priority.
 */
export function Logo({ className = "", nav = false }: { className?: string; nav?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static brand mark */}
      <img
        src="/brand-assets/aaiyeji-mark-108.webp"
        alt=""
        width={36}
        height={36}
        fetchPriority={nav ? "high" : undefined}
        className="size-8 rounded-lg sm:size-9"
      />
      <span className="font-[family-name:var(--font-brand)] text-[1.25rem] font-bold leading-none tracking-[0.16em] text-wine">AAIYEJI</span>
    </span>
  );
}

export function WhatsAppIcon({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 720 720" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M360 0C161.18 0 0 161.18 0 360c0 65.41 17.45 126.75 47.94 179.61L0 720l187.02-44.21C238.36 703.97 297.3 720 360 720c198.82 0 360-161.18 360-360S558.82 0 360 0m0 655.52c-60.17 0-116.13-17.98-162.82-48.87L86.69 634.79l30.99-105.61c-33.53-47.93-53.2-106.26-53.2-169.19C64.48 196.78 196.79 64.47 360 64.47s295.52 132.31 295.52 295.52S523.21 655.51 360 655.51Z" />
      <path d="m444.35 407.52 87.1 41.06c4 1.88 6.56 5.94 6.2 10.34-.94 11.46-5.54 34.43-26.13 55.02-58.12 58.12-162.49-7.64-166.74-10.18-25.67-13.79-50.06-32.24-73.19-55.36-23.12-23.12-41.58-47.52-55.37-73.19-2.55-4.24-68.31-108.61-10.18-166.74 20.59-20.59 43.56-25.19 55.02-26.13 4.41-.36 8.46 2.2 10.34 6.2l41.07 87.1c1.94 4.12 1.09 9.02-2.13 12.24l-30.61 30.61c-6.62 6.62-8.56 16.93-4 25.11 11.17 20.03 26.19 39.32 43.59 57.07 17.75 17.4 37.04 32.43 57.07 43.59 8.18 4.56 18.48 2.62 25.11-4l30.61-30.61c3.22-3.22 8.12-4.08 12.24-2.13" />
    </svg>
  );
}

export function InstagramIcon({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YoutubeIcon({ className = "size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="4.5" />
      <polygon points="10 9.2 15.6 12 10 14.8" fill="currentColor" stroke="none" />
    </svg>
  );
}
