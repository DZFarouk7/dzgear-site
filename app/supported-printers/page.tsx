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
