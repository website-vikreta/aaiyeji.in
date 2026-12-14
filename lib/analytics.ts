/**
 * Send one event to the analytics tags (GTM dataLayer for GA4, and Microsoft Clarity).
 * A no-op when the tags are not on the page (localhost, deploy previews, branch deploys).
 */
type Params = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    clarity?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer?.push({ event, ...params });
  window.clarity?.("event", event);
}
