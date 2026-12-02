import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, pageMeta } from "@/components/seo";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Supported printers", url: "/supported-printers" }];

export const metadata = pageMeta(
  "Supported printers — DTGrip",
  "DTGrip works with Epson-based DTG machines and converted printers over USB or network. Send your exact model to confirm support before buying.",
  "/supported-printers",
);

export default function SupportedPrinters() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <header className="page-head mt-3">
        <p className="eyebrow">Supported printers</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Which machines work</h1>
        <p className="lead mt-2">
        DTGrip runs on Epson-based DTG machines and converted printers, over USB or the network print port
        (raw 9100). Support is decided by the model and the driver, not the brand — so confirm your exact
        machine before paying.
      </p>
      </header>

      <div className="mt-6 card">
        <p className="card-title">Models covered by the current driver set</p>
        <p className="card-body">
          Epson EcoTank L800/L805, L1800 (RIP BOOST driver, up to 40% faster), ET-8500, ET-8550; Stylus Photo
          1390, 1400, XP-15000, R1900, R2000, R2400, R2880, R3000; Stylus Pro 3000, 3880/3885, 4000,
          4880/4890, 4900, 7800, 7880, 7890, 7900; SureColor P400, P600, P800, P5000, P6000.
        </p>
        <p className="card-body">
          Models close in release often share a driver — some shops run an off-list machine on a
          neighbouring model&apos;s driver by disabling the unused channel. That is possible, not guaranteed,
          and the wrong pairing can print badly or damage a head. We check the exact model before you pay.
        </p>
      </div>

      <div className="mt-4 card">
        <p className="card-title">Before you buy, send us</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
          <li>Exact printer model (not just the series)</li>
          <li>Ink type and brand, and whether it is pigment or textile</li>
          <li>Fabric you print on most</li>
          <li>Operating system and version</li>
          <li>Connection: USB, network, or shared queue</li>
        </ul>
        <p className="card-body mt-3">
          We answer yes or no on support before payment. If we cannot make your machine work, the license is
          refunded after a remote session — see <Link href="/terms" className="text-primary">Terms &amp; License</Link>.
        </p>
        <p className="mt-3"><Link href="/contact?subject=Printer%20support%20check" className="btn btn-primary">Check my printer</Link></p>
      </div>

      <p className="lead mt-6">
        Model lists change when drivers change. After a Windows or macOS update, recheck the queue and the
        profile — this is the most common cause of a machine that worked yesterday and fails today.
      </p>
    </article>
  );
}
