import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Remote setup — DTGrip with your printer",
  description: "DTGrip remote setup: we install, map your printer, match the ICC profile and run a test print with you. $10 per day.",
};

const STEPS = [
  { t: "Tell us your printer", b: "Model, ink type, fabric, OS. We confirm support before you pay — if we cannot make your machine work, say so up front." },
  { t: "Book a day", b: "$10 per day, most setups finish in one session. We send a TeamViewer or AnyDesk link for the booked time." },
  { t: "We install and map", b: "DTGrip installed, printer queue created (USB or raw 9100 network port), white channel mapped, pass count set for your fabric." },
  { t: "Profile + linearization", b: "The ICC profile matched to your exact ink batch and fabric, linearized on your machine, not from a generic file." },
  { t: "Test print together", b: "A full test print on real garment material before the session closes. You keep the settings we tuned." },
];

export default function RemoteSetup() {
  return (
    <article className="py-6 max-w-3xl">
      <h1 className="text-3xl font-bold">Remote setup with your printer</h1>
      <p className="mt-2 text-muted-foreground">
        Most DTG problems are not the software — they are the queue, the channel mapping and the profile.
        Remote setup is where we fix those on your machine. <span className="font-semibold text-foreground">$10 per day.</span>
      </p>
      <ol className="mt-6 space-y-3">
        {STEPS.map((s, i) => (
          <li key={s.t} className="rounded-lg border border-border bg-card p-4">
            <p className="font-semibold">{i + 1}. {s.t}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.b}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-muted-foreground">
        Remote setup is not required to run DTGrip — if you are comfortable with queues and profiles, the
        license works on its own. It is worth it if your prints do not match the screen or your machine
        behaves oddly after an OS update. <Link href="/contact" className="text-primary">Book a session</Link>.
      </p>
    </article>
  );
}
