import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact — DZGear / DTGrip",
  description: "Contact DZGear about DTGrip: licenses, trials, printer support questions, remote setup and troubleshooting.",
};

export default async function Contact({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const sp = await searchParams;
  return (
    <article>
      <p className="eyebrow">Contact</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Talk to us before you buy</h1>
      <p className="lead mt-2">
        Tell us your printer model — support depends on the model, and we answer yes or no honestly.
        If you are troubleshooting, include the exact error text and the job file.
      </p>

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
