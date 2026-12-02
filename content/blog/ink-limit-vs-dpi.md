---
title: "Ink limit vs DPI: set them in the right order"
date: 2026-11-24
tags: [color, ink limit, dpi]
excerpt: "DPI does not add detail and does not add ink. Density comes from the ink limit. The order you change them in decides whether the print reads dull or over-saturated."
image: /blog-images/ink-limit-vs-dpi.svg
---

The manual and the shop floor agree on this: raising resolution does not make a print sharper. It makes the printer make **more passes per row**, so it takes longer for the same detail. The thing that actually controls how dense the ink layer is, is the **Ink Limit** on the Color tab — the control other RIPs call "ink choke".

Work in this order:

1. **Set the resolution for the layer** (Color and White are separate settings). Pick the DPI closest to the DPI of your artwork, not the highest number available.
2. **Then set the ink limit** at the resolution you picked. The published starting points are roughly **15–20% at 1440×1440** and **25–30% at 2880×1440**. Treat those as floors, not targets: they are the lowest values that still lay down a usable layer.
3. **Keep white above color.** White is the backing on dark garments, and it generally needs a higher limit than the colour channels to stay opaque.
4. **Print one test, look at it, then adjust one channel at a time** — not all channels at once. Applying a curve to every channel when you only wanted to push red will shift everything else.

Two failures that come from getting the order wrong:

- **Dull, grey-looking prints** — ink limit below the floor for that resolution. The head is laying dots, but not enough ink per dot.
- **Pooling and colour bleed on DTF and UV** — too much ink. As volume rises on the surface, ink migrates inside the print, colours blend, and the white layer starts mixing with the colour layer underneath. That is why the manual recommends the lowest values that still give a dense layer.

If a print looks thin and you "fix" it by jumping to the highest DPI, you have bought print time, not density. Fix it on the ink limit panel instead, and re-check the limit every time you change resolution — that is the link most shops miss.

**Related:** [supported printers](/supported-printers) · [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
