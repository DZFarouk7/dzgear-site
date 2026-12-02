import Link from "next/link";
import { Breadcrumb, JsonLd, BASE, pageMeta } from "@/components/seo";
import { REVIEWS, RATING } from "@/lib/reviews";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Reviews", url: "/reviews" }];

export const metadata = pageMeta(
  "Reviews — remote setup and printer troubleshooting",
  "Reviews from real remote setup orders: fast turnaround, clear communication, work done on the customer machine. 5 orders, 5-star average.",
  "/reviews",
);

const SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "DTGrip remote setup and printer troubleshooting (DZGear)",
  provider: { "@type": "Organization", name: "DZGear", url: BASE },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: RATING.value,
    reviewCount: RATING.count,
    bestRating: 5,
    worstRating: 1,
  },
  review: REVIEWS.map((r) => ({
    "@type": "Review",
    author: { "@type": "Person", name: r.author, image: `${BASE}${r.avatar}` },
    reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 },
    reviewBody: r.quote,
    datePublished: r.date,
  })),
};

export default function Reviews() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <JsonLd data={SCHEMA} />

      <header className="page-head mt-3">
        <p className="eyebrow">Reviews</p>
        <h1 className="mt-2 font-bold">What customers said after the session</h1>
        <p className="lead mt-2">
          {RATING.count} orders, {RATING.value}-star average, copied as written from the completed order history &mdash;
          no cherry-picking, no paraphrasing. The faces below are generated illustrative avatars, not photos of the reviewers.
        </p>
      </header>

      <div className="card-grid mt-5">
        {REVIEWS.map((r) => (
          <div key={r.author} className="card">
            <div className="review-head">
              <img src={r.avatar} alt={`Illustrative profile picture for ${r.author}`} width="64" height="64" loading="lazy" className="avatar" />
              <div>
                <p className="card-title">{r.author} &mdash; {r.country}</p>
                <p className="mt-1 text-xs text-muted-foreground">{r.scope}</p>
              </div>
            </div>
            <p className="card-body mt-3">&ldquo;{r.quote}&rdquo;</p>
            <p className="mt-3 flex flex-wrap gap-1">
              <span className="chip">{r.rating} / 5</span>
              <span className="chip">{r.date}</span>
              <span className="chip">{r.scope}</span>
              <span className="chip">{r.source}</span>
            </p>
          </div>
        ))}
      </div>

      <p className="lead mt-6 text-center">
        Want the same on your machine: <Link href="/remote-setup" className="text-primary">remote setup at $50/hour</Link>,{" "}
        <Link href="/contact" className="text-primary">book a session</Link>.
      </p>
    </article>
  );
}
