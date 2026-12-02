---
title: "Banding and missing nozzles: hardware fault or RIP setting?"
date: 2026-11-16
tags: [banding, nozzle check, settings]
excerpt: "Most banding is light clogging plus the wrong pass count. Learn how to tell the difference before you start cleaning the head."
---

# Banding and missing nozzles: hardware fault or RIP setting?

Vertical stripes or faint lines in a print usually mean one of two things, and the fix depends on which.

## First, prove it is hardware

Run a nozzle check. If any nozzle is missing on the check pattern, you have a physical problem: clean the head, run 2–3 cycles, recheck. No amount of setting changes will unclog a blocked nozzle.

If the nozzle check is perfectly clean but prints still band, the problem is settings, not hardware:

- **Pass count too low.** Fewer passes means fewer chances to cover a line. Raise the pass count in the RIP quality settings — this lays more ink per line and hides minor dropout.
- **Head height / media flatness.** If the platen is not flat or the head gap is wrong, the head strikes or drifts and produces banding that looks like a clog.
- **Drying too fast at high speed.** Printing at maximum speed with a low dryer temperature smears edges and looks like banding.

## The order we recommend

1. Nozzle check → clean if anything is missing
2. Increase pass count one step
3. Slow the print speed, raise dryer temperature
4. Re-check head height and platen flatness

In DTGrip the nozzle check is under the **Printer** tab, and pass count is in **Job settings**. Change one variable at a time and print the same test — shops that change three settings at once never learn which one fixed it.

**Related:** [supported printers](/supported-printers) · [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
