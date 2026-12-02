---
title: "Color does not match the screen: ICC profiles and ink limits"
date: 2026-11-12
tags: [icc, color management, prints]
excerpt: "If prints come out dull, too blue or too red, the problem is almost always upstream of the printer: the wrong ICC profile for your ink batch."
---

# Color does not match the screen: ICC profiles and ink limits

Color inconsistency between prints is almost always a RIP/profile issue, not a hardware fault. The screen is managed by one color system; the print is produced by another. The ICC profile is the bridge, and if it does not match your exact ink batch and fabric, the bridge is wrong.

## Common symptoms

- Everything prints too blue, too red or too grey
- Colors drift between batches after changing ink brand
- Prints look dull even though the artwork is vivid

## What to check

1. **Profile matches ink + fabric.** A profile made for one ink brand does not transfer to another. If you changed ink or film supplier, recalibrate.
2. **Ink limits.** Over-saturation causes bleeding and smearing; under-limit produces grey washed color. Check per-channel density in the Color layers tab.
3. **Linearization.** Re-linearize after any major setting change — reinstalling RIP software silently resets ICC profile, ink limits, resolution, pass count and queue settings, which is why shops often get worse color after a reinstall.
4. **White underbase quality.** CMYK on a weak white layer reads dull no matter how good the profile is.

DTGrip keeps the profile, ink limits and linearization in one place so you can see what is actually applied to each job instead of guessing through driver menus.

**Related:** [supported printers](/supported-printers) · [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
