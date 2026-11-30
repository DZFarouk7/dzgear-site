import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Supported printers — DTGrip",
  description: "DTGrip works with Epson-based DTG machines and converted printers over USB or network. Send your exact model to confirm support before buying.",
};

export default function SupportedPrinters() {
  return (
    <article className="py-6 max-w-3xl">
      <h1 className="text-3xl font-bold">Supported printers</h1>
      <p className="mt-2 text-muted-foreground">
        DTGrip runs on Epson-based DTG machines and converted printers, over USB or the network print port
        (raw 9100). Support is decided by the model and the driver, not the brand — so confirm your exact
        machine before paying.
      </p>

      <div className="mt-6 rounded-lg border border-border bg-card p-4 text-sm">
        <p className="font-semibold">Models covered by the current driver set</p>
        <p className="mt-2 text-muted-foreground">
          Epson EcoTank L800/L805, L1800 (RIP BOOST driver, up to 40% faster), ET-8500, ET-8550; Stylus Photo
          1390, 1400, XP-15000, R1900, R2000, R2400, R2880, R3000; Stylus Pro 3000, 3880/3885, 4000, 4880/4890,
          4900, 7800, 7880, 7890, 7900; SureColor P400, P600, P800, P5000, P6000.
        </p>
        <p className="mt-2 text-muted-foreground">
          Models close in release often share a driver — some shops run an off-list machine on a neighbouring
          model&apos;s driver by disabling the unused channel. That is possible, not guaranteed, and the wrong pairing
          can print badly or damage a head. We check the exact model before you pay.
        </p>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-card p-4 text-sm">
        <p className="font-semibold">Before you buy, send us:</p>
        <ul className="mt-2 list-disc pl-5 text-muted-foreground">
          <li>Exact printer model (not just the series)</li>
          <li>Ink type and brand, and whether it is pigment or textile</li>
          <li>Fabric you print on most</li>
          <li>Operating system and version</li>
          <li>Connection: USB, network, or shared queue</li>
        </ul>
        <p className="mt-3">
          We answer yes or no on support before payment. If we cannot make your machine work, the license is
          refunded after a remote session — see <Link href="/terms" className="text-primary">Terms &amp; License</Link>.
        </p>
        <p className="mt-3">
          <Link href="/contact?subject=Printer%20support%20check" className="text-primary">Check my printer</Link>
        </p>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Model lists change when drivers change. After a Windows or macOS update, recheck the queue and the
        profile — this is the most common cause of a machine that worked yesterday and fails today.
      </p>
    </article>
  );
}
