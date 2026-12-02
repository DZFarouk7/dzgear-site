---
title: "Do not raise droplet size to chase a clog"
date: 2026-11-20
tags: [maintenance, print head, droplet size]
excerpt: "Medium+Large or Large droplets can hide a blocked nozzle for a while, but prolonged use on a partly clogged head is how shops end up with a dead print head."
image: /blog-images/dont-raise-droplet-size-to-fix-a-clog.svg
---

The droplet size settings — Mix, Small, Medium, Large, Medium+Large, Small+Medium — exist to control detail, not to compensate for a faulty head. Large droplets are legitimately correct for the white layer in some setups, because white ink is denser than colour and may not jet properly at small sizes. That is a normal reason to use them.

Using large droplets **because a nozzle is blocked** is the bad version of the same setting. It fires the good nozzles harder to cover for the dead ones, and with continued use that is how a partial clog becomes head damage. The correct order is:

1. **Nozzle check** (File menu, F11) before any production run — you cannot decide anything about droplet size until you know which nozzles are alive.
2. **Head cleaning** (F12) if the check shows gaps.
3. **Manual flush with warm print head cleaning solution** when cleaning cycles stop recovering nozzles. That is what physically clears blockages; a larger droplet only hides them.
4. Then choose droplet size for quality: **Mix** or **Small + Medium** for colour keeps the most detail; large is where white coverage or low-detail artwork needs it.

Detail and droplet size trade against each other directly: the bigger the droplet, the less fine detail survives, so photo work suffers first. If a shop is running Large on colour to get around a clog, the print quality loss and the head risk are both real, and neither is fixed by the setting.

**Related:** [supported printers](/supported-printers) · [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
