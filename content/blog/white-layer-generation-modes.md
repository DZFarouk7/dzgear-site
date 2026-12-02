---
title: "White layer modes, and which one you actually want"
date: 2026-11-22
tags: [white ink, underbase, black handling]
excerpt: "Fill all area, white under every colored pixel, gradient white, spot color TIFF — each builds a different mask. Picking the wrong one is why prints get a white halo or a weak underbase."
image: /blog-images/white-layer-generation-modes.svg
---

The White tab is not just "how much white". It decides **where** white exists, and that choice changes the print more than any ink limit.

**Fill all area** — white across the full size of the image. Simple, safe, uses more ink, and it lays white where the artwork has nothing. Good for solid coverage on dark garments when you do not care about ink usage.

**100% white under any colored pixel** — a white pixel wherever a colour pixel exists. This is the normal DTG underbase: white only where colour needs backing, so no white on empty areas.

**Gradient white under any colored pixel** — gradient output per coloured pixel, controlled by the white ink curve. It applies the gradient to shades of black and gray, with a white mask for everything else. Use it when you want a softer edge or a lighter underbase on lighter artwork.

**White gradient (negative / positive)** — negative makes dark areas white and white areas black; positive is the reverse, with other colours landing as gray. These are for deliberate white-ink artwork, not for normal printing.

**Spot color (TIFF RGB)** — builds a white mask from any non-transparent pixel in a TIFF in the RGB colour space. This is the route when the artwork arrives with an explicit spot/alpha channel.

Two settings people forget are attached to the same problem:

- **Black handling and black detect threshold** — remove black from the print for black garments (real ink savings), but a threshold set too low starts removing other dark hues with it.
- **White layer offset** — pulls the outer edge of the white layer inward, up to 20 pixels per side, so white does not extend past colour. This is the fix for a **white halo** outlining the artwork.

If your print has a white outline around the design, you are not fighting ink — you are fighting the offset setting. If your dark-garment prints look weak, you are in the wrong generation mode, not the wrong ink limit.

**Related:** [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
