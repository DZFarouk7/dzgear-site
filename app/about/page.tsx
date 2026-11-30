import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About DZGear",
  description: "Who is behind dzgear.com, how DTGrip is sold and supported, and what you can expect from a remote setup session.",
};

export default function AboutPage() {
  return (
    <article>
      <p className="eyebrow">About</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">About DZGear</h1>

      <div className="mt-5 grid gap-3">
        <div className="card">
          <p className="card-body">
            DZGear sells DTGrip, the RIP software DTG shops use to put a print file through a converted
            printer. It is sold as a one-time license — <strong>$150</strong> — for Windows and macOS, with
            remote setup at <strong>$10 per day</strong> when you want someone on your machine getting the
            printer, ink channel and colour settings right rather than guessing from a tutorial.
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
