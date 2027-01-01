"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { Phone } from "@/components/site/ui";
import { demos } from "@/lib/demos";
import { inviteSlug, onOpenDemo, openDemo } from "@/lib/site";

const SCREEN = 390; // the invite always lays out at this phone width, then the whole phone is scaled to fit
const PHONE = SCREEN / 0.925; // Phone's rim and bezel take 7.5% of its width
const TALL = (SCREEN * 19.3) / 9 + PHONE - SCREEN; // Phone's real iPhone proportions

/** Largest phone that fits the window with a small margin. */
const fit = () => Math.min(1, (innerWidth - 32) / PHONE, (innerHeight - 32) / TALL);

/** Native modal showing a live invite inside the phone, so its own URL never opens; opened via openDemo(). */
export function DemoDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [href, setHref] = useState<string | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const resize = () => setScale(fit());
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
      onClose={() => setHref(null)} // drops the iframe, which also stops its music
      className="enquiry-dialog demo-dialog studio m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 outline-none backdrop:bg-plum/70 backdrop:backdrop-blur-sm"
    >
      {href && (
        <div className="relative" style={{ width: PHONE * scale, height: TALL * scale }}>
          <div className="origin-top-left" style={{ width: PHONE, transform: `scale(${scale})` }}>
            <Phone bg={d?.bg} light={d?.light}>
              {/* Slimmer status bar than the mockups: it ends just below the Dynamic Island. */}
                <div className="relative -mt-[4cqw] h-[calc(100%+4cqw)]">
                <p role="status" className={`absolute inset-0 grid place-items-center text-base ${d?.light ? "text-white" : "text-ink"}`}>
                  Opening the invite...
                </p>
                <iframe
                  key={href}
                  src={href}
                  title={label}
                  allow="autoplay; fullscreen; clipboard-write; web-share"
                  className="absolute inset-0 size-full border-0"
                  onLoad={(e) => {
                    const win = e.currentTarget.contentWindow;
                    // Key presses inside the invite never reach this page, so listen for Esc there too.
                    win?.addEventListener("keydown", (k) => k.key === "Escape" && close());
                    // Some invites fetch their song only on the first tap, and add it just after load:
                    // fetch it as soon as it appears, so it starts with the opening.
                    const doc = e.currentTarget.contentDocument;
                    if (!doc) return;
                    const warm = () => {
                      const songs = doc.querySelectorAll("audio");
                      songs.forEach((a) => {
                        if (a.preload !== "none" || !a.paused) return;
                        a.preload = "auto";
                        a.load();
                      });
                      if (songs.length) watch.disconnect();
                    };
                    const watch = new MutationObserver(warm);
                    watch.observe(doc, { childList: true, subtree: true });
                    warm();
                  }}
                />
              </div>
            </Phone>
          </div>
          <button type="button" onClick={close} aria-label="Close demo" className="absolute -right-2 -top-2 z-10 grid size-11 place-items-center rounded-full bg-white text-ink shadow-lg transition-colors hover:bg-coral hover:text-white">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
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
