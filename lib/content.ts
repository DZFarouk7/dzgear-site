import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export interface Post {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  image: string;
  body: string;
}

export function getPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, f), "utf8");
      const fm = matter(raw);
      const slug = f.replace(/\.md$/, "");
      return {
        slug,
        title: fm.data.title || f,
        date: fm.data.date instanceof Date ? fm.data.date.toISOString().slice(0, 10) : String(fm.data.date || ""),
        tags: fm.data.tags || [],
        excerpt: fm.data.excerpt || raw.slice(0, 160).replace(/[#*]/g, "").trim(),
        image: fm.data.image || `/blog-images/${slug}.svg`,
        body: fm.content,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
