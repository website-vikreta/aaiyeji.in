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
      data-lenis-prevent
      aria-labelledby="dlg-title"
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="enquiry-dialog m-auto max-h-[92dvh] w-[min(40rem,calc(100%-1.5rem))] overflow-y-auto overscroll-contain rounded-[2rem] bg-cream p-0 text-ink shadow-[0_60px_120px_-40px_rgb(59_26_40/0.6)] backdrop:bg-plum/40 backdrop:backdrop-blur-sm max-sm:mb-0 max-sm:w-full max-sm:rounded-b-none"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-cream/90 px-6 pb-3 pt-6 backdrop-blur sm:px-8">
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
      <div className="px-3 pb-3 sm:px-4 sm:pb-4">
        <EnquiryForm idPrefix="dlg" className="border-0 bg-white shadow-none" />
      </div>
    </dialog>
  );
}
