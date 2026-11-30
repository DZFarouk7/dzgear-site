"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export function ContactForm({ presetSubject = "" }: { presetSubject?: string }) {
  const [form, setForm] = useState({ name: "", email: "", printer: "", subject: presetSubject, message: "" });
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function set(k: string, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed");
    } finally {
      setBusy(false);
    }
  }

  const field = "w-full rounded-md border border-input bg-secondary/40 px-3 py-2 text-sm outline-none focus:border-primary";
  const label = "block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1";

  return (
    <form onSubmit={submit} className="mt-6 max-w-xl space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <label className={label} htmlFor="cf-name">Name</label>
          <input id="cf-name" required className={field} value={form.name} onChange={(e) => set("name", e.target.value)} />
        </div>
        <div>
          <label className={label} htmlFor="cf-email">Email</label>
          <input id="cf-email" required type="email" className={field} value={form.email} onChange={(e) => set("email", e.target.value)} />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="cf-printer">Printer model (helps us answer faster)</label>
        <input id="cf-printer" className={field} value={form.printer} onChange={(e) => set("printer", e.target.value)} />
      </div>
      <div>
        <label className={label} htmlFor="cf-subject">Subject</label>
        <input id="cf-subject" className={field} value={form.subject} onChange={(e) => set("subject", e.target.value)} />
      </div>
      <div>
        <label className={label} htmlFor="cf-message">Message</label>
        <textarea id="cf-message" required rows={6} className={field} value={form.message} onChange={(e) => set("message", e.target.value)} />
      </div>
      <button className="btn btn-primary" disabled={busy}>
        <Send size={16} /> {busy ? "Sending…" : "Send"}
      </button>
      {error && <p className="text-sm text-destructive">{error}</p>}
      {done && (
        <p className="flex items-center gap-2 text-sm text-primary">
          <CheckCircle size={16} /> Sent. We reply within one business day.
        </p>
      )}
    </form>
  );
}
