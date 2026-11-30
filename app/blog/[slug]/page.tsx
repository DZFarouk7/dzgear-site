import Link from "next/link";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getPosts } from "@/lib/content";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  return {
    title: post ? post.title : "Blog",
    description: post?.excerpt,
    openGraph: post
      ? {
          title: post.title,
          description: post.excerpt,
          url: `https://dzgear.com/blog/${post.slug}`,
          images: [`https://dzgear.com${post.image}`],
        }
      : undefined,
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = getPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) {
    return (
      <article className="card">
        <p className="card-title">Post not found</p>
        <p className="card-body"><Link href="/blog" className="text-primary">Back to the blog index</Link></p>
      </article>
    );
  }

  const related = posts.filter((p) => p.slug !== post.slug && p.tags.some((t) => post.tags.includes(t))).slice(0, 3);

  return (
    <article>
      <p className="eyebrow">Blog</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{post.title}</h1>
      <p className="mt-3 flex flex-wrap gap-2">
        <span className="chip">{post.date}</span>
        {post.tags.map((t) => <span key={t} className="chip">{t}</span>)}
      </p>
      <img src={post.image} width={640} height={240} alt={`Feature image for ${post.title}`} className="mt-4 w-full rounded-lg" />

      <div className="mt-5 prose prose-neutral prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
      </div>

      <div className="mt-6 card">
        <p className="card-title">Need this fixed on your machine?</p>
        <p className="card-body">
          Send the job file and the exact error text through the{" "}
          <Link href="/contact" className="text-primary">contact page</Link>. Remote setup is $10 per day,
          usually one day. Include your printer model — support depends on it.
        </p>
      </div>

      {related.length > 0 && (
        <div className="mt-6">
          <h2 className="text-lg font-bold">Related</h2>
          <div className="card-grid mt-3">
            {related.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="card">
                <p className="card-title">{p.title}</p>
                <p className="card-body">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
