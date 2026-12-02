import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { JsonLd, BASE, DEFAULT_OG } from "@/components/seo";

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: "DTGrip DTG & DTF RIP Software | DZGear",
    template: "%s | DZGear",
  },
  description:
    "DTGrip RIP software for direct-to-garment and DTF printing, $150 one-time license for Windows and macOS, with printer support, colour control and white ink settings.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "DTGrip DTG & DTF RIP Software | DZGear",
    description:
      "RIP software for DTG and DTF shops: ink limits, colour curves, white ink settings, printer profiles and nozzle checks. $150 license, Windows and macOS.",
    url: "/",
    siteName: "DZGear",
    type: "website",
    images: [`${BASE}${DEFAULT_OG}`],
  },
  twitter: {
    card: "summary_large_image",
    title: "DTGrip DTG & DTF RIP Software | DZGear",
    description:
      "RIP software for DTG and DTF shops: ink limits, colour curves, white ink settings, printer profiles. $150 license, Windows and macOS.",
    images: [`${BASE}${DEFAULT_OG}`],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#111519" };

const ORG = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DZGear",
  url: BASE,
  logo: `${BASE}/logo.png`,
  contactPoint: {
    "@type": "ContactPoint",
    email: "designzonegear@gmail.com",
    contactType: "customer support",
    areaServed: "Worldwide",
  },
};

const SITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "DZGear",
  url: BASE,
  inLanguage: "en",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={ORG} />
        <JsonLd data={SITE} />
        <SiteHeader />
        <main className="wrap py-8">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
