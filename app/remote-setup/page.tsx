import type { Metadata } from "next";
import Link from "next/link";
import { Btn, Card } from "@/components/ui";

export const metadata: Metadata = {
  title: "Remote setup — DTGrip with your printer",
  description: "DTGrip remote setup: we install, map your printer, match the ICC profile and run a test print with you. $10 per day.",
};

const STEPS = [
  { t: "Tell us your printer", b: "Model, ink type, fabric, OS. We confirm support before you pay — if we cannot make your machine work, say so up front." },
  { t: "Book a day", b: "$10 per day, most setups finish in one session. We send a TeamViewer or AnyDesk link for the booked time." },
  { t: "We install and map", b: "DTGrip installed, printer queue created (USB or raw 9100 network port), white channel mapped, pass count set for your fabric." },
  { t: "Profile and linearization", b: "The ICC profile matched to your exact ink batch and fabric, linearized on your machine, not from a generic file." },
  { t: "Test print together", b: "A full test print on real garment material before the session closes. You keep the settings we tuned." },
];

export default function RemoteSetup() {
  return (
    <article>
      <p className="eyebrow">Remote setup</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-3xl">We configure it on your machine</h1>
      <p className="lead mt-2">
        Most DTG problems are not the software — they are the queue, the channel mapping and the profile.
        Remote setup fixes those on your machine. <span className="font-semibold text-foreground">$10 per day.</span>
      </p>

      <ol className="mt-6 steps">
        {STEPS.map((s, i) => (
          <li key={s.t} className="card step">
            <span className="step-num">{i + 1}</span>
            <span>
              <p className="card-title">{s.t}</p>
              <p className="card-body">{s.b}</p>
            </span>
          </li>
        ))}
      </ol>

      <p className="lead mt-6">
        Remote setup is not required to run DTGrip — if you are comfortable with queues and profiles, the
        license works on its own. It is worth it if your prints do not match the screen or your machine
        behaves oddly after an OS update.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Btn href="/contact" primary>Book a session</Btn>
        <Btn href="/pricing">Pricing</Btn>
      </div>
    </article>
  );
}
