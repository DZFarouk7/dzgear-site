import Link from "next/link";
import { Breadcrumb, JsonLd, BASE, pageMeta } from "@/components/seo";
import { Card } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { PhotoSlider } from "@/components/photo-slider";

export const metadata = pageMeta(
  "DTGrip — DTG RIP software for Epson printers | DZGear",
  "DTGrip (DTG RIP 10.5) RIP software for Epson-based DTG and DTF printing: per-channel ink limits, colour curves, ICC profiles, white layer modes, network print port. $150 license from DZ Gear, remote setup $50/hour.",
  "/",
);

const APP = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DTGrip",
  applicationCategory: "DesignTool",
  operatingSystem: "Windows, macOS",
  image: `${BASE}/site/hero.png`,
  offers: {
    "@type": "Offer",
    price: "150",
    priceCurrency: "USD",
    url: `${BASE}/pricing`,
    seller: { "@type": "Organization", name: "DZGear" },
  },
};

const FEATURES = [
  { t: "DTG RIP software — DTGrip 10.5", b: "The full RIP window for Epson DTG and DTF machines, in one page: ink limits, curves, profiles, white modes.", h: "/dtg-rip-software" },
  { t: "Per-channel ink limits", b: "Set C, M, Y, K and white separately, so the white underbase stays predictable on dark fabric.", h: "/features" },
  { t: "Colour curves and ICC", b: "Adjust the curve per output, load the ICC profile for your ink batch, and pick an intent.", h: "/features" },
  { t: "White ink settings", b: "Density, generation mode and circulation, with a preview underbase before the run.", h: "/features" },
  { t: "Printer diagnostics", b: "Nozzle check, head cleaning, status read and waste-ink counter, from inside the RIP.", h: "/guide" },
  { t: "Layout and repeat", b: "Print area, placement, pattern repeat for panels and rolls, cm rulers.", h: "/features" },
  { t: "Troubleshooting that works", b: "Real failure paths: clogs, command errors, driver conflicts, oversized files.", h: "/blog" },
  { t: "Real order reviews", b: "5-star average across 5 setup orders, copied as written.", h: "/reviews" },
];

export default function Home() {
  return (
    <article>
      <Breadcrumb items={[{ name: "Home", url: "/" }]} />
      <JsonLd data={APP} />

      <figure className="hero-photo mt-4">
        <img src="/site/hero.png" alt="DTG printer printing on the DZGear workbench" width={1200} height={685} />
      </figure>

      <section className="hero mt-4">
        <p className="eyebrow">DTGrip &mdash; DTG &amp; DTF RIP</p>
        <h1 className="mt-2 font-bold">RIP that gives you control over ink, not just the file</h1>
        <p className="lead mt-2">
          DTGrip sits between your artwork and the printer: per-channel ink limits, colour curves, white
          underbase settings and printer profiles. DZGear sells the license and supports the setup.
        </p>
        <div className="facts">
          <span className="fact"><b>$150</b> one-time license</span>
          <span className="fact">Windows &amp; macOS</span>
          <span className="fact">DTG, DTF, UV</span>
          <span className="fact">Paid by PayPal</span>
          <span className="fact"><b>$50/hour</b> remote setup &amp; troubleshooting</span>
        </div>
        <div className="cta">
          <Link href="/pricing" className="btn btn-primary">See pricing</Link>
          <Link href="/software-simulator" className="btn">Try the interactive UI</Link>
          <Link href="/remote-setup" className="btn">Book remote setup</Link>
        </div>
      </section>

      <Reveal className="mt-5">
        <section>
          <p className="eyebrow">Shop floor</p>
          <h2 className="mt-2 font-bold">What the problems look like in practice</h2>
          <PhotoSlider />
          <p className="mt-3 text-center" style={{ fontSize: "0.8rem", color: "hsl(var(--muted-foreground))" }}>
            Illustrative shop imagery, not photos of a customer machine. Each caption links to the post that
            covers that failure.
          </p>
        </section>
      </Reveal>

      <div className="card-grid mt-5">
        {FEATURES.map((f, i) => (
          <Reveal key={f.t} delay={i * 60}>
            <Card title={f.t} body={f.b} href={f.h} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-5">
        <section className="card">
          <p className="card-title">Why shops need a RIP</p>
          <p className="card-body">
            A printer driver cannot hold a raster it has to rasterize itself. DTGrip converts EPS, PS, PDF,
            TIFF, BMP, JPG, PNG and PSD into the exact ink data your machine receives, per channel, at the DPI
            you picked. That is where banding, missing white and colour drift usually get fixed.
          </p>
          <p className="card-body mt-2">
            <Link href="/blog" className="text-primary">Read the troubleshooting blog</Link> &mdash; white ink clogs,
            banding, command errors, waste counter overflow, ICC mismatches, oversized files, driver conflicts,
            settings saved per machine.
          </p>
        </section>
      </Reveal>
    </article>
  );
}
