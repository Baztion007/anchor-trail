"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Mail } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

/**
 * Newsletter email capture block — the site's owned-audience surface.
 * Posts to /api/newsletter (SQLite-backed, upsert-deduped). Honeypot field
 * ("website") filters naive bots; honest microcopy promises the actual
 * cadence instead of a vague "updates".
 */
export function NewsletterSignup({ source = "site" }: { source?: string }) {
  // Sources carry colons/slashes ("blog:my-slug") — invalid in CSS selector
  // contexts, so the DOM id/label pair uses a sanitized form.
  const idBase = `newsletter-email-${source.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot — bots fill it
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setMessage(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, website }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok?: boolean; alreadySubscribed?: boolean; error?: string }
        | null;
      if (res.ok && data?.ok) {
        setStatus("success");
        setMessage(
          data.alreadySubscribed
            ? "You are already on the list — good to see you again."
            : "You are in. One honest email a month, starting with the next dispatch."
        );
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data?.error ?? "Something went wrong — please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network hiccup — check your connection and try again.");
    }
  }

  return (
    <section
      aria-label="Newsletter signup"
      className="overflow-hidden rounded-lg border border-sand bg-sand/70"
    >
      <div className="flex flex-col gap-6 p-6 md:flex-row md:items-center md:justify-between md:gap-10 md:p-8">
        <div className="max-w-md">
          <p className="eyebrow text-gold-ink">The Monthly Dispatch</p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-navy">
            One honest email a month
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-ink/80">
            New route guides, practical booking notes, and the reasoning behind
            our recommendations — one concise dispatch each month, with no paid
            placements. Your address never leaves our list.
          </p>
        </div>

        {status === "success" ? (
          <p
            aria-live="polite"
            className="flex min-h-[44px] flex-1 items-center gap-2.5 text-[15px] font-semibold text-moss"
          >
            <CheckCircle2 aria-hidden="true" className="size-5 shrink-0" />
            {message}
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex-1 md:max-w-sm"
            noValidate
          >
            {/* Honeypot: visually removed from the page, present in the DOM. */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] size-px opacity-0"
            />
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1">
                <Mail
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mist"
                />
                <label htmlFor={idBase} className="sr-only">
                  Email address
                </label>
                <input
                  id={idBase}
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="h-[44px] w-full rounded-md border border-sand bg-paper pl-10 pr-3 text-[14px] text-ink placeholder:text-mist focus:border-navy focus:outline-2 focus:outline-offset-0 focus:outline-navy motion-safe:transition-colors motion-safe:duration-150 ease-out"
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex h-[44px] items-center justify-center gap-2 rounded-md bg-navy px-5 text-[13.5px] font-semibold text-canvas hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-safe:transition-colors motion-safe:duration-150 ease-out"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                    Signing up…
                  </>
                ) : (
                  "Get the Dispatch"
                )}
              </button>
            </div>
            <p
              aria-live="polite"
              className={`mt-2 min-h-[18px] text-[12.5px] leading-snug ${
                status === "error" ? "text-terracotta-ink" : "text-mist"
              }`}
            >
              {status === "error" ? message : "No spam. Unsubscribe anytime with one click."}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
