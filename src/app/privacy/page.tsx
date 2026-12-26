import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { partnerList } from "@/data/partners";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What Anchor & Trail stores on your device, what partner sites see after a click, and how to manage your privacy.",
  alternates: { canonical: "/privacy" },
};

const LAST_UPDATED = "2026-12-26";
const LAST_UPDATED_LABEL = "Dec 26, 2026";

const SECTIONS: { id: string; heading: string; paragraphs: string[] }[] = [
  {
    id: "what-we-collect",
    heading: "What we collect",
    paragraphs: [
      "Anchor & Trail uses Google Analytics 4 through Google Tag Manager only if you choose to accept analytics. Before you consent, the analytics container is not loaded and analytics events are not sent. If you accept, Google Analytics may collect pages viewed, device and browser details, approximate location, and interactions with affiliate links and the trip calculator. We do not use analytics to collect names, email addresses, payment details, or other directly identifying information. The site host also receives standard request data needed to serve pages, such as the requested URL and request time.",
      "The trip budget calculator runs entirely in your browser. The destinations, dates, and traveler counts you enter are never sent to our servers or to any partner.",
    ],
  },
  {
    id: "analytics",
    heading: "Analytics and consent",
    paragraphs: [
      "If you accept analytics, we store your choice in your browser so the site can remember it on later visits. Google Analytics is loaded only after you accept. To change your choice, clear this site’s local storage and revisit the site; the consent prompt will appear again.",
      "When enabled, analytics records page views, affiliate-link clicks (partner, destination and placement), and trip-calculator submissions (travel style, destination identifier, trip duration and traveller count). Your calculator inputs are not sent to our servers or to affiliate partners.",
      "Google Analytics is provided by Google. Information processed by Google is subject to Google’s privacy terms and controls and may be processed outside your country.",
    ],
  },
  {
    id: "stored-on-your-device",
    heading: "What stays on your device",
    paragraphs: [
      "Three small preferences are saved in your browser's localStorage: your analytics choice, whether you dismissed the affiliate disclosure bar, and your reading style (the light or sepia theme). They are plain strings, readable only by this site, never transmitted anywhere, and clearing them costs you nothing.",
    ],
  },
  {
    id: "affiliate-links",
    heading: "Affiliate links and partner sites",
    paragraphs: [
      "This is a reader-supported magazine: when you book through a partner link, the partner pays us a small commission at no extra cost to you. Clicking a partner link takes you off our site, and from that moment the partner's own privacy policy applies — partner sites set their own cookies, and they may attribute the booking to the referral link you clicked.",
      "The partners we work with:",
    ],
  },
  {
    id: "what-we-receive",
    heading: "What we receive back",
    paragraphs: [
      "Affiliate networks send us aggregate reporting — how many clicks a link earned and what commission accrued — identified by anonymous tracking parameters. We never receive your name, your email, your booking details, or any profile of what you did on the partner's site.",
    ],
  },
  {
    id: "your-choices",
    heading: "Your choices",
    paragraphs: [
      "You can reject analytics and continue using the entire site; Google Analytics will not be loaded. If you accept and later change your mind, clear this site’s local storage in your browser to reset your choice, then select Reject analytics when the prompt appears. Clearing your browser data also removes the reading-style and disclosure-bar preferences described above.",
    ],
  },
  {
    id: "contact-form",
    heading: "Contact form",
    paragraphs: [
      "If you choose to contact us, the form asks for your name, reply address, subject, and message. We use those details only to read and respond to your enquiry. Do not include payment details, passwords, health information, or other sensitive personal information.",
      "The form is hosted through Netlify Forms. Netlify processes the submission on our behalf, so the information is also subject to Netlify privacy and security practices. We do not use contact submissions for newsletters or marketing.",
    ],
  },
  {
    id: "children",
    heading: "Children",
    paragraphs: [
      "This site is written for adult travelers and is not directed at children under 13. We collect no personal information from anyone, so there is nothing to delete on a child's behalf.",
    ],
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    paragraphs: [
      "If our practices change, this page will be updated and the date below will move. Material changes get a plain-language note at the top of the page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-16 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            breadcrumbJsonLd(
              [
                { label: "Home", href: "/" },
                { label: "Privacy Policy", href: "/privacy" },
              ],
              "/privacy"
            ),
          ]),
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      <p className="eyebrow mt-6 text-gold-ink">
        — Your Privacy Choices —
      </p>
      <h1 className="mt-2 font-serif text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-tight text-navy">
        Privacy Policy
      </h1>

      <div className="mt-5 max-w-[68ch] space-y-4 text-[15px] leading-relaxed text-ink/85">
        <p>
          Anchor &amp; Trail is an independent, reader-funded travel magazine.
          Analytics is optional: Google Analytics loads only if you accept.
          This page explains what happens when you browse here and when you
          leave through a partner link.
        </p>
        <p className="text-[13.5px] text-mist">
          Last updated{" "}
          <time dateTime={LAST_UPDATED}>{LAST_UPDATED_LABEL}</time>.
        </p>
      </div>

      <nav
        aria-label="Privacy policy sections"
        className="mt-8 rounded-lg border border-sand bg-sand/50 p-5"
      >
        <h2 className="font-serif text-lg font-bold text-navy">On this page</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="inline-flex min-h-[44px] items-center text-[14px] font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy motion-safe:transition-colors motion-safe:duration-200 ease-out"
              >
                {section.heading}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {SECTIONS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`${section.id}-heading`}
          className="mt-8 scroll-mt-24 border-t border-sand pt-8"
        >
          <h2
            id={`${section.id}-heading`}
            className="font-serif text-xl font-bold text-navy"
          >
            {section.heading}
          </h2>
          <div className="mt-3 max-w-[68ch] space-y-3 text-[15px] leading-relaxed text-ink/85">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            {section.id === "affiliate-links" ? (
              <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
                {partnerList.map((partner) => (
                  <li
                    key={partner.id}
                    className="flex items-start gap-2 text-[14px] text-ink/85"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
                    />
                    {partner.name}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ))}

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mt-8 scroll-mt-24 border-t border-sand pt-8"
      >
        <h2
          id="contact-heading"
          className="font-serif text-xl font-bold text-navy"
        >
          Questions
        </h2>
        <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-ink/85">
          For privacy questions, correction requests, or other enquiries, use the <a href="/contact" className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4">contact form</a>. We use submitted details only to respond.
        </p>
      </section>
    </div>
  );
}
