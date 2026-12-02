import Link from "next/link";
import { Breadcrumb, JsonLd, BASE, pageMeta } from "@/components/seo";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "DTG RIP software", url: "/dtg-rip-software" }];

export const metadata = pageMeta(
  "DTG RIP software for Epson printers — DTGrip 10.5 | DZGear",
  "DTGrip (DTG RIP 10.5) is RIP software for Epson-based DTG and DTF printers: per-channel ink limits, colour curves, ICC profiles, white layer modes, network print port 9100. $150 license from DZGear, free email support, remote setup $50/hour.",
  "/dtg-rip-software",
);

const APP = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DTGrip — DTG RIP software (10.5)",
  applicationCategory: "DesignTool",
  operatingSystem: "Windows 7, 8, 10; macOS builds on request",
  image: `${BASE}/opengraph/dtg-rip-10-5-upgrade-checklist.png`,
  version: "10.5.2",
  offers: {
    "@type": "Offer",
    price: "150",
    priceCurrency: "USD",
    paymentAccepted: "PayPal",
    url: `${BASE}/pricing`,
    seller: { "@type": "Organization", name: "DZGear", url: BASE },
  },
};

const FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "What does DTG RIP software actually do?", acceptedAnswer: { "@type": "Answer",
      "text": "It rasterises the artwork at the resolution the printer needs, applies colour curves and ICC profiles, sets ink limits per channel, and builds the white underbase as a separate layer before the job reaches the printer queue. Without that layer control, white DTG prints come out thin or grey." } },
    { "@type": "Question", name: "Is DTGrip DTF RIP software for Epson printers?", acceptedAnswer: { "@type": "Answer",
      "text": "Yes. DTGrip runs on Epson-based DTG and DTF machines, over USB or the network print port (raw 9100), on models such as EcoTank L800/L805/L1800, ET-8500, ET-8550, XP-15000, R1800-R3000, Stylus Pro and SureColor P400-P6000. Support depends on the exact model and driver, not the brand." } },
    { "@type": "Question", name: "Should I use DTG Rip 10.5?", acceptedAnswer: { "@type": "Answer",
      "text": "Use the version the license was issued for, and re-check the settings after any upgrade: driver pairing, print port, ICC profile for the current ink batch, ink limits and white generation mode. The 10.5 build is the version DZGear sells and supports." } },
    { "@type": "Question", name: "Does DTG RIP software need a license key?", acceptedAnswer: { "@type": "Answer",
      "text": "Yes. The vendor manual requires the license hardware to be present while the software runs, and missing-key errors are one of the two most common failure causes." } },
    { "@type": "Question", name: "Can DZGear set it up on my machine?", acceptedAnswer: { "@type": "Answer",
      "text": "Email support is free with the license. Hands-on remote setup and printer troubleshooting is $50 per hour, minimum one hour, then 15-minute blocks." } },
  ],
};

export default function DtgrRipSoftwarePage() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <JsonLd data={APP} />
      <JsonLd data={FAQ} />

      <header className="page-head mt-3">
        <p className="eyebrow">DTG RIP software</p>
        <h1 className="mt-2 font-bold">DTGrip 10.5 &mdash; RIP software for Epson DTG and DTF printers</h1>
        <p className="lead mt-2">
          DTGrip takes the file from the design program to the printer: it rasterises at the working resolution,
          applies the colour curve and ICC profile, caps ink per channel, and builds the white layer as its own
          pass. The printer only does what the RIP tells it to send &mdash; that is where DTG quality comes from.
        </p>
        <p className="lead mt-2">
          One-time license <strong>$150</strong> by PayPal, free email support included,
          {" "}<Link href="/remote-setup" className="text-primary">remote setup $50/hour</Link>.
          Windows 7, 8 and 10 per the vendor manual; ask before assuming a macOS build.
        </p>
      </header>

      <div className="mt-5 card-grid">
        <div className="card">
          <img src="/opengraph/dtg-rip-10-5-upgrade-checklist.png" alt="DTG RIP 10.5 — Epson DTG printer and RIP window on a workbench" width="1200" height="630" loading="lazy" className="mb-3 rounded-md border border-border" />
        </div>
        <div className="card">
          <p className="card-title">What you control in the window</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
            <li>Layout tab &mdash; size, position, mirror, media</li>
            <li>Printer tab &mdash; driver, port, resolution</li>
            <li>Color tab &mdash; curve, ICC profile, intent (perceptual, relative, saturation)</li>
            <li>White tab &mdash; density, generation mode, circulation, offset up to 20 px</li>
            <li>Per-channel ink limits: about 15&ndash;20 % at 1440&times;1440, 25&ndash;30 % at 2880&times;1440</li>
          </ul>
          <p className="card-body mt-3">
            Shortcuts that matter in a live session: F5 reload, F10 print, F11 nozzle check, F12 head cleaning,
            Ctrl+R reload the printer port. Full walkthrough on the <Link href="/guide" className="text-primary">guide page</Link>.
          </p>
        </div>
        <div className="card">
          <p className="card-title">Files it accepts</p>
          <p className="card-body">
            EPS, PS, PDF, BMP, TIFF, JPG, PNG and PSD. Send the file the way you print it &mdash; a large PSD
            rasterised at the wrong resolution is a common crash
            (<Link href="/blog/oversized-image-files-crash" className="text-primary">big files</Link>).
          </p>
          <p className="card-title mt-4">Epson models</p>
          <p className="card-body">
            <Link href="/supported-printers" className="text-primary">Full supported list</Link>, one photo per model.
            RIP BOOST applies to the L1800 driver and is reported up to 40 % faster.
          </p>
        </div>
      </div>

      <div className="mt-6 card">
        <p className="card-title">Names people search</p>
        <p className="card-body">
          This page covers dtgrip, dtg rip software, dtf rip software epson, rip software for epson printers and
          dtg rip 10.5 &mdash; one product, sold by DZGear (also written DZ Gear, DZ Designs, DZ Custom).
          DTGRIP is Acrorip&apos;s registered trademark; DZGear is the reseller and support service, not the manufacturer.
          Misspelled searches like digirip, dgrip or d3dgear land on the same shop.
        </p>
      </div>

      <p className="lead mt-6">
        <Link href="/pricing" className="btn btn-primary">Buy the license &middot; $150</Link>
      </p>
      <p className="lead mt-3">
        <Link href="/software-simulator" className="text-primary">Open the settings window replica</Link> &mdash;
        the same tabs, so you can see the layout before paying.
      </p>
    </article>
  );
}
