import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, pageMeta } from "@/components/seo";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "FAQ", url: "/faq" }];

export const metadata = pageMeta(
  "FAQ — DTGrip",
  "DTGrip FAQ: license price, remote setup at $50/hour, printers supported, white ink control, ICC profiles, Windows and macOS, free email support, refunds.",
  "/faq",
);

const FAQS = [
  { q: "What exactly does DTGrip do that a printer driver does not?", a: "A printer driver flattens your artwork and sends it with fixed defaults. DTGrip rasterizes each color channel separately so you control ink limits, per-channel density, linearization, pass count and the white underbase. That is where shop-grade color comes from." },
  { q: "Which printers does DTGrip support?", a: "Most DTG machines using standard Epson-style print protocols over USB or network, plus converted printers. Support depends on model, not brand, so send us your exact model on the contact page before buying — if we cannot support it, we tell you before payment." },
  { q: "Does it work on both Windows and macOS?", a: "Yes. One license covers both. Native builds, not a Windows emulator. Note that macOS network printing must use the raw printing port (9100), and you must pick one color-management layer (macOS or the RIP, not both)." },
  { q: "Is there a trial?", a: "Yes — a limited trial is available through the contact page. It runs a small number of jobs so you can verify your printer is supported and the queue works before paying." },
  { q: "Do I need ICC profiles?", a: "You need the right profile for your specific ink batch and fabric. We supply the base profiles for supported printers, and support includes matching and linearizing the profile on your machine." },
  { q: "Do you set it up for me?", a: "Email support with the license is free. Hands-on work on your machine — install, printer mapping, profile, white channel, troubleshooting a machine that prints badly — is a remote service at $50/hour, minimum one hour, billed only for time actually worked. See /remote-setup." },
  { q: "Can I move my license to another computer?", a: "Yes, between your own machines. Deauthorize the old machine through the contact page and we release the license. Transfers to a different business are not allowed." },
  { q: "Why does my white ink keep clogging?", a: "White pigment is heavier and settles when the printer sits idle. Daily circulation, a nozzle check before every session, and a small end-of-day test print prevent most clogs. See our white ink article in the blog." },
  { q: "What is a waste ink counter and when do I need a reset?", a: "The printer counts ink sent to the waste pad and enters service mode when the counter hits the limit, even if the pad is fine. DTGrip reads status and counters directly over the control channel. Some models require a service key for reset, which is sold separately." },
  { q: "What ink limit should I start from?", a: "About 15-20% at 1440x1440 and 25-30% at 2880x1440 as a floor, with white set higher than colour so the underbase stays dense. Adjust one channel at a time; going above these is what causes pooling and colour bleed on DTF and UV." },
  { q: "Will a higher DPI give a better print?", a: "No. Higher resolution does not add detail — it adds passes per row, so the job takes longer. Density comes from the ink limit. Use the DPI closest to your artwork and fix thin prints on the ink limit panel." },
  { q: "Does the software need a USB key during printing?", a: "The licence runs from a key that has to stay present for the whole session — pulling it mid-job is a common cause of a job failing at the print step. If we activate without a physical key, that is stated in writing before payment." },
  { q: "Refunds?", a: "If we cannot make your printer work after a remote session, the license is refunded. No refund after successful setup — that is why we verify your model before payment." },
];

export default function FAQ() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <header className="page-head mt-3">
        <p className="eyebrow">FAQ</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">Frequently asked questions</h1>
        <p className="lead mt-2">{FAQS.length} answers, no filler. If your question is not here, the contact page answers it within a business day.</p>
      </header>

      <div className="mt-6 grid gap-3">
        {FAQS.map((f, i) => (
          <div key={f.q} id={`q${i}`} className="card">
            <p className="card-title">{f.q}</p>
            <p className="card-body">{f.a}</p>
          </div>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </article>
  );
}
