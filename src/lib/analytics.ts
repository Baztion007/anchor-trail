const CONSENT_KEY = "at:analytics-consent";
type AnalyticsWindow = Window & { dataLayer?: Array<Record<string, unknown>> };

export function trackAnalyticsEvent(
  eventName: string,
  parameters: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  try {
    if (window.localStorage.getItem(CONSENT_KEY) !== "granted") return;
  } catch {
    return;
  }

  const analyticsWindow = window as AnalyticsWindow;
  // Consent may be granted before the GTM-loading effect has run. Create the
  // queue here so this event is retained and GTM can process it when it loads.
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
  analyticsWindow.dataLayer.push({ event: eventName, ...parameters });
}
