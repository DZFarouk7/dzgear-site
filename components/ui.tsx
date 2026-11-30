import Link from "next/link";
import type { ReactNode } from "react";

export function PageHead({ eyebrow, title, lead }: { eyebrow?: string; title: string; lead?: ReactNode }) {
  return (
    <header className="mb-6">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h1>
      {lead ? <p className="lead mt-2">{lead}</p> : null}
    </header>
  );
}

export function CardGrid({ children, min = 270 }: { children: ReactNode; min?: number }) {
  return <div className="card-grid" style={{ ["--min" as string]: `${min}px` }}>{children}</div>;
}

export function Card({ title, body, href, tag }: { title: string; body?: ReactNode; href?: string; tag?: string }) {
  const inner = (
    <>
      {tag ? <p className="eyebrow">{tag}</p> : null}
      <p className="card-title mt-1">{title}</p>
      {body ? <p className="card-body">{body}</p> : null}
      {href ? <p className="mt-3 text-sm font-semibold text-primary">Open &rarr;</p> : null}
    </>
  );
  return href ? <Link href={href} className="card">{inner}</Link> : <div className="card">{inner}</div>;
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="chip">{children}</span>;
}

export function Btn({ href, children, primary }: { href: string; children: ReactNode; primary?: boolean }) {
  return <Link href={href} className={`btn ${primary ? "btn-primary" : ""}`}>{children}</Link>;
}
