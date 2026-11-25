import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact — DZGear / DTGrip",
  description: "Contact DZGear about DTGrip: licenses, trials, printer support questions, remote setup and troubleshooting.",
};

export default async function Contact({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const sp = await searchParams;
  return (
    <article className="py-6">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        Tell us your printer model before buying — support depends on the model, and we answer yes or no
        honestly. Include the exact error text and the job file if you are troubleshooting.
      </p>
      <ContactForm presetSubject={sp.subject || ""} />
      <div className="mt-8 max-w-xl rounded-lg border border-border bg-card p-5 text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">Direct</p>
        <p className="mt-2">Email: designzonegear@gmail.com</p>
        <p className="mt-1">Reply time: within one business day, usually sooner.</p>
        <p className="mt-3">Remote setup sessions are booked through this form — we will confirm a time and send the session link.</p>
      </div>
    </article>
  );
}
