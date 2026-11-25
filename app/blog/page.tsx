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
    <article className="py-6">
      <h1 className="text-3xl font-bold">Blog &amp; troubleshooting</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Real problems we see from DTG shops, and the fixes that actually hold. These are the issues
        DTGrip settings control directly.
      </p>
      <div className="mt-8 grid gap-4">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-lg border border-border bg-card p-5 hover:border-primary/50">
            <img src={p.image} width={640} height={240} alt={`Feature image for ${p.title}`} className="mb-3 w-full rounded-md" />
            <p className="text-lg font-semibold">{p.title}</p>
            <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {p.date} · {p.tags.join(", ")}
            </p>
          </Link>
        ))}
      </div>
    </article>
  );
}
