"use client";
import { useEffect, useState } from "react";
const CONSENT_KEY = "at:analytics-consent";
const GTM_ID = "GTM-5R8B2MHF";
function loadGoogleTagManager() {
  if (document.querySelector('script[data-anchor-trail-gtm="true"]')) return;
  const w = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.dataset.anchorTrailGtm = "true";
  script.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
  document.head.appendChild(script);
}
export function AnalyticsConsent() {
  const [choice, setChoice] = useState<"granted" | "denied" | null>(null);
  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "granted" || saved === "denied") setChoice(saved);
  }, []);
  useEffect(() => { if (choice === "granted") loadGoogleTagManager(); }, [choice]);
  function choose(next: "granted" | "denied") {
    window.localStorage.setItem(CONSENT_KEY, next);
    setChoice(next);
  }
  if (choice !== null) return null;
  return (
    <aside aria-label="Analytics cookie preferences" className="fixed inset-x-3 bottom-3 z-[110] mx-auto max-w-3xl rounded-lg border border-sand bg-paper p-4 shadow-xl sm:inset-x-6 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="font-semibold text-navy">Your privacy choices</p>
          <p className="mt-1 text-[13px] leading-relaxed text-ink/80">
            Allow optional analytics to help us understand page views, partner-link clicks and trip-calculator use. Analytics is off unless you accept.{" "}
            <a href="/privacy#analytics" className="font-semibold underline decoration-gold underline-offset-2">Read our privacy policy</a>.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button type="button" onClick={() => choose("denied")} className="min-h-[40px] rounded-md border border-sand px-3 py-2 text-[13px] font-semibold text-navy hover:border-navy">Reject analytics</button>
          <button type="button" onClick={() => choose("granted")} className="min-h-[40px] rounded-md bg-navy px-3 py-2 text-[13px] font-semibold text-canvas hover:bg-navy-deep">Accept analytics</button>
        </div>
      </div>
    </aside>
  );
}
