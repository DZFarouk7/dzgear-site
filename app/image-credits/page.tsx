import Link from "next/link";
import { Breadcrumb, JsonLd, BASE, pageMeta } from "@/components/seo";
import { PHOTOS } from "@/lib/photo-credits";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Image credits", url: "/image-credits" }];

export const metadata = pageMeta(
  "Image credits — real photos used on this site",
  "Photographs of printers and print-shop equipment used on DZGear pages, with author, license and source. Other imagery on the site is illustrative.",
  "/image-credits",
);

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Image credits (DZGear)",
  itemListElement: PHOTOS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    image: `${BASE}${p.file}`,
    name: p.title,
    creator: p.author,
    license: p.license,
    url: p.source,
  })),
};

export default function ImageCredits() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <JsonLd data={SCHEMA} />
      <header className="page-head mt-3">
        <p className="eyebrow">Image credits</p>
        <h1 className="mt-2 font-bold">Real photos on this site</h1>
        <p className="lead mt-2">
          Every photograph below is a real photo under an open license, credited to its author. The other site
          imagery &mdash; the hero and the shop-floor slider &mdash; is illustrative generated imagery, not a photo of
          a customer machine, and is labelled as such wherever it appears.
        </p>
      </header>

      <div className="card-grid mt-5">
        {PHOTOS.map((p) => (
          <div key={p.file} className="card">
            <img src={p.file} alt={`${p.title} — ${p.author}, ${p.license}`} width="1200" height="630" loading="lazy" className="mb-2 rounded-md border border-border" />
            <p className="card-title">{p.title.replace("File:", "")}</p>
            <p className="card-body">
              <a href={p.source} rel="noopener noreferrer" className="text-primary">{p.author}</a> &mdash; {p.license} (Wikimedia Commons)
            </p>
            <p className="card-body mt-1">{p.desc || "Real photograph."}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {p.usedFor ? <>Used on the <Link href={`/blog/${p.usedFor}`} className="text-primary">related post</Link>.</> : "Shown on the supported-printers page."}
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-6 text-center text-lg font-semibold">Model photos on the supported-printers page</h2>
      <p className="lead mt-2 text-center">
        The model photos there are manufacturer product images taken from the DTGRIP supported-printers listing,
        used to identify each machine. Not open-license photos, and not pictures of a customer machine. Customer
        photos with permission are welcome &mdash; <Link href="/contact" className="text-primary">send one</Link> and
        we will credit it.
      </p>
    </article>
  );
}
