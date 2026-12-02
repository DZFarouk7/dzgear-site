"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PHOTOS } from "@/lib/photo-credits";

type Slide = { src: string; caption: string; href?: string; real?: boolean };

const SLIDES_GEN: Slide[] = [
  { src: "/site/p-head.png", caption: "Print head and dampers — where white ink clogs start", href: "/blog/white-ink-clogging" },
  { src: "/site/p-film.png", caption: "Film on the bed before the white layer", href: "/blog/white-layer-generation-modes" },
  { src: "/site/p-press.png", caption: "Heat press — print order and drying time decide the cure", href: "/blog/print-order-and-drying-time" },
  { src: "/site/p-ink.png", caption: "White ink stock: circulation, not bigger droplets", href: "/blog/dont-raise-droplet-size-to-fix-a-clog" },
  { src: "/site/p-desk.png", caption: "RIP workstation — oversized files hang the rasterizer", href: "/blog/oversized-image-files-crash" },
  { src: "/site/p-queue.png", caption: "Jobs stuck in the queue: driver and port check", href: "/blog/jobs-failing-to-send" },
  { src: "/site/p-waste.png", caption: "Waste pad saturated — counter overflow stops the run", href: "/blog/waste-ink-counter-overflow" },
  { src: "/site/p-waste.png", caption: "Waste pad saturated — counter overflow stops the run", href: "/blog/waste-ink-counter-overflow" },
];

const REAL = PHOTOS.filter((p) => p.usedFor).map((p) => ({
  src: p.file,
  caption: `Real photo: ${p.author}, ${p.license} — ${p.desc || p.title.replace("File:", "")}`,
  href: `/blog/${p.usedFor}`,
  real: true,
}));

const SLIDES = [...REAL, ...SLIDES_GEN];

export function PhotoSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduced || SLIDES.length < 2) return;
    timer.current = window.setInterval(() => setI((n) => (n + 1) % SLIDES.length), 5000);
    return () => { if (timer.current) clearInterval(timer.current); };
  }, [paused, reduced]);

  const go = (n: number) => setI(((n % SLIDES.length) + SLIDES.length) % SLIDES.length);

  return (
    <section
      className="slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="DTG and DTF shop photos"
    >
      <div className="slider-frame" role="group" aria-live="polite">
        {SLIDES.map((s, idx) => (
          <figure key={s.src} className={"slide" + (idx === i ? " active" : "")} aria-hidden={idx !== i}>
            <img src={s.src} alt={s.caption} width={1200} height={632} loading="lazy" />
            <figcaption>
              {s.real && <span className="chip" style={{ marginRight: "0.5rem" }}>real photo</span>}
              {s.href ? <Link href={s.href}>{s.caption}</Link> : <span>{s.caption}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="slider-ctrl">
        <button type="button" className="slider-arrow" onClick={() => go(i - 1)} aria-label="Previous photo">&#8249;</button>
        <div className="dots" role="tablist" aria-label="Choose photo">
          {SLIDES.map((s, idx) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={idx === i}
              aria-label={`Photo ${idx + 1}: ${s.caption}`}
              className={"dot" + (idx === i ? " on" : "")}
              onClick={() => setI(idx)}
            />
          ))}
        </div>
        <button type="button" className="slider-arrow" onClick={() => go(i + 1)} aria-label="Next photo">&#8250;</button>
      </div>
    </section>
  );
}
