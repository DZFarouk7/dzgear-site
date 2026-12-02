---
title: "Print order, drying time and the tumbler setting"
date: 2026-11-21
tags: [print dialog, white ink, print quality]
excerpt: "Color first or white + color single pass changes the result, not just the time. What the print dialog actually controls before the job goes out."
image: /blog-images/print-order-and-drying-time.svg
---

Before a job leaves, the print dialog holds the last set of decisions that affect the print itself — printer, port, ink limit, page margins, white channels, and copies. Three of them get misused most often.

**Print order.** `Print Color First` lays colour before white. `White + Color` prints both in a single pass, which matters because a single pass does not let a layer dry between passes. On fabric and film, the order decides whether colour sits on top of a cured underbase or lands into a still-wet white layer. If your whites are muddying the colour above them, that is usually the print order rather than the ink.

**Drying time per print head pass.** Measured in tenths of a second. On machines that expose it, a short delay lets each row settle before the next pass lands on it — the trade is time, and the benefit is less ink migration. On many newer models the option is not available at all, so if you cannot find it, that is expected, not a bug. Note the delay between passes is short, so the longest wait does not add much total time.

**Tumbler.** Fewer nozzles used for black and colour channels. Lower nozzle counts give cleaner narrow lines and fine vector detail — that is why graphics and text look better with a lower tumbler — but it prints slower. It is a quality-versus-throughput switch, not a fix for a clogged head.

**Set copies** is the number of times the job runs, minimum 1. It is not the same as the copies you may have set for the white and colour groups separately; a batch job that printed the wrong number of shirts is normally a mix-up between these two.

Useful habit: read the print dialog before clicking print. It shows exactly which ink limits, which white channels and which profile are live for that job, so you catch a wrong setting before it wastes a garment.

**Related:** [supported printers](/supported-printers) · [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
