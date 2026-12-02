import Link from "next/link";
import { Breadcrumb, JsonLd, BASE, pageMeta } from "@/components/seo";
import { PRINTERS } from "@/lib/printers";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Supported printers", url: "/supported-printers" }];

export const metadata = pageMeta(
  "Supported printers — DTGrip",
  "DTGrip works with Epson-based DTG machines and converted printers over USB or network. Every supported model with its product photo: EcoTank L800/L805/L1800, ET-8500, ET-8550, XP-15000, R1900-R3000, Stylus Pro, SureColor P400-P6000.",
  "/supported-printers",
);

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Printers supported by DTGrip (DZGear)",
  itemListElement: PRINTERS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.model,
    image: `${BASE}${p.file}`,
    url: `${BASE}/supported-printers`,
  })),
};

export default function SupportedPrinters() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <JsonLd data={SCHEMA} />

      <header className="page-head mt-3">
        <p className="eyebrow">Supported printers</p>
        <h1 className="mt-2 font-bold">Which machines work</h1>
        <p className="lead mt-2">
          DTGrip runs on Epson-based DTG machines and converted printers, over USB or the network print port
          (raw 9100). Support is decided by the model and the driver, not the brand &mdash; so confirm your exact
          machine before paying.
        </p>
        <p className="lead mt-2" style={{ fontSize: "0.85rem" }}>
          Product photos below identify each model (manufacturer images, see{" "}
          <Link href="/image-credits" className="text-primary">image credits</Link>). They are not photos of a
          customer machine, and a close-in-release model can share a driver without being identical.
        </p>
      </header>

      <div className="card-grid mt-5">
        {PRINTERS.map((p) => (
          <div key={p.file} className="card">
            <img src={p.file} alt={`${p.model} — supported by DTGrip`} width="320" height="240" loading="lazy" className="mb-3 rounded-md border border-border" />
            <p className="card-title">{p.model}</p>
            <p className="card-body mt-1">
              <Link href={`/contact?subject=Support%20check%20${encodeURIComponent(p.model)}`} className="text-primary">
                Check this model
              </Link>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 card">
        <p className="card-title">Before you buy, send us</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
          <li>Exact printer model (not just the series)</li>
          <li>Ink type and brand, and whether it is pigment or textile</li>
          <li>Fabric you print on most</li>
          <li>Operating system and version</li>
          <li>Connection: USB, network, or shared queue</li>
        </ul>
        <p className="card-body mt-3">
          Models close in release often share a driver &mdash; some shops run an off-list machine on a neighbouring
          model&apos;s driver by disabling the unused channel. That is possible, not guaranteed, and the wrong pairing
          can print badly or damage a head. We answer yes or no on support before payment, and if we cannot make
          your machine work the license is refunded after a remote session &mdash; see{" "}
          <Link href="/terms" className="text-primary">Terms &amp; License</Link>.
        </p>
        <p className="mt-3"><Link href="/contact?subject=Printer%20support%20check" className="btn btn-primary">Check my printer</Link></p>
      </div>

      <p className="lead mt-6">
        Model lists change when drivers change. After a Windows or macOS update, recheck the queue and the
        profile &mdash; this is the most common cause of a machine that worked yesterday and fails today
        (<Link href="/blog/dongle-driver-conflicts" className="text-primary">dongles and driver conflicts</Link>).
      </p>
    </article>
  );
}
