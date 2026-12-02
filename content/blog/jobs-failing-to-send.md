---
title: "Jobs fail to send: queue, driver and communication errors"
date: 2026-11-08
tags: [errors, queue, drivers]
excerpt: "Corrupted print jobs, missing white layer, or jobs that never reach the printer are usually queue or channel-mapping problems — cleaning the head will not fix them."
---

# Jobs fail to send: queue, driver and communication errors

When a job errors out or prints without a white layer, the software side is often blamed for a hardware problem, or vice versa. The distinction matters because software cannot unclog a blocked printhead — and cleaning the head will not fix a misconfigured queue.

## Software-side causes

- Wrong printer configuration or queue configuration in the RIP
- White channel mapped to the wrong channel
- Corrupted design file — convert artwork to PNG/TIFF at 300 DPI minimum before importing
- Driver conflict after a Windows update; the RIP and the printer driver must both support the current OS
- Permissions and display scaling problems on Windows that stop the app from launching or rendering previews
- Network printing on macOS needs the correct port (raw 9100) — a shared printer queue can silently drop job data

## Fast recovery order

1. Restart both the RIP software and the printer — this clears cached errors from long sessions
2. Verify the ICC profile matches ink and garment
3. Re-import the artwork as a clean 300 DPI file
4. Update firmware and drivers — vendors release patches for known RIP-to-printer communication bugs
5. Test print a simple pattern before returning to production

If none of that fixes it, send us the job file and the exact error text through the contact page — most cases are a queue setting we can walk you through remotely.

**Related:** [supported printers](/supported-printers) · [features](/features) · [usage guide](/guide) · [remote setup, $50/hour](/remote-setup) · [pricing — $150 license](/pricing)
