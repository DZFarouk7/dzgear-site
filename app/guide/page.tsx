import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb, pageMeta } from "@/components/seo";

const CRUMBS = [{ name: "Home", url: "/" }, { name: "Usage guide", url: "/guide" }];

export const metadata = pageMeta(
  "DTGrip usage guide — menus, tabs and shortcuts",
  "DZGear — DTGrip RIP software for DTG and DTF shops.",
  "/guide",
);

const SECTIONS = [
  { h: "The four settings tabs", p: "Everything meaningful happens in the settings panel: Layout (placement, paper size, repeat, pattern), Printer (driver, port, resolutions, feeding, speed, droplet size), Color (print setting, ink channel map, ink limits, curves, ICC) and White (layer generation, black handling, white channels, layer offset). Settings apply per open image.", link: "/features" },
  { h: "File menu and shortcuts", p: "Open (Alt+O) takes EPS, PS, PDF, BMP, TIFF, JPG, PNG and PSD; multiple images open at once and appear as thumbnails at the bottom. Reload is F5, nozzle check F11, head cleaning F12, print F10, reload printer port Ctrl+R. Edit (Alt+E) handles alignment, rotate and mirror; View (Alt+V) handles the status bar, grid, snap-to-grid, guidelines and templates.", link: "/blog/oversized-image-files-crash" },
  { h: "Layout: placement and repeat", p: "Paper size is the setting that breaks everything else — if the page or platen size is wrong, position and size adjustments cannot be correct. Output Position X/Y sets the start point, Output Size sets the printed dimensions, Scale with Equal Proportion TRUE keeps aspect, and Repeat X/Y with Distribute or Spacing builds a pattern across the sheet. Pattern can tile normally or rotate 180 degrees on even rows.", link: "/blog/saved-settings-per-machine" },
  { h: "Printer: resolution, feeding, droplet size", p: "White and colour resolutions are set separately. Higher DPI does not add detail — it adds passes, so it costs time. Density comes from ink limits (roughly 15-20% at 1440x1440, 25-30% at 2880x1440 as a floor). Feeding is Sheet for DTG and UV; Roll is only for film and paper. Speed is bidirectional or one direction, where unidirectional gives slightly better quality for more time. Wave applies to UV and reduces banding, most often on DX5 heads.", link: "/blog/ink-limit-vs-dpi" },
  { h: "Color: ink channels, limits, curves, ICC", p: "Ink channel setup assigns any colour to any cartridge slot. Ink limit is per channel or universal. Curves are per channel, and applying one curve to every channel produces the wrong result if you only wanted to push one colour. ICC intents: Perceptual for photographic work, Relative Colorimetric for out-of-gamut colours, Saturation to hold vibrancy. Your printer CMYK gamut is smaller than your screen sRGB — that gap is what profiles exist for.", link: "/blog/icc-profiles-color-mismatch" },
  { h: "White: generation mode, black handling, offset", p: "Choose where white exists: fill all area, white under any coloured pixel, gradient white, or a spot-colour mask from a TIFF. Black handling removes black from the print using the detect threshold — real ink savings on black garments, but too low a threshold eats other dark colours. White layer offset pulls the white edge inward up to 20 pixels per side, which is the fix for a white halo around the artwork.", link: "/blog/white-layer-generation-modes" },
  { h: "Templates", p: "Shirt for DTG, rectangle for DTF and UV, ellipse for round objects. Start X/Y, width/height, interval X/Y, steps, angle in 90 degree increments and line width, all in the unit you set under File then Unit. Saved template sets can be loaded, renamed and deleted.", link: "/software-simulator" },
];

export default function GuidePage() {
  return (
    <article>
      <Breadcrumb items={CRUMBS} />
      <header className="page-head mt-3">
        <p className="eyebrow">Usage guide</p>
        <h1 className="mt-2 text-2xl font-bold sm:text-3xl">How the interface works</h1>
        <p className="lead mt-2">
        A working summary for shop use, following the official DTGRIP V10.3 user manual. DTGRIP is a
        registered trademark of Acrorip; DZGear is a reseller and support service. The same layout is
        playable on the <Link href="/software-simulator" className="text-primary">interactive page</Link>.
      </p>
      </header>

      <nav className="toc mt-5" aria-label="Guide sections">
        {SECTIONS.map((s, i) => (
          <a key={s.h} href={`#s${i}`} className="chip">{i + 1}. {s.h}</a>
        ))}
      </nav>

      <div className="mt-5 grid gap-3">
        {SECTIONS.map((s, i) => (
          <div key={s.h} id={`s${i}`} className="card">
            <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
            <p className="card-title mt-1">{s.h}</p>
            <p className="card-body">{s.p}</p>
            <p className="mt-3 text-sm"><Link href={s.link} className="text-primary font-semibold">Related article &rarr;</Link></p>
          </div>
        ))}
      </div>

      <div className="mt-6 card">
        <p className="card-title">Before a production run</p>
        <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
          <li>Nozzle check first (F11); head cleaning only if the check shows gaps (F12).</li>
          <li>Confirm the paper or platen size matches the physical media.</li>
          <li>Load the saved print setting for the ink batch you are actually using.</li>
          <li>Read the print dialog before printing — it shows the live limits, channels and profile.</li>
          <li>Keep the license key present for the whole session.</li>
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">
          Getting this configured on your machine is part of{" "}
          <Link href="/contact" className="text-primary">contact us</Link> and we set it up with you on your machine, included with the license.
        </p>
      </div>
    </article>
  );
}
