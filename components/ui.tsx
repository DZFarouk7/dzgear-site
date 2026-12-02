import Link from "next/link";
import { Breadcrumb } from "@/components/seo";

export function PageHead({ eyebrow, title, lead, crumbs, crumbName }: {
  eyebrow?: string;
  title: string;
  lead?: string;
  crumbs?: { name: string; url: string }[];
  crumbName?: string;
}) {
  const items = crumbs ?? [{ name: "Home", url: "/" }];
  if (crumbName) items.push({ name: crumbName, url: "" });
  return (
    <header className="page-head">
      {crumbs && <Breadcrumb items={crumbs} />}
      {eyebrow && <p className="eyebrow mt-3">{eyebrow}</p>}
      <h1 className="mt-2 font-bold">{title}</h1>
      {lead && <p className="lead mt-2">{lead}</p>}
    </header>
  );
}

export function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="card-grid mt-5">{children}</div>;
}

export function Card({ title, body, href }: { title: string; body?: string; href?: string }) {
  const inner = (
    <>
      <p className="card-title">{title}</p>
      {body && <p className="card-body">{body}</p>}
    </>
  );
  return href ? <Link href={href} className="card">{inner}</Link> : <div className="card">{inner}</div>;
}

export function Chip({ children }: { children: React.ReactNode }) {
  return <span className="chip">{children}</span>;
}

export function Btn({ href, children, primary }: { href: string; children: React.ReactNode; primary?: boolean }) {
  return <Link href={href} className={`btn ${primary ? "btn-primary" : ""}`}>{children}</Link>;
}
