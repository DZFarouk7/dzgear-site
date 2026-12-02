---
title: "Save your settings per machine, not per job"
date: 2026-11-19
tags: [workflow, settings, ink channel]
excerpt: "Print settings, ink channel maps and templates are saved and reloaded. Set them once per machine and every new image starts from the same base."
image: /blog-images/saved-settings-per-machine.svg
---

Most of the settings in the app are stored **per open image**, which is why shops reconfigure the same machine twenty times a day. The saved-name lists are what stop that.

Three places hold saved sets:

- **Color tab → Print Setting**: your cartridge configuration, ink limits, curve adjustments and ICC profile under one name. Load it with Initialize, change what you need, Save under a new name, Delete the ones you no longer use. Name them by ink batch and fabric, not by date — a name that says what it is survives longer than a memory.
- **Ink Channel Setup**: the mapping of which cartridge slot carries which ink. Saved configurations let you swap between, for example, a full colour setup and a grouped setup like CMYK plus the white cartridges, which is easier to maintain. Disabling a single white channel is done in White Channel Settings, and that state is part of how a saved setup behaves — a clogged line, a damaged cartridge, or a channel you are using for something else.
- **Templates**: shirt, rectangle and ellipse, with start X/Y, width/height, interval, steps, angle and line width, saved under names you can rename or delete. This is the difference between placing a design by eye each time and having the placement already defined.

One habit worth building: open the app **with no image loaded**, configure the printer model, port, resolutions and droplet sizes, then close. Those become the defaults applied to every job you open afterwards, so you are not re-picking the printer for each file.

Print the same artwork twice with a saved setting and with a fresh one, and the difference is not colour — it is that the fresh one silently carries different defaults.

**Related:** [supported printers](/supported-printers) · [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
