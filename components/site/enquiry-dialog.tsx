"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "@/components/site/sections/enquiry-form";

/** Native modal (focus trap, Esc, backdrop) holding the enquiry form; opened via openEnquiry(). */
export function EnquiryDialog() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current!;
    const open = () => {
      if (!d.open) d.showModal();
      document.documentElement.style.overflow = "hidden";
      // Land the cursor on the first field still empty.
      requestAnimationFrame(() => (d.querySelector<HTMLInputElement>("input:placeholder-shown:not([type=date])") ?? d.querySelector("input"))?.focus());
    };
    const closed = () => (document.documentElement.style.overflow = "");
    addEventListener("aaiyeji:open", open);
    d.addEventListener("close", closed);
    return () => {
      removeEventListener("aaiyeji:open", open);
      d.removeEventListener("close", closed);
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dlg-title"
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="enquiry-dialog m-auto max-h-[92dvh] w-[min(40rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-[2rem] bg-cream p-0 text-ink shadow-[0_60px_120px_-40px_rgb(59_26_40/0.6)] backdrop:bg-plum/40 backdrop:backdrop-blur-sm open:flex max-sm:mb-0 max-sm:w-full max-sm:max-h-[94dvh] max-sm:rounded-b-none"
    >
      {/* The header stays put; only the form scrolls, so nothing slides under a half-transparent bar. */}
      <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line/70 px-5 pb-4 pt-5 sm:px-8 sm:pt-7">
        <div>
          <h2 id="dlg-title" className="font-display text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
            Let&apos;s make your invite
          </h2>
          <p className="mt-1 text-sm text-ink-soft">A few details and we&apos;ll reply on WhatsApp with ideas and a quote.</p>
        </div>
        <button type="button" onClick={() => ref.current?.close()} aria-label="Close" className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white transition-colors hover:border-ink">
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>
      <div data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pb-8">
        <EnquiryForm idPrefix="dlg" flat />
      </div>
    </dialog>
  );
}
