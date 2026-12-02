import Link from "next/link";
import { getPosts } from "@/lib/content";
import { Breadcrumb, pageMeta } from "@/components/seo";
import { photoFor } from "@/lib/photo-credits";

export const metadata = pageMeta(
  "DTGrip troubleshooting blog",
  "Practical fixes for DTG and DTF RIP problems: white ink clogs, banding, command errors, ICC profile mismatch, jobs stuck in the queue, oversized files, driver conflicts.",
  "/blog",
);

export default function Blog() {
  const posts = getPosts();
  return (
    <article>
      <Breadcrumb items={[{ name: "Home", url: "/" }, { name: "Blog", url: "/blog" }]} />
      <header className="page-head mt-3">
        <h1 className="font-bold">Troubleshooting blog</h1>
        <p className="lead mt-2">{posts.length} posts from real shop problems: settings, ink, queue, drivers, colour.</p>
      </header>

      <div className="card-grid mt-5">
        {posts.map((post) => {
          const real = photoFor(post.slug);
          const img = real ? real.file : `/opengraph/${post.slug}.png`;
          const alt = real ? `${post.title} — photo: ${real.author}, ${real.license}` : `${post.title} — DTGrip troubleshooting photo`;
          return (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="card">
            <img src={img} alt={alt} width="1200" height="630" loading="lazy" className="mb-3 rounded-md border border-border" />
            <p className="card-title">{post.title}</p>
            <p className="card-body">{post.excerpt}</p>
            <p className="mt-3 flex flex-wrap gap-1">{post.tags.map((t) => <span key={t} className="chip">{t}</span>)}</p>
          </Link>
          );
        })}
      </div>
    </article>
  );
}
