---
title: "“Command error – white empty”: the fix that actually works"
date: 2026-11-22
tags: [errors, white ink, queue]
excerpt: "The most common DTG RIP error. It is usually a copies setting or a missing white channel in setup — not a hardware fault."
---

# “Command error – white empty”: the fix that actually works

This is the error shops hit most often, and it is almost always a settings problem, not a broken printer.

## Check the copies first

- Image uses white **and** color: set White copies = 1 and Color copies = 1
- Image uses only white: set White copies = 1
- If those are already correct, confirm a white channel exists in the setup. Without a white channel
  defined in the Color tab, the print dialog does not even offer white — the job cannot build an underbase.

## If it persists

A Windows update can leave a virtual error in the queue. The known clean recovery:

1. Uninstall the software
2. Delete the installation folder manually (it is not removed by the uninstaller)
3. Reinstall, then re-check the channel mapping

Be careful here: reinstalling resets ICC profile, ink limits, resolution, pass count, colour management,
queue settings, media profile and channel configuration. Note your settings before you reinstall, or you
will spend the next hour chasing a color change you caused yourself.

## Why this happens at all

A RIP cannot unclog a physical nozzle, and cleaning a printhead will not correct a misconfigured queue.
Half of the time spent on this error is wasted because shops assume it is hardware. Confirm the software
side first: channel mapping, copies, and the queue. Then, and only then, run a nozzle check.

**Related:** [supported printers](/supported-printers) · [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
