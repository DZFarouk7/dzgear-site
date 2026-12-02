import type { Metadata } from "next";
import Link from "next/link";

export const BASE = "https://dzgear.com";
export const DEFAULT_OG = "/opengraph/og-default.png";

export function pageMeta(title: string, description: string, path: string, image?: string, ogType: "website" | "article" = "website"): Metadata {
  const ogImage = image ? `${BASE}${image}` : `${BASE}${DEFAULT_OG}`;
  return {
    title,
    description,
    alternates: { canonical: `${BASE}${path}` },
    openGraph: {
      title,
      description,
      url: `${BASE}${path}`,
      siteName: "DZGear",
      type: ogType,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
    robots: { index: true, follow: true },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function Breadcrumb({ items }: { items: { name: string; url: string }[] }) {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {items.map((i, n) => (
          <span key={i.url}>
            {n > 0 && <span className="sep" aria-hidden="true">&rsaquo;</span>}
            <Link href={i.url}>{i.name}</Link>
          </span>
        ))}
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((i, n) => ({
            "@type": "ListItem",
            position: n + 1,
            name: i.name,
            item: `${BASE}${i.url}`,
          })),
        }}
      />
    </>
  );
}
