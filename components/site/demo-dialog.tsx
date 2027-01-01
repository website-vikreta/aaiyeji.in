"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { Phone } from "@/components/site/ui";
import { demos, demoTier, designLabel } from "@/lib/demos";
import { packages } from "@/lib/pricing";
import { inviteSlug, onOpenDemo, openDemo, openEnquiry } from "@/lib/site";

const SCREEN = 390; // the invite always lays out at this phone width, then the whole phone is scaled to fit
const PHONE = SCREEN / 0.925; // Phone's rim and bezel take 7.5% of its width
const RIM = PHONE - SCREEN;
const MIN_TALL = 16 / 9;
const MAX_TALL = 19.3 / 9;

/** Largest phone that fits the window, leaving room for the button below it. */
function fit() {
  const w = innerWidth - 32;
  const h = innerHeight - 112;
  const scale = Math.min(1, w / PHONE, h / (SCREEN * MIN_TALL + RIM));
  const tall = Math.min(MAX_TALL, Math.max(MIN_TALL, (h / scale - RIM) / SCREEN));
  return { scale, tall };
}

/** Native modal showing a live invite inside the phone, so its own URL never opens; opened via openDemo(). */
export function DemoDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const chosen = useRef(false);
  const [href, setHref] = useState<string | null>(null);
  const [{ scale, tall }, setSize] = useState({ scale: 1, tall: MIN_TALL });

  useEffect(() => {
    const resize = () => setSize(fit());
    const off = onOpenDemo((next) => {
      resize();
      setHref(next);
      if (!ref.current!.open) ref.current!.showModal();
    });
    addEventListener("resize", resize);
    return () => {
      off();
      removeEventListener("resize", resize);
    };
  }, []);

  const close = () => ref.current?.close();
  const d = href ? demos.find((x) => x.slug === inviteSlug(href)) : undefined;
  const label = d ? (d.kind === "client" ? `${d.couple}'s invite` : `${d.name} demo`) : "Live demo";

  return (
    <dialog
      ref={ref}
      id="demo-dialog"
      style={{ background: "transparent" }} // .studio paints cream; only its colours are wanted here
      aria-label={label}
      data-lenis-prevent
      onClick={(e) => e.target === e.currentTarget && close()}
      onClose={() => {
        setHref(null); // drops the iframe, which also stops its music
        if (chosen.current && d) openEnquiry({ package: packages.find((p) => p.id === demoTier(d))?.name, design: designLabel(d) });
        chosen.current = false;
      }}
      className="enquiry-dialog demo-dialog studio m-auto max-h-none max-w-none flex-col items-center gap-4 overflow-visible bg-transparent p-0 backdrop:bg-plum/70 backdrop:backdrop-blur-sm open:flex"
    >
      {href && (
        <>
          <div className="relative" style={{ width: PHONE * scale, height: (SCREEN * tall + RIM) * scale }}>
            <div className="origin-top-left" style={{ width: PHONE, transform: `scale(${scale})` }}>
              <Phone bg={d?.bg} light={d?.light} tall={tall}>
                <div className="relative h-full">
                  <p role="status" className={`absolute inset-0 grid place-items-center text-base ${d?.light ? "text-white" : "text-ink"}`}>
                    Opening the invite...
                  </p>
                  <iframe
                    key={href}
                    src={href}
                    title={label}
                    allow="autoplay; fullscreen; clipboard-write; web-share"
                    className="absolute inset-0 size-full border-0"
                    // Key presses inside the invite never reach this page, so listen for Esc there too.
                    onLoad={(e) => e.currentTarget.contentWindow?.addEventListener("keydown", (k) => k.key === "Escape" && close())}
                  />
                </div>
              </Phone>
            </div>
            <button type="button" onClick={close} aria-label="Close demo" className="absolute -right-2 -top-2 z-10 grid size-11 place-items-center rounded-full bg-white text-ink shadow-lg transition-colors hover:bg-coral hover:text-white">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
          {d && (
            <button
              type="button"
              onClick={() => {
                chosen.current = true;
                close();
              }}
              className="inline-flex h-12 items-center gap-1.5 rounded-full bg-coral px-6 font-semibold text-white shadow-lg transition-colors hover:bg-ink"
            >
              Choose this <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </>
      )}
    </dialog>
  );
}

/** Use this instead of a link to an invite: opens it in the phone popup and keeps its URL out of the page. */
export function DemoButton({ href, className, children, ...rest }: { href: string } & Omit<React.ComponentProps<"button">, "onClick" | "type">) {
  return (
    <button type="button" aria-haspopup="dialog" data-track={`Open invite: ${inviteSlug(href)}`} onClick={() => openDemo(href)} className={className} {...rest}>
      {children}
    </button>
  );
}
