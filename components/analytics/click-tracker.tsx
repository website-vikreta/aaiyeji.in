"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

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
      const label = (el.dataset.track || el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80);
      if (!label) return;
      const href = el.getAttribute("href") ?? "";
      track("cta_click", {
        cta_label: label,
        cta_href: href,
        cta_type: href.startsWith("https://wa.me") ? "whatsapp" : href.startsWith("mailto:") ? "email" : href.startsWith("tel:") ? "phone" : el.tagName === "A" ? "link" : "button",
        cta_section: el.closest("dialog") ? "enquiry-dialog" : (el.closest("section[id], header, footer")?.getAttribute("id") ?? el.closest("header, footer")?.tagName.toLowerCase() ?? ""),
        page_path: location.pathname,
      });
      // Clarity filters by event name, so also record the label itself.
      window.clarity?.("event", `click: ${label}`);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
