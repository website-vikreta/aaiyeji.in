/**
 * Send one event to the analytics tags (GTM dataLayer for GA4, and Microsoft Clarity).
 * A no-op when the tags are not on the page (localhost, deploy previews, branch deploys).
 */
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined" || process.env.DEPLOY_CONTEXT !== "production") return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined));
  // Flush leads via sendBeacon so clicks opening WhatsApp/email/tel links never drop in a 5s batch window.
  const payload = event === "generate_lead" ? { transport_type: "beacon", ...clean } : clean;
  if (window.gtag) {
    window.gtag("event", event, payload);
    // G-PJRY3ZSJ9L marks qualify_lead as a GA4 key event, so record leads there too.
    if (event === "generate_lead") window.gtag("event", "qualify_lead", payload);
  } else {
    window.dataLayer?.push({ event, ...payload });
  }
  window.clarity?.("event", event);
}
