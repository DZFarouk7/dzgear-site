import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Markdown from "react-markdown";
import { getPosts } from "@/lib/content";
import { Breadcrumb, JsonLd, BASE, pageMeta } from "@/components/seo";
import { photoFor } from "@/lib/photo-credits";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) return {};
  const real = photoFor(slug);
  return pageMeta(post.title, post.excerpt, `/blog/${post.slug}`, real ? real.file : `/opengraph/${post.slug}.png`, "article");
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = getPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const real = photoFor(post.slug);
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 4);
  const crumbs = [{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }, { name: post.title, url: `/blog/${post.slug}` }];

  return (
    <article>
      <Breadcrumb items={crumbs} />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: `${BASE}${real ? real.file : `/opengraph/${post.slug}.png`}`,
        datePublished: post.date,
        author: { "@type": "Organization", name: "DZGear" },
        publisher: { "@type": "Organization", name: "DZGear", url: BASE },
        mainEntityOfPage: `${BASE}/blog/${post.slug}`,
        keywords: post.tags.join(", "),
      }} />

      <header className="page-head mt-3">
        <p className="eyebrow">Blog &middot; {post.date}</p>
        <h1 className="mt-2 font-bold">{post.title}</h1>
        <p className="mt-2 flex flex-wrap justify-center gap-1">{post.tags.map((t) => <span key={t} className="chip">{t}</span>)}</p>
      </header>

      <img src={real ? real.file : `/opengraph/${post.slug}.png`} alt={real ? `${post.title} — photo: ${real.author}, ${real.license}` : `${post.title} — DTGrip troubleshooting photo`} width="1200" height="630" className="mt-5 rounded-lg border border-border" />
      {real && (
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Photo:{" "}
          <a href={real.source} className="text-primary" rel="noopener noreferrer">{real.author}</a> &mdash; {real.license} (Wikimedia Commons),
          used for the {post.tags[0] || "blog"} post. <Link href="/image-credits" className="text-primary">Image credits</Link>.
        </p>
      )}

      <p className="mt-3 text-sm text-muted-foreground">Written by <Link href="/about" className="text-primary">DZGear</Link> &mdash; DTGrip reseller and support service. Posted {post.date}.</p>

      <div className="article prose prose-neutral prose-invert mt-5">
        <Markdown>{post.body.replace(/^\s*#\s+[^\n]*\n+/, "")}</Markdown>
      </div>

      <p className="article mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
        Need this checked on your machine? Send the printer model, ink and fabric through the{" "}
        <Link href="/contact" className="text-primary">contact page</Link>, or book a hands-on remote session at{" "}
        <Link href="/remote-setup" className="text-primary">$50/hour</Link> (free email support stays included with the license).
      </p>

      {related.length > 0 && (
        <>
          <h2 className="mt-6 text-center text-lg font-semibold">Related posts</h2>
          <div className="card-grid mt-3">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card">
                <p className="card-title">{p.title}</p>
                <p className="card-body">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </>
      )}
    </article>
  );
}
