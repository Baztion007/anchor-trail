import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { EDITORIAL_STANDARDS } from "@/data/editorial";
import { partnerList } from "@/data/partners";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Affiliate Disclosure",
    description:
      "Partners may pay Anchor & Trail a commission when you book through our links. See our partners and editorial standards.",
    alternates: { canonical: "/disclosure" },
  };
}

export default function DisclosurePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-16 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            breadcrumbJsonLd(
              [
                { label: "Home", href: "/" },
                { label: "Affiliate Disclosure", href: "/disclosure" },
              ],
              "/disclosure"
            ),
          ]),
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Affiliate Disclosure" },
        ]}
      />

      <div className="mx-auto mt-8 max-w-[68ch]">
        <h1 className="font-serif text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-tight text-navy">
          Affiliate Disclosure
        </h1>

        <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink/85">
          <p>
            Anchor &amp; Trail may earn a commission when you book a cruise, hotel,
            tour, transfer, or insurance policy through an affiliate link on this
            site. The commission is paid by the partner or affiliate network; it
            is not a separate booking fee charged by Anchor &amp; Trail.
          </p>
          <p>
            Prices, availability, eligibility, cancellation rules, and booking
            terms are set by the provider and can change. Review the current
            details on the provider&apos;s website before you book.
          </p>
          <p>
            We do not accept payment in exchange for a favourable ranking or
            verdict. Our recommendations are based on the research and criteria
            described in each guide.
          </p>
        </div>

        <h2 className="mt-10 font-serif text-xl font-bold text-navy">
          How it works
        </h2>
        <ul className="mt-4 space-y-3">
          {[
            "A partner or affiliate network may pay us when you complete a qualifying booking through one of our links.",
            "The provider controls its own prices, availability, product details, and booking terms. Check the final details before purchase.",
            "Commissions do not determine our rankings or recommendations. We explain the research basis and relevant trade-offs in each guide.",
          ].map((line) => (
            <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
              />
              {line}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 font-serif text-xl font-bold text-navy">
          Our current partners
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink/85">
          Every partner we work with today, and the type of commission or referral
          fee associated with each:
        </p>
        <ul className="mt-4 divide-y divide-sand rounded-lg border border-sand bg-sand/40">
          {partnerList.map((partner) => (
            <li key={partner.id} id={partner.id} className="scroll-mt-24 p-4">
              <p className="text-[15px] font-semibold text-navy">
                {partner.name}
                <span className="ml-2 text-[12px] font-medium font-sans text-mist">
                  {partner.network}
                </span>
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink/80">
                {partner.relationship}
              </p>
            </li>
          ))}
        </ul>

        <h2
          id="standards"
          className="mt-10 scroll-mt-24 font-serif text-xl font-bold text-navy"
        >
          Editorial standards
        </h2>
        <ul className="mt-4 space-y-3">
          {EDITORIAL_STANDARDS.map((standard) => (
            <li key={standard} className="flex gap-3 text-[15px] leading-relaxed text-ink/85">
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
              />
              {standard}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[13.5px] text-mist">
          Questions about this disclosure? Use the{" "}
          <a
            href="/contact"
            className="font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-gold-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            contact form
          </a>
          . Last updated <time dateTime="2026-12-26">Dec 26, 2026</time>.
        </p>
      </div>
    </div>
  );
}
