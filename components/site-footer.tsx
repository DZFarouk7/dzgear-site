import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="wrap grid gap-8 py-10 text-sm md:grid-cols-3">
        <div>
          <p className="font-semibold">DZGear — DTGrip DTG RIP software</p>
          <p className="mt-2 text-muted-foreground">
            RIP software for direct-to-garment printers on Windows and macOS: per-channel ink limits,
            white ink underbase, ICC profiles, job queue. $150 license, remote setup $10 per day.
          </p>
        </div>
        <div>
          <p className="font-semibold">Pages</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li><Link href="/features" className="hover:text-foreground">Features</Link></li>
            <li><Link href="/guide" className="hover:text-foreground">Usage guide</Link></li>
            <li><Link href="/supported-printers" className="hover:text-foreground">Supported printers</Link></li>
            <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
            <li><Link href="/remote-setup" className="hover:text-foreground">Remote setup</Link></li>
            <li><Link href="/faq" className="hover:text-foreground">FAQ</Link></li>
            <li><Link href="/software-simulator" className="hover:text-foreground">Interactive UI demo</Link></li>
            <li><Link href="/blog" className="hover:text-foreground">Blog &amp; troubleshooting</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Company</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li><Link href="/about" className="hover:text-foreground">About DZGear</Link></li>
            <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-foreground">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-foreground">Terms &amp; license</Link></li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            DTGRIP is a registered trademark of Acrorip. DZGear is a reseller and support service, not the
            manufacturer. © {new Date().getFullYear()} DZGear.
          </p>
        </div>
      </div>
    </footer>
  );
}
