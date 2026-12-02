import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, pageMeta } from "@/components/seo";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "About", url: "/about" }];

export const metadata = pageMeta(
  "About DZGear",
  "Who is behind dzgear.com, how the DTGrip license is sold, what free support covers, and what the $50/hour remote setup and troubleshooting service includes.",
  "/about",
);

export default function AboutPage() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <p className="eyebrow">About</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">About DZGear</h1>

      <div className="mt-5 grid gap-3">
        <div className="card">
          <p className="card-body">
            DZGear (written DZ Gear, DZ Designs or DZ Custom depending on who is searching) sells DTGrip, the DTG RIP
            software shops use to put a print file through a converted Epson printer. It is sold as a one-time license — <strong>$150</strong> — for Windows and macOS, with
            with free email support, plus a hands-on remote service at <strong>$50 per hour</strong> when you want
            someone working on your machine to get the printer, ink channel and colour settings right.
          </p>
        </div>
        <div className="card">
          <p className="card-title">How support works</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
            <li>You contact us through the form, so we have your printer model and the exact error.</li>
            <li>Remote sessions are booked and confirmed with a time and a link.</li>
            <li>We work from your machine, not from a generic checklist.</li>
            <li>If the problem is hardware (clogged head, bad ink, failed main tank), we say so instead of blaming settings.</li>
          </ul>
        </div>
        <div className="card">
          <p className="card-title">What we do not claim</p>
          <p className="card-body">
            No reviews or customer quotes we cannot back up, and no features the software does not have.
            DTGRIP is a registered trademark of Acrorip; DZGear is a reseller and support service, not the
            manufacturer.
          </p>
        </div>
      </div>

      <p className="lead mt-6">
        <Link href="/contact" className="text-primary">Contact</Link> ·{" "}
        <Link href="/remote-setup" className="text-primary">Remote setup</Link> ·{" "}
        <Link href="/pricing" className="text-primary">Pricing</Link> ·{" "}
        <Link href="/blog" className="text-primary">Troubleshooting blog</Link>
      </p>
    </article>
  );
}
