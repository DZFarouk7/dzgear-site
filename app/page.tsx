import Link from "next/link";
import { Breadcrumb, JsonLd, BASE, DEFAULT_OG, pageMeta } from "@/components/seo";
import { CardGrid, Card } from "@/components/ui";

export const metadata = pageMeta(
  "DTGrip DTG & DTF RIP Software",
  "DTGrip RIP software for direct-to-garment and DTF printing: per-channel ink limits, colour curves, white ink settings, printer profiles, nozzle checks. $150 license, Windows and macOS.",
  "/",
);

const APP = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DTGrip",
  applicationCategory: "DesignTool",
  operatingSystem: "Windows, macOS",
  offers: {
    "@type": "Offer",
    price: "150",
    priceCurrency: "USD",
    url: `${BASE}/pricing`,
    seller: { "@type": "Organization", name: "DZGear" },
  },
};

const FEATURES = [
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

      <CardGrid>
        {FEATURES.map((f) => <Card key={f.t} title={f.t} body={f.b} href={f.h} />)}
      </CardGrid>

      <section className="card mt-5">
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
    </article>
  );
}
