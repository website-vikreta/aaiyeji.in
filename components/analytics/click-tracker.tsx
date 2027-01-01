"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";
import { inviteSlug } from "@/lib/site";

/**
 * One listener for every button and link on the site: each click becomes a `cta_click` event with its
 * label (data-track, else aria-label, else visible text), destination, page section and path.
 * New buttons are tracked automatically; add data-track="..." only to give one a clearer name.
 */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("a, button, [role='button']");
      if (!el || el.closest("[data-no-track]")) return; // e.g. calendar days: not a conversion
      const href = el.getAttribute("href") ?? "";
      const invite = inviteSlug(href);
      const rawLabel = (el.dataset.track || el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
      const label = invite ? `Open invite: ${invite}` : rawLabel;
      if (!label) return;
      const ctaType = /^https:\/\/wa\.me\/\d+/.test(href) ? "whatsapp" : href.startsWith("mailto:") ? "email" : href.startsWith("tel:") ? "phone" : el.tagName === "A" ? "link" : "button";
      const ctaSection = el.closest("#demo-dialog") ? "demo-dialog" : el.closest("dialog") ? "enquiry-dialog" : (el.closest("section[id], header, footer")?.getAttribute("id") ?? el.closest("header, footer")?.tagName.toLowerCase() ?? "");
      const shared = {
        cta_label: label,
        cta_href: href,
        cta_type: ctaType,
        cta_section: ctaSection,
        page_path: location.pathname,
      };
      track("cta_click", shared);
      // Direct contact links get their own event (same names as websitevikreta.com), unless marked data-no-lead (e.g. careers).
      const contactEvent = ({ whatsapp: "whatsapp_click", phone: "call_click", email: "email_click" } as Record<string, string>)[ctaType];
      if (contactEvent && !el.closest("[data-no-lead]")) track(contactEvent, { method: ctaType, ...shared });
      // Clarity filters by event name, so also record the label itself.
      window.clarity?.("event", `click: ${label}`);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
