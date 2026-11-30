import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Btn } from "@/components/ui";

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

const SETUP = [
  "Remote session on your machine (TeamViewer / AnyDesk / Zoom)",
  "DTGrip installed and configured for your exact printer",
  "ICC profile matched to your ink and fabric",
  "White channel mapping and pass count tuned",
  "Full test print with you before the session closes",
];

export default function Pricing() {
  return (
    <article>
      <p className="eyebrow">Pricing</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Simple, one-time</h1>
      <p className="lead mt-2">No subscription, no per-print fees. Check your printer model before paying — we answer yes or no on support first.</p>

      <div className="card-grid mt-6" style={{ ["--min" as string]: "340px" }}>
        <div className="card">
          <p className="eyebrow">DTGrip license</p>
          <p className="mt-2 text-3xl font-bold">$150</p>
          <p className="text-sm text-muted-foreground">one-time · Windows + macOS</p>
          <ul className="mt-4 space-y-2 text-sm">
            {INCLUDED.map((i) => (
              <li key={i} className="flex gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-primary" /> {i}
              </li>
            ))}
          </ul>
          <div className="mt-5"><Btn href="/contact?subject=License" primary>Buy / request trial</Btn></div>
        </div>

        <div className="card">
          <p className="eyebrow">Remote setup</p>
          <p className="mt-2 text-3xl font-bold">$10<span className="text-base text-muted-foreground">/day</span></p>
          <p className="text-sm text-muted-foreground">we install, map your printer, test print with you</p>
          <ul className="mt-4 space-y-2 text-sm">
            {SETUP.map((i) => (
              <li key={i} className="flex gap-2">
                <Check size={16} className="mt-0.5 shrink-0 text-primary" /> {i}
              </li>
            ))}
          </ul>
          <div className="mt-5"><Btn href="/remote-setup">How remote setup works</Btn></div>
        </div>
      </div>

      <p className="lead mt-6">
        Prices in USD. Payment by card or PayPal through the <Link href="/contact" className="text-primary">contact page</Link>.
        License transfers between your own machines are allowed — see <Link href="/terms" className="text-primary">Terms &amp; License</Link>.
      </p>
    </article>
  );
}
