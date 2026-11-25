import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About DZGear",
  description:
    "Who is behind dzgear.com, how DTGrip is sold and supported, and what you can expect from a remote setup session.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold">About DZGear</h1>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted-foreground">
        <p>
          DZGear sells DTGrip, the RIP software DTG shops use to put a print file through a converted
          printer. It is sold as a one-time license — <strong className="text-foreground">$150</strong> —
          for Windows and macOS, with remote setup at <strong className="text-foreground">$10 per day</strong>
          when you want someone on your machine getting the printer, ink channel and colour settings right
          rather than guessing from a tutorial.
        </p>

        <p>
          The site exists for one reason: to make buying and running DTGrip less guesswork. The
          troubleshooting posts on the blog come from problems real shops hit — white ink clogging,
          command errors, jobs that never reach the printer, waste ink counters, ICC mismatches, driver
          conflicts with the dongle. If a setting in the software controls the problem, we write about it.
        </p>

        <h2 className="pt-4 text-xl font-semibold text-foreground">How support actually works</h2>
        <ul className="list-disc pl-5">
          <li>You contact us through the form, so we have your printer model and the exact error.</li>
          <li>Remote sessions are booked and confirmed with a time and a link.</li>
          <li>We work from your machine, not from a generic checklist.</li>
          <li>If a problem is hardware (clogged head, bad ink, failed main tank), we say so instead of blaming settings.</li>
        </ul>

        <h2 className="pt-4 text-xl font-semibold text-foreground">What we do not claim</h2>
        <p>
          We do not publish reviews or customer quotes we cannot back up, and we do not claim features the
          software does not have. DTGRIP is a registered trademark of Acrorip; DZGear is a reseller and
          support service, not the manufacturer.
        </p>

        <p className="pt-4">
          <Link className="text-accent" href="/contact">Contact</Link> ·{" "}
          <Link className="text-accent" href="/remote-setup">Remote setup</Link> ·{" "}
          <Link className="text-accent" href="/pricing">Pricing</Link> ·{" "}
          <Link className="text-accent" href="/blog">Troubleshooting blog</Link>
        </p>
      </div>
    </main>
  );
}
