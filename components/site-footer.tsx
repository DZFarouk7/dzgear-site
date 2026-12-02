import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-border py-6">
      <div className="wrap grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
        <div className="flex flex-wrap gap-x-4">
          <Link href="/pricing" className="nav-link">Pricing</Link>
          <Link href="/features" className="nav-link">Features</Link>
          <Link href="/guide" className="nav-link">Guide</Link>
          <Link href="/blog" className="nav-link">Blog</Link>
        </div>
        <div className="flex flex-wrap gap-x-4 sm:justify-end">
          <Link href="/faq" className="nav-link">FAQ</Link>
          <Link href="/remote-setup" className="nav-link">Remote setup</Link>
          <Link href="/supported-printers" className="nav-link">Supported printers</Link>
          <Link href="/reviews" className="nav-link">Reviews</Link>
          <Link href="/image-credits" className="nav-link">Image credits</Link>
          <Link href="/contact" className="nav-link">Contact</Link>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/privacy" className="nav-link">Privacy</Link>
          <Link href="/terms" className="nav-link">Terms</Link>
        </div>
      </div>
      <p className="wrap mt-4 text-xs text-muted-foreground">
        DZGear is a reseller and support service for DTGrip, a RIP software package; DTGRIP is a registered trademark of Acrorip.
      </p>
    </footer>
  );
}
