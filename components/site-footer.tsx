import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-sm md:grid-cols-3">
        <div>
          <p className="font-semibold">DZGear — DTGrip DTG RIP Software</p>
          <p className="mt-2 text-muted-foreground">
            Professional RIP software for direct-to-garment printers on Windows
            and macOS. Full channel control, white ink underbase, ICC profiles.
          </p>
        </div>
        <div>
          <p className="font-semibold">Pages</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li><Link href="/features" className="hover:text-foreground">Features</Link></li>
            <li><Link href="/supported-printers" className="hover:text-foreground">Supported printers</Link></li>
            <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
            <li><Link href="/remote-setup" className="hover:text-foreground">Remote Setup</Link></li>
            <li><Link href="/faq" className="hover:text-foreground">FAQ</Link></li>
            <li><Link href="/software-simulator" className="hover:text-foreground">Interactive UI Demo</Link></li>
            <li><Link href="/blog" className="hover:text-foreground">Blog &amp; Troubleshooting</Link></li>
            <li><Link href="/guide" className="hover:text-foreground">Usage Guide</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold">Legal</p>
          <ul className="mt-2 space-y-1 text-muted-foreground">
            <li><Link href="/about" className="hover:text-foreground">About DZGear</Link></li>
            <li><Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-foreground">Terms &amp; License</Link></li>
            <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            © {new Date().getFullYear()} DZGear. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
