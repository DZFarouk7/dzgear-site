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
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) return <p className="py-6 text-muted-foreground">Post not found. <Link href="/blog" className="text-primary">Back to blog</Link></p>;

  return (
    <article className="py-6 max-w-3xl">
      <p className="text-sm text-muted-foreground">
        <Link href="/blog" className="text-primary">Blog</Link> · {post.date} · {post.tags.join(", ")}
      </p>
      <h1 className="mt-2 text-3xl font-bold">{post.title}</h1>
      <img src={post.image} width={640} height={240} alt={`Feature image for ${post.title}`} className="mt-4 w-full max-w-3xl rounded-lg" />
      <div className="mt-6 prose prose-neutral prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Need help with one of these? <Link href="/contact" className="text-primary">Contact us</Link> — include the
        job file and the exact error text, and we can fix it in a remote session ($10/day).
      </p>
    </article>
  );
}
