---
title: "Dongles, driver conflicts and Windows updates"
date: 2026-11-18
tags: [license, drivers, windows]
excerpt: "License-key failures and post-update breakage are the two most common causes of RIP software that suddenly stops working — and most of it is avoidable."
---

# Dongles, driver conflicts and Windows updates

Two failure patterns repeat across DTG RIP software: the license key is not detected, and the software
breaks after an OS update. They are usually not the same problem, so treat them separately.

## License key not detected

If the software refuses to launch with a "cannot find key lock" style error, the license hardware or the
activation is not present on that machine. Before blaming the install:

- Confirm the license is registered to the machine you are on
- If a USB dongle is part of the license, plug it into a direct motherboard port, not a hub — hub ports
  are the usual cause of intermittent detection
- Do not use cracked or bundled copies. Software that arrives pre-installed with a printer from a reseller
  is frequently non-genuine, unstable, and flagged by antivirus — and it cannot be updated

## After a Windows update

Driver conflicts are common every time Microsoft updates the OS. The RIP uses the printer drivers already
in Windows, so when the vendor's driver support lags, the RIP breaks even though nothing in the RIP
changed.

- Install the full printer driver from the manufacturer, not the generic driver Windows picks
- Check the pass count, media profile and channel mapping after the update — they are often reset silently
- On macOS, network printing must be set to the raw port (9100); a shared queue drops job data
- Recheck the queue after each OS update, not just after a reinstall

## Practical rule

Freeze the working configuration before updating anything: save the print setting, note the profile and
the channel mapping, and print the same test design. If a change fixes the problem, you know which change
fixed it — that is the difference between a shop that troubleshoots and a shop that guesses.

**Related:** [supported printers](/supported-printers) · [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
