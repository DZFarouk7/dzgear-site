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
  { q: "Which printers does DTGrip support?", a: "DTGrip supports Epson-based DTG machines and converted printers over USB or the raw network print port (9100). The current driver set covers EcoTank L800/L805, L1800, ET-8500 and ET-8550, Stylus Photo 1390, 1400, XP-15000, R1900 through R3000, Stylus Pro 3000 to 7900, and SureColor P400 to P6000. Support is decided by the exact model and driver, not the brand — some off-list models work on a neighbouring model's driver by disabling the unused channel, but that is not guaranteed. Send us the exact model before paying; if we cannot support it, we say so before any payment, and the fee is refunded after a session if the machine turns out unsupported." },
  { q: "Does it work on both Windows and macOS?", a: "Yes. One license covers both. Native builds, not a Windows emulator. Note that macOS network printing must use the raw printing port (9100), and you must pick one color-management layer (macOS or the RIP, not both)." },
  { q: "Is there a trial?", a: "Yes — a limited trial is available through the contact page. It runs a small number of jobs so you can verify your printer is supported and the queue works before paying." },
  { q: "Do I need ICC profiles?", a: "You need the right profile for your specific ink batch and fabric. We supply the base profiles for supported printers, and support includes matching and linearizing the profile on your machine." },
  { q: "Do you set it up for me?", a: "Email support is free with the license: send the exact printer model, ink brand, fabric and the error, and we work it with you. Hands-on remote work on your machine — install, printer mapping, ICC profile for your ink batch, white channel mapping, pass count, and troubleshooting a machine that prints badly — is a service at $50 per hour, minimum one hour, then 15-minute blocks, billed only for time actually worked. If the fault turns out to be mechanical we say so at once and do not charge that hour. Details and pre-session requirements on the remote setup page." },
  { q: "Can I move my license to another computer?", a: "Yes, between your own machines. Deauthorize the old machine through the contact page and we release the license. Transfers to a different business are not allowed." },
  { q: "Why does my white ink keep clogging?", a: "White ink is titanium dioxide, which is heavier than CMYK pigment and settles out of suspension whenever the printer sits idle — overnight is enough. The settled pigment hardens in the nozzle plate. The fix is a routine, not a cleaning cycle: circulate or shake white before every session, run the nozzle check from the RIP (it is tied to the channel mapping you print with), keep the printer active with a small end-of-day test print, and use DTG-specific white ink rather than generic inkjet white. Full breakdown in the white ink article on the blog." },
  { q: "What is a waste ink counter and when do I need a reset?", a: "The printer counts ink sent to the waste pad and enters service mode when the counter hits the limit, even if the pad is fine. DTGrip reads status and counters directly over the control channel. Some models require a service key for reset, which is sold separately." },
  { q: "What ink limit should I start from?", a: "Start at 15-20% ink limit at 1440x1440, or 25-30% at 2880x1440, as a floor — those are the values in the manual for standard DTG output. Set white higher than colour so the underbase stays dense on dark garments, then change one channel at a time and print a test strip. Going above those ranges is what causes pooling, colour bleed on DTF film, and longer drying time. Fix the ink limit before touching DPI: density comes from the limit, not the resolution. Save the setting per machine so the next job starts from the same values." },
  { q: "Will a higher DPI give a better print?", a: "No. DPI does not add detail — it adds passes per row, so the job takes longer and the head spends more time under the platen. Density and saturation come from the ink limit, not from resolution. Use the DPI closest to your artwork size (the manual lists 1440x1440 as the normal DTG setting), fix thin colour on the ink limit panel, and only change pass count when the fabric needs it. Unidirectional printing gives slightly better quality for slightly more time — that is the setting that actually shows on textured fabric." },
  { q: "Does the software need a USB key during printing?", a: "The licence runs from a key that has to stay present for the whole session — pulling it mid-job is a common cause of a job failing at the print step. If we activate without a physical key, that is stated in writing before payment." },
  { q: "Do I need a RIP if the printer already has a driver?", a: "The driver sends the artwork with fixed defaults, so you cannot control per-channel ink density, linearization or the white layer. A RIP rasterizes each channel separately at the DPI you choose, which is where banding, missing white and colour drift get fixed. If you only print simple files on one machine, the driver is enough; the moment you need repeatable colour across inks and fabrics, you need the RIP." },
  { q: "Can one setting print DTG, DTF film and UV?", a: "Not the same way. Feeding must be Sheet for garment and UV work, Roll only for film and paper, and the wave/dot pattern that applies to UV heads is usually a DX5-head setting. Layout templates are separate too: shirt template for DTG, rectangle for DTF and UV panels, ellipse for rounded prints. Save one setting set per material instead of trying to run everything from a single profile." },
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
