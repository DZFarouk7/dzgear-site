import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing — DTGrip License & Remote Setup",
  description: "DTGrip license $150 for Windows and macOS. Remote setup with your printer $10 per day. Free trial available.",
};

const INCLUDED = [
  "DTGrip license for Windows and macOS",
  "Full per-channel color control and ink limits",
  "ICC profile loading and color management",
  "Job queue with batch rasterization",
  "Nozzle check and head cleaning workflows",
  "White ink underbase control",
  "Free updates for the license lifetime",
];

export default function Pricing() {
  return (
    <article className="py-6">
      <h1 className="text-3xl font-bold">Pricing</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Simple, one-time. No subscription, no dongle, no per-print fees.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-primary/50 bg-card p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">DTGrip license</p>
          <p className="mt-2 text-4xl font-bold">$150</p>
          <p className="mt-1 text-sm text-muted-foreground">one-time · Windows + macOS</p>
          <ul className="mt-4 space-y-2 text-sm">
            {INCLUDED.map((i) => (
              <li key={i} className="flex gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-primary" /> {i}
              </li>
            ))}
          </ul>
          <Link href="/contact?subject=License" className="mt-5 inline-block rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground">
            Buy / request trial
          </Link>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Remote setup</p>
          <p className="mt-2 text-4xl font-bold">$10<span className="text-lg text-muted-foreground">/day</span></p>
          <p className="mt-1 text-sm text-muted-foreground">we install, map your printer, test print with you</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              "Remote session on your machine (TeamViewer / AnyDesk / Zoom)",
              "DTGrip installed and configured for your exact printer",
              "ICC profile matched to your ink and fabric",
              "White channel mapping and pass count tuned",
              "Full test print with you before the session closes",
            ].map((i) => (
              <li key={i} className="flex gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-primary" /> {i}
              </li>
            ))}
          </ul>
          <Link href="/remote-setup" className="mt-5 inline-block rounded-lg border border-border px-5 py-2.5 font-semibold hover:bg-secondary">
            How remote setup works
          </Link>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Prices in USD. Payment by card or PayPal through the <Link href="/contact" className="text-primary">contact page</Link>.
        License transfers between your own machines are allowed — see <Link href="/terms" className="text-primary">Terms &amp; License</Link>.
      </p>
    </article>
  );
}
