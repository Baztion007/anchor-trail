import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Anchor & Trail",
  description: "Contact Anchor & Trail with a question, correction, privacy request, or feedback about our cruise and backpacking guides.",
  alternates: { canonical: "/contact" },
  robots: { index: false, follow: true },
};

type ContactPageProps = {
  searchParams: Promise<{ submitted?: string }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { submitted } = await searchParams;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-16 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            breadcrumbJsonLd(
              [{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }],
              "/contact"
            ),
          ]),
        }}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <p className="eyebrow mt-6 text-gold-ink">Get in touch</p>
      <h1 className="mt-2 font-serif text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-tight text-navy">
        Contact Anchor &amp; Trail
      </h1>
      <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-ink/85">
        Send a question about a guide, suggest a correction, or make a privacy
        request. We use the details you submit only to respond.
      </p>

      {submitted === "true" ? (
        <p role="status" className="mt-8 max-w-2xl rounded-lg border border-sand bg-paper p-5 text-[15px] text-ink">
          Thanks for getting in touch. Your message has been submitted.
        </p>
      ) : (
        <form
          name="contact"
          method="POST"
          action="/contact?submitted=true"
          data-netlify="true"
          netlify-honeypot="bot-field"
          className="mt-8 max-w-2xl space-y-5 rounded-lg border border-sand bg-paper p-6 shadow-sm"
        >
          <input type="hidden" name="form-name" value="contact" />
          <p className="hidden" aria-hidden="true">
            <label>
              Leave this field empty
              <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          <div>
            <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold text-navy">Name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={100}
              className="min-h-12 w-full rounded-md border border-sand bg-white px-3 text-[15px] text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/30" />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold text-navy">Reply address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254}
              className="min-h-12 w-full rounded-md border border-sand bg-white px-3 text-[15px] text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/30" />
          </div>
          <div>
            <label htmlFor="contact-subject" className="mb-2 block text-sm font-semibold text-navy">Subject</label>
            <select id="contact-subject" name="subject" required defaultValue="General question"
              className="min-h-12 w-full rounded-md border border-sand bg-white px-3 text-[15px] text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/30">
              <option>General question</option>
              <option>Correction to a guide</option>
              <option>Privacy request</option>
              <option>Partnership enquiry</option>
              <option>Other feedback</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-navy">Message</label>
            <textarea id="contact-message" name="message" required minLength={10} maxLength={5000} rows={7}
              className="w-full rounded-md border border-sand bg-white px-3 py-3 text-[15px] text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/30" />
          </div>
          <p className="text-xs leading-relaxed text-mist">
            Please do not include passwords, payment details, or sensitive personal information.
            See our <Link href="/privacy#contact-form" className="font-semibold text-navy underline underline-offset-4">privacy policy</Link>
            {" "}for how contact submissions are handled.
          </p>
          <button type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-navy px-6 text-sm font-semibold text-white transition-colors hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
            Send message
          </button>
        </form>
      )}
    </div>
  );
}
