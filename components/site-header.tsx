import Link from "next/link";
import { Zap } from "lucide-react";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/guide", label: "Guide" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-2 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Zap size={16} />
          </span>
          <span>DZ<span className="text-primary">Gear</span></span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="nav-link">{n.label}</Link>
          ))}
        </nav>
        <Link href="/pricing" className="btn btn-primary ml-auto">Buy &middot; $150</Link>
      </div>
    </header>
  );
}
