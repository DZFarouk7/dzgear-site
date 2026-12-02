---
title: "Waste ink counter overflow: what it is and why shops get stuck"
date: 2026-11-04
tags: [waste ink, counter, service mode]
excerpt: "DTG printers count waste ink internally and stop printing when the counter hits the limit. The pad is usually fine long before the counter says it is."
---

# Waste ink counter overflow: what it is and why shops get stuck

Every DTG printer tracks how much ink has been sent to the waste pad. When that counter reaches the manufacturer limit, the printer goes into service mode and refuses to print — even if the physical pad is nowhere near full.

This is one of the most common "my printer stopped working" calls we get, and it is not a fault. The counter is a maintenance estimate, not a measurement.

## What to do

1. **Read the status first.** Confirm the counter value and any fatal codes before doing anything. The status report tells you whether it is a real overflow or a code stuck in service mode.
2. **Reset the counter**, then physically inspect the pad. A reset on a genuinely full pad just delays the ink leak — replace the pad if it is saturated.
3. **Reduce waste generation**: fewer unnecessary cleaning cycles, correct ink limits, proper nozzle check routine. Most waste comes from over-cleaning, not printing.

DTGrip reads printer status, fatal codes and waste-ink counters directly over the printer's standard control channel (USB or network), and resets counters from inside the app. On some models this requires a service key; where the model needs one, we tell you before the session starts — see the pricing page.

**Related:** [supported printers](/supported-printers) · [features](/features) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
