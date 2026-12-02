import { Breadcrumb, pageMeta } from "@/components/seo";
import { ContactForm } from "@/components/contact-form";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Contact", url: "/contact" }];

export const metadata = pageMeta(
  "Contact / DTGrip",
  "Contact DZGear about DTGrip: licenses, trials, printer support, setup help and troubleshooting. Support is included with the license.",
  "/contact",
);

export default async function Contact({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const sp = await searchParams;
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <header className="page-head mt-3">
        <p className="eyebrow">Contact</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Talk to us before you buy</h1>
        <p className="lead mt-2">
        Tell us your printer model — support depends on the model, and we answer yes or no honestly.
        If you are troubleshooting, include the exact error text and the job file.
      </p>
      </header>

      <ContactForm presetSubject={sp.subject || ""} />

      <div className="mt-8 card max-w-xl">
        <p className="card-title">Direct</p>
        <p className="card-body">Email: designzonegear@gmail.com</p>
        <p className="card-body">Reply time: within one business day, usually sooner.</p>
        <p className="card-body">Remote setup sessions are booked through this form — we confirm a time and send the session link.</p>
      </div>
    </article>
  );
}
