import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — DZGear",
  description: "DZGear privacy policy: what contact submissions store, cookies, analytics, and data retention.",
};

export default function Privacy() {
  return (
    <article className="py-6 max-w-3xl text-sm leading-relaxed">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-2 text-muted-foreground">Last updated: 2026-11-25</p>

      <h2 className="mt-6 text-xl font-bold">What we collect</h2>
      <p className="mt-2">
        When you use the contact form we store your name, email address, printer model and message. This is
        used only to answer your request and to prepare a remote setup session. We do not sell it, and we do
        not send marketing email unless you ask for it.
      </p>

      <h2 className="mt-2 mt-6 text-xl font-bold">Software and printing data</h2>
      <p className="mt-2">
        DTGrip runs on your machine. Your artwork files and print jobs are never uploaded to us. During a
        remote setup session we only see the screen you share, and the session ends when you close it. If we
        ask for a job file to troubleshoot, it is deleted once the issue is resolved.
      </p>

      <h2 className="mt-2 mt-6 text-xl font-bold">Cookies</h2>
      <p className="mt-2">
        This site uses only necessary cookies for the form and session state. No third-party advertising
        cookies. If we add analytics later, it will be privacy-friendly and listed here first.
      </p>

      <h2 className="mt-2 mt-6 text-xl font-bold">Retention and your rights</h2>
      <p className="mt-2">
        Contact submissions are kept for 24 months. You can request a copy or deletion of anything we hold
        about you at any time via the contact page; deletion happens within 30 days. Payments are processed by
        the payment provider under their own terms, which we do not control.
      </p>

      <h2 className="mt-2 mt-6 text-xl font-bold">Contact</h2>
      <p className="mt-2">Questions about privacy: use the <a href="/contact" className="text-primary">contact page</a> — that is the fastest route.</p>
    </article>
  );
}
