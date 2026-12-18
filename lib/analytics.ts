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

const BEACON_EVENTS = new Set(["contact_form_submit", "whatsapp_click", "call_click", "email_click"]);

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined" || process.env.DEPLOY_CONTEXT !== "production") return;
  const clean = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined));
  // Flush key events via sendBeacon so clicks opening WhatsApp/email/tel links never drop in a 5s batch window.
  // One event per action: key events are set up in GA4, see .ai/standards/analytics.md.
  const payload = BEACON_EVENTS.has(event) ? { transport_type: "beacon", ...clean } : clean;
  if (window.gtag) {
    window.gtag("event", event, payload);
  } else {
    window.dataLayer?.push({ event, ...payload });
  }
  window.clarity?.("event", event);
}
