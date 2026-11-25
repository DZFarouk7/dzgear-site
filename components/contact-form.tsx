'use client';

import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export function ContactForm({ presetSubject = '' }: { presetSubject?: string }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    printer: '',
    subject: presetSubject,
    message: '',
  });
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
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setBusy(false);
    }
  }

  const input = 'w-full rounded-md border border-input bg-secondary/40 px-3 py-2 text-sm outline-none focus:border-primary';

  return (
    <form onSubmit={submit} className="mt-6 max-w-xl space-y-3">
      <div className="grid gap-3 md:grid-cols-2">
        <input required placeholder="Name" className={input} value={form.name} onChange={(e) => set('name', e.target.value)} />
        <input required type="email" placeholder="Email" className={input} value={form.email} onChange={(e) => set('email', e.target.value)} />
      </div>
      <input placeholder="Printer model (helps us answer faster)" className={input} value={form.printer} onChange={(e) => set('printer', e.target.value)} />
      <input placeholder="Subject" className={input} value={form.subject} onChange={(e) => set('subject', e.target.value)} />
      <textarea required placeholder="Message" rows={6} className={input} value={form.message} onChange={(e) => set('message', e.target.value)} />
      <button disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground disabled:opacity-60">
        <Send size={16} /> {busy ? 'Sending…' : 'Send'}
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
