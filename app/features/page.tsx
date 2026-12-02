import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, pageMeta } from "@/components/seo";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "DTGrip features", url: "/features" }];

export const metadata = pageMeta(
  "DTGrip features — what the software controls",
  "DTGrip feature list: print settings, ink channel mapping, per-channel ink limits, tone curve, ICC profiles, white ink control, layout and printer tabs.",
  "/features",
);

const FEATURES = [
  { t: "Print settings you can save", b: "A named print setting per machine, with initialize / save / delete. Set it once for your ink and fabric, then reuse it — this is what keeps color consistent between batches." },
  { t: "Ink channel mapping", b: "Tell the software which cartridge holds which ink. Custom channel setup means a channel can be reassigned, which is how shops keep printing when a nozzle is dead." },
  { t: "Per-channel ink limit (1–100%)", b: "C, M, Y, K and white each get their own limit. Over-limit smears, bleeds and clogs; under-limit reads grey. Plain drivers give you one global setting — this gives you the real control." },
  { t: "Tone curve, brightness and contrast", b: "Curve control per channel plus brightness and contrast fields, so gradients and shadows come out printable rather than flat." },
  { t: "ICC profile handling", b: "Load the profile that matches your exact ink batch and fabric, and switch it off when you want the artwork to pass through uncorrected. Profiles can be built for your own setup." },
  { t: "White ink panel", b: "Density, underbase behaviour and circulation control in its own tab — white is the channel that causes most DTG problems, so it is handled separately from color." },
  { t: "Printer tab and layout", b: "Queue, pass count, platen height, nozzle check and cleaning cycles from inside the app, plus cm ruler layout with the selection box showing the actual print area." },
  { t: "White layer generation modes", b: "Fill all area, white under every coloured pixel, gradient white, negative/positive gradient, or a spot-colour mask from a TIFF. Which one you pick decides where white exists — that is the real cause of weak underbases and white halos." },
  { t: "Nozzle check and head cleaning in the app", b: "F11 prints a nozzle check, F12 runs a head cleaning. Every droplet and pass decision is pointless before you know which nozzles are alive, so these two are the first thing a session does." },
  { t: "Repeat, pattern and templates", b: "Repeat X/Y with Distribute or Spacing tiles an image across the sheet, with an even-number rotate-180 pattern option. Saved templates — shirt for DTG, rectangle for DTF/UV, ellipse for round objects — keep placement the same job to job." },
  { t: "Print dialog control", b: "Print colour first or white + colour in a single pass, drying time per head pass, tumbler (fewer nozzles for finer lines, at the cost of time) and copies. It shows the live limits, channels and profile before the job goes out." },
  { t: "Droplet size, speed and feed", b: "Per-channel droplet sizes (mix, small, medium, large and combinations), bidirectional or single-direction printing, sheet feed for DTG and UV, roll feed for film and paper, and the wave setting that reduces banding on UV heads." },
  { t: "Windows and macOS", b: "Native builds for both. If your design work happens on a Mac, this is the reason not to rent a Windows box just for rasterizing." },
];

export default function Features() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <header className="page-head mt-3">
        <p className="eyebrow">Features</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">What DTGrip controls</h1>
        <p className="lead mt-2">
        Every item below is an actual panel in the application, taken from the official DTGRIP V10.3 user
        manual — not marketing language. Full walkthrough on the{" "}
        <Link href="/guide" className="text-primary">usage guide</Link>, live on the{" "}
        <Link href="/software-simulator" className="text-primary">interactive page</Link>.
      </p>
      </header>

      <div className="card-grid mt-6" style={{ ["--min" as string]: "300px" }}>
        {FEATURES.map((f) => (
          <div key={f.t} className="card">
            <p className="card-title">{f.t}</p>
            <p className="card-body">{f.b}</p>
          </div>
        ))}
      </div>

      <p className="lead mt-6">
        Not every feature is available for every printer — support depends on the model. Check the{" "}
        <Link href="/supported-printers" className="text-primary">supported printers page</Link> before paying.
      </p>
    </article>
  );
}
