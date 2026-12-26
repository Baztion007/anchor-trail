const CONSENT_KEY = "at:analytics-consent";
type AnalyticsWindow = Window & { dataLayer?: Array<Record<string, unknown>> };
export function trackAnalyticsEvent(eventName: string, parameters: Record<string, string | number | boolean>) {
  if (typeof window === "undefined") return;
  try { if (window.localStorage.getItem(CONSENT_KEY) !== "granted") return; } catch { return; }
  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.dataLayer?.push({ event: eventName, ...parameters });
}
