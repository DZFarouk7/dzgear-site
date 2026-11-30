import Link from "next/link";
import type { Metadata } from "next";
import { Cpu, Layers, Printer, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import { Btn, CardGrid, Card } from "@/components/ui";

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

const BROWSE = [
  { href: "/features", label: "Features", note: "what the software controls" },
  { href: "/guide", label: "Usage guide", note: "menus, tabs, shortcuts" },
  { href: "/software-simulator", label: "Try the UI", note: "clickable replica" },
  { href: "/supported-printers", label: "Supported printers", note: "driver list, check your model" },
  { href: "/remote-setup", label: "Remote setup", note: "$10 per day" },
  { href: "/faq", label: "FAQ", note: "license, trial, refunds" },
  { href: "/blog", label: "Blog", note: "known issues and fixes" },
  { href: "/contact", label: "Contact", note: "we answer within a business day" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">DZGear · DTG RIP software</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl lg:text-4xl">
          DTGrip — control every channel, every pass, every job
        </h1>
        <p className="lead mt-3">
          DTGrip converts your artwork into printable color layers and lets you decide density, pass count
          and white underbase. Built for shops that are tired of driver-level software guessing for them.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Btn href="/pricing" primary>See pricing <ArrowRight size={16} /></Btn>
          <Btn href="/software-simulator">Try the interactive UI</Btn>
        </div>
        <div className="facts">
          <p className="fact"><b>$150</b> one-time license</p>
          <p className="fact"><b>$10/day</b> remote setup</p>
          <p className="fact"><b>Windows + macOS</b></p>
          <p className="fact">no subscription, no per-print fees</p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">What DTGrip gives you</h2>
        <div className="card-grid mt-3" style={{ ["--min" as string]: "300px" }}>
          {FEATURES.map((f) => (
            <div key={f.title} className="card">
              <f.icon className="mb-2 text-primary" size={20} />
              <p className="card-title">{f.title}</p>
              <p className="card-body">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Browse</h2>
        <div className="card-grid mt-3">
          {BROWSE.map((b) => (
            <Card key={b.href} href={b.href} title={b.label} body={b.note} />
          ))}
        </div>
      </section>

      <section className="mt-8 card">
        <h2 className="text-lg font-bold">Why RIP software matters for DTG</h2>
        <p className="card-body">
          A normal printer driver flattens your image and sends it with guesswork: fixed ink limits, no
          per-channel control, no real white underbase management. A RIP rasterizes each color channel
          separately so you decide density, pass count and linearization — that is the difference between
          washed-out prints and shop-grade color. The <Link href="/blog" className="text-primary">blog</Link> covers
          the problems shops actually hit.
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
