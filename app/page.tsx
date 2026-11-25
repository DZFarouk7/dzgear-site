import Link from "next/link";
import type { Metadata } from "next";
import { Cpu, Layers, Printer, ShieldCheck, Zap, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "DTGrip DTG RIP Software — DZGear",
  description:
    "DTGrip: professional DTG RIP software for Windows and macOS. Color layers, white ink underbase control, ICC profiles, job queue, printer management. $150 license with optional remote setup.",
};

const FEATURES = [
  { icon: Layers, title: "Full color-layer control", body: "Per-channel density, ink limits and linearization for CMYK and white — the settings cheap drivers never expose." },
  { icon: Zap, title: "Fast RIP engine", body: "Jobs rasterize in seconds, even large artwork at 300 DPI. Batch queue keeps production moving." },
  { icon: Printer, title: "Printer management", body: "Queue control, nozzle check workflows, head cleaning cycles and pass-count tuning from inside the app." },
  { icon: ShieldCheck, title: "ICC profile support", body: "Load the right profile for your ink and fabric so screen color matches the print, batch after batch." },
  { icon: Cpu, title: "Windows & macOS", body: "One license, both platforms. Native builds — no Wine hacks, no Windows-only lock-in for Mac design studios." },
];

export default function Home() {
  return (
    <>
      <section className="py-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">DZGear · DTG RIP Software</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">
          DTGrip — the RIP that gives you <span className="text-primary">full control</span> of your DTG printer
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          DTGrip converts your artwork into printable color layers and lets you control every pass,
          every channel, and every job. Built for print shops that are tired of driver-level software
          guessing for them. Works on Windows and macOS, one license $150, remote setup available.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/pricing" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground">
            See pricing <ArrowRight size={16} />
          </Link>
          <Link href="/software-simulator" className="inline-flex items-center rounded-lg border border-border px-5 py-2.5 font-semibold hover:bg-secondary">
            Try the interactive UI
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="rounded-lg border border-border bg-card p-5">
            <f.icon className="mb-3 text-primary" size={22} />
            <p className="font-semibold">{f.title}</p>
            <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
          </div>
        ))}
        <div className="rounded-lg border border-primary/40 bg-card p-5">
          <p className="font-semibold">Remote setup — $10/day</p>
          <p className="mt-2 text-sm text-muted-foreground">
            We connect to your machine, install DTGrip, map your printer, load your ICC profile and
            run a test print with you. No technician visit needed.
          </p>
          <Link href="/remote-setup" className="mt-3 inline-block text-sm font-semibold text-primary">
            How remote setup works →
          </Link>
        </div>
      </section>

      <section className="mt-10 rounded-lg border border-border bg-card/50 p-6">
        <h2 className="text-xl font-bold">Why RIP software matters for DTG</h2>
        <p className="mt-3 text-sm text-muted-foreground max-w-3xl">
          A normal printer driver flattens your image and sends it with guesswork: fixed ink limits,
          no per-channel control, no proper white underbase management. A real RIP rasterizes each
          color channel separately so you decide density, pass count, and linearization — that is the
          difference between washed-out prints and shop-grade color. Read our{" "}
          <Link href="/blog" className="text-primary">troubleshooting blog</Link> for the most common
          DTG problems we see from real shops, or check the{" "}
          <Link href="/faq" className="text-primary">FAQ</Link>.
        </p>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "DTGrip",
            applicationCategory: "DesignSoftware",
            operatingSystem: "Windows, macOS",
            offers: { "@type": "Offer", price: "150", priceCurrency: "USD", url: "https://dzgear.com/pricing" },
            publisher: { "@type": "Organization", name: "DZGear", url: "https://dzgear.com" },
          }),
        }}
      />
    </>
  );
}
