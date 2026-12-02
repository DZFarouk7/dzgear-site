import Link from "next/link";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/dtg-rip-software", label: "DTG RIP software" },
  { href: "/features", label: "Features" },
  { href: "/guide", label: "Guide" },
  { href: "/blog", label: "Blog" },
  { href: "/remote-setup", label: "Remote setup" },
  { href: "/reviews", label: "Reviews" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-card/60">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-4 gap-y-2 py-3">
        <Link href="/" className="font-bold tracking-tight">DZGear</Link>
        <nav className="flex flex-wrap justify-center gap-x-4" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="nav-link">{n.label}</Link>
          ))}
        </nav>
        <Link href="/pricing" className="btn btn-primary">Buy &middot; $150</Link>
      </div>
    </header>
  );
}
