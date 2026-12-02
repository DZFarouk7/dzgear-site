import Link from "next/link";
import { Breadcrumb, JsonLd, BASE, pageMeta } from "@/components/seo";
import { Card, CardGrid, Chip } from "@/components/ui";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Remote setup", url: "/remote-setup" }];

export const metadata = pageMeta(
  "Remote setup and printer troubleshooting — $50/hour",
  "Remote session at $50/hour: DZGear installs DTGrip on your machine, maps the printer and white channel, loads the right ICC profile, and troubleshoots printing problems with you. Minimum one hour.",
  "/remote-setup",
);

const SERVICE = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "DTGrip remote setup and printer troubleshooting",
  serviceType: "Remote software setup and printer troubleshooting",
  provider: { "@type": "Organization", name: "DZGear", url: BASE },
  areaServed: "Worldwide",
  offers: {
    "@type": "Offer",
    price: "50",
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "PriceSpecification",
      price: "50",
      priceCurrency: "USD",
      unitText: "per hour, minimum 1 hour",
    },
    url: `${BASE}/remote-setup`,
  },
};

export default function RemoteSetup() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <JsonLd data={SERVICE} />

      <header className="page-head mt-3">
        <p className="eyebrow">Remote service</p>
        <h1 className="mt-2 font-bold">Remote setup and printer troubleshooting &mdash; $50/hour</h1>
        <p className="lead mt-2">
          We work on your machine with you: install DTGrip, map the printer and the white channel, load the
          profile for your ink batch, set pass count and print a full test. Same rate for troubleshooting an
          existing machine that prints badly. Minimum one hour, then billed in 15-minute blocks.
        </p>
      </header>

      <div className="mt-5 flex flex-wrap justify-center gap-1">
        <Chip>$50/hour</Chip>
        <Chip>Minimum 1 hour</Chip>
        <Chip>Windows &amp; macOS</Chip>
        <Chip>Remote desktop session</Chip>
      </div>

      <CardGrid>
        <Card title="What a setup session covers" body="Install, printer mapping, ink channel setup, ICC profile for your ink, white channel mapping, pass count, platen height, one full test print with you before the session closes." />
        <Card title="What troubleshooting covers" body="Banding, missing white, command errors, jobs stuck in the queue, driver conflicts, waste counter, wrong channel mapping, colour drift, settings saved per machine." />
        <Card title="What it does not cover" body="Hardware repair, clogged heads that need manual cleaning, ink, main tank replacement, or parts. If the fault is mechanical we say so at once and stop the session." />
        <Card title="How payment works" body="Book the session through the contact page, pay by PayPal before the session starts, and we confirm the time. You are billed only for the time actually worked on your machine." />
      </CardGrid>

      <div className="card mt-5">
        <p className="card-title">Before the session</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
          <li>Send the exact printer model, ink brand and fabric you print on.</li>
          <li>Tell us the error you get, and the operating system version.</li>
          <li>Remote access ready (TeamViewer, AnyDesk, or Chrome Remote Desktop) and the printer on the same machine.</li>
          <li>Printable fabric and ink available for the test print.</li>
        </ul>
        <p className="card-body mt-3">
          If we cannot make your printer work during the session, you do not pay for that hour &mdash; we tell you
          what is broken instead of guessing at settings.
        </p>
        <p className="mt-3"><Link href="/contact?subject=Remote%20setup%20session%20%28%2450%2Fhour%29" className="btn btn-primary">Book a session</Link>{" "}<Link href="/reviews" className="btn">Read the reviews</Link></p>
      </div>

      <p className="lead mt-6 text-center">
        License is separate: <Link href="/pricing" className="text-primary">$150 one-time</Link>. Included support
        for existing customers stays free &mdash; the $50/hour covers hands-on setup and troubleshooting, not
        email questions.
      </p>
    </article>
  );
}
