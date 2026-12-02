import { Breadcrumb, JsonLd, pageMeta, BASE } from "@/components/seo";
import { Card, CardGrid } from "@/components/ui";
import { PayPalButton } from "@/components/paypal-button";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Pricing", url: "/pricing" }];

export const metadata = pageMeta(
  "DTGrip license price — $150 (PayPal)",
  "DTGrip RIP license: $150 one-time for Windows and macOS, paid by PayPal, with printer support included. No setup fee, no subscription, no per-day access.",
  "/pricing",
);

const OFFER = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "DTGrip license (DZGear)",
  description: "One-time DTGrip RIP software license for one machine, Windows and macOS, paid through PayPal. Support included.",
  brand: { "@type": "Organization", name: "DZGear" },
  offers: {
    "@type": "Offer",
    price: "150",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    paymentAccepted: "PayPal",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "5",
    },
    url: `${BASE}/pricing`,
    seller: { "@type": "Organization", name: "DZGear" },
  },
};

export default function Pricing() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <JsonLd data={OFFER} />

      <header className="page-head mt-3">
        <p className="eyebrow">Pricing</p>
        <h1 className="mt-2 font-bold">DTGrip license &mdash; $150</h1>
        <p className="lead mt-2">
          One-time payment for one machine, Windows and macOS, paid through PayPal. Support from DZGear is
          included with it: printer mapping, profile, white channel and a full test print with you.
        </p>
      </header>

      <div className="card mt-5">
        <PayPalButton />
      </div>

      <CardGrid>
        <Card title="Support is included" body="Email support with your printer model and the error is free with the license, at no charge. No subscription." />
        <Card title="Hands-on remote service — $50/hour" body="When you want someone working on your machine: setup, printer mapping, profile, and troubleshooting of a machine that prints badly. Minimum 1 hour. See the remote setup page." href="/remote-setup" />
        <Card title="What we do not sell" body="No subscription and no hardware. Ink, heads and main tanks are not covered by a software license. Hands-on remote work is the $50/hour service, not part of the license price." />
        <Card title="Real order reviews" body="5 orders reviewed, 5-star average, copied as written. See the reviews page." href="/reviews" />
        <Card title="Machine transfers" body="A license runs on one machine at a time. Moving it to a new computer is fine &mdash; tell us and we re-register it." />
      </CardGrid>
    </article>
  );
}
