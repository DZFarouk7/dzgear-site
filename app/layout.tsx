import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const BASE_URL = "https://dzgear.com";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "DTGrip — DTG RIP Software for Windows & Mac | DZGear",
    template: "%s | DZGear",
  },
  description:
    "DTGrip is professional DTG RIP software for direct-to-garment printers. Full channel control, white ink underbase, ICC profiles, job queue. One license $150, remote setup available. Works on Windows and macOS.",
  openGraph: {
    url: BASE_URL,
    siteName: "DZGear",
    type: "website",
    title: "DTGrip — DTG RIP Software for Windows & Mac",
    description:
      "Professional DTG RIP software: color layers, white ink control, ICC profiles, per-printer queues. $150 license, remote setup available.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DTGrip — DTG RIP Software for Windows & Mac",
    description: "Professional DTG RIP software for direct-to-garment printers.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
