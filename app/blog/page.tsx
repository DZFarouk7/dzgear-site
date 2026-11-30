import Link from "next/link";
import type { Metadata } from "next";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog — DTG troubleshooting and known issues",
  description:
    "Practical DTG printing troubleshooting from DZGear: white ink clogging, banding, ICC profiles, failed jobs, waste ink counters, macOS workflow.",
};

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <article>
      <h1 className="text-2xl font-bold sm:text-3xl">Blog &amp; troubleshooting</h1>
      <p className="lead mt-2">
        Real problems DTG shops hit, and the fixes that hold. {posts.length} articles, each on a setting the
        software controls directly.
      </p>
      <div className="card-grid mt-6" style={{ ["--min" as string]: "320px" }}>
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card">
            <img src={p.image} width={640} height={240} alt={`Feature image for ${p.title}`} className="mb-3 w-full rounded-md" />
            <p className="card-title">{p.title}</p>
            <p className="card-body">{p.excerpt}</p>
            <p className="mt-3 flex flex-wrap gap-2">
              <span className="chip">{p.date}</span>
              {p.tags.map((t) => <span key={t} className="chip">{t}</span>)}
            </p>
          </Link>
        ))}
      </div>
    </article>
  );
}
