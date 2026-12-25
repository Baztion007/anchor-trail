import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";
import { TripCalculator } from "./TripCalculator";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Trip Budget Calculator",
    description:
      "Estimate trip costs by travel style, destination, and length using dated planning-rate snapshots, with a practical booking checklist.",
    alternates: { canonical: "/calculator" },
  };
}

export default function CalculatorPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-16 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdScript([
            breadcrumbJsonLd(
              [
                { label: "Home", href: "/" },
                { label: "Trip Budget Calculator", href: "/calculator" },
              ],
              "/calculator"
            ),
          ]),
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Trip Budget Calculator" },
        ]}
      />

      <p className="eyebrow mt-6 text-gold-ink">— Plan It —</p>
      <h1 className="mt-2 max-w-3xl font-serif text-[clamp(1.9rem,3.5vw,2.75rem)] font-bold leading-tight text-navy">
        Trip Budget Calculator
      </h1>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mist">
        Choose a travel style, a destination, and how long you are going. The math runs on our
        planning-rate table — all-in daily costs per region plus estimated round-trip flights.
        These are research snapshots from 2025–26, not live prices. Flight ranges use a US
        departure assumption, so if you are flying from elsewhere, replace that part with a
        quote from your own departure airport. Use the checklist to verify the full current
        cost before booking; partners always show their live rate before payment.
      </p>

      <TripCalculator />
    </div>
  );
}
