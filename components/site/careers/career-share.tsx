"use client";

import { useState } from "react";
import { Check, Copy, Facebook, Linkedin } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/ui";
import { siteConfig } from "@/lib/site-config";
import type { CareerRole } from "@/lib/careers";

const iconBox =
  "grid size-10 place-items-center rounded-full border border-line bg-white text-ink transition-[translate,border-color,color,background-color] duration-300 hover:-translate-y-0.5 hover:border-coral hover:bg-coral hover:text-white sm:size-11";

/** Share row for a role. Uses the visible page URL for copy, canonical URL for the network links. */
export function CareerShare({ role, className = "" }: { role: CareerRole; className?: string }) {
  const [copied, setCopied] = useState(false);
  const path = `/careers/${role.slug}`;
  const url = `${siteConfig.url}${path}`;
  const text = `${role.title} at ${siteConfig.name}`;
  const q = encodeURIComponent(url);
  const t = encodeURIComponent(text);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href || url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked; leave the button as it is.
    }
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-3 ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">Share on:</span>
      <ul className="flex flex-wrap gap-2.5">
        <li>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${q}`}
            target="_blank"
            rel="noopener"
            aria-label="Share on LinkedIn"
            title="Share on LinkedIn"
            className={iconBox}
          >
            <Linkedin className="size-[17px]" aria-hidden="true" />
          </a>
        </li>
        <li>
          <a
            href={`https://twitter.com/intent/tweet?url=${q}&text=${t}`}
            target="_blank"
            rel="noopener"
            aria-label="Share on X"
            title="Share on X"
            className={iconBox}
          >
            <svg viewBox="0 0 24 24" className="size-[15px]" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </li>
        <li>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${q}`}
            target="_blank"
            rel="noopener"
            aria-label="Share on Facebook"
            title="Share on Facebook"
            className={iconBox}
          >
            <Facebook className="size-[17px]" aria-hidden="true" />
          </a>
        </li>
        <li>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${text} — ${url}`)}`}
            target="_blank"
            rel="noopener"
            aria-label="Share on WhatsApp"
            title="Share on WhatsApp"
            className={`${iconBox} text-[#25d366] hover:text-white`}
          >
            <WhatsAppIcon className="size-[18px]" />
          </a>
        </li>
        <li>
          <button type="button" onClick={copy} aria-label={copied ? "Link copied" : "Copy link"} title={copied ? "Link copied" : "Copy link"} className={iconBox}>
            {copied ? <Check className="size-[17px] text-leaf" aria-hidden="true" /> : <Copy className="size-[16px]" aria-hidden="true" />}
          </button>
        </li>
      </ul>
      <span aria-live="polite" className="text-xs text-ink-soft">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
