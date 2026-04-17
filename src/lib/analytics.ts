/**
 * Analytics hooks — wire to GA4, Plausible, Segment, etc.
 * Push structured events to `window.dataLayer` when present.
 */
declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(
  name: string,
  params?: Record<string, unknown>,
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event: name, ...params });
}

export function trackPageView(path: string): void {
  trackEvent("page_view", { page_path: path });
}
