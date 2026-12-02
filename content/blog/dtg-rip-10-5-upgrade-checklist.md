---
title: "DTG RIP 10.5: the checklist before you print again"
date: "2026-12-02"
tags: [dtg rip 10.5, upgrade, epson, settings]
excerpt: "After a version change the settings that carried over are not the settings that work. Ten checks that catch most post-upgrade failures in DTG RIP 10.5."
image: "/opengraph/dtg-rip-10-5-upgrade-checklist.png"
---

# DTG RIP 10.5: the checklist before you print again

A version change does not only add features. It changes which driver the RIP talks to, which profile it loads, and
which saved settings survive the upgrade. Work through these in order before running a real job.

## 1. Confirm the version you are actually on

The window title shows the build. "10.5" on a shortcut and a different build in the title are not the same thing,
and the settings file is version-sensitive. Write the real number down before calling it a bug.

## 2. Reload the printer port

Ctrl+R re-reads the port. On a network machine the raw port is 9100 — an upgrade often keeps the old USB pairing
while the queue now points at the IP. F5 reloads the job list.

## 3. Driver pairing, not just the model name

Pick the driver the model actually uses, not a close relative. A shared driver can print, but channel counts and ink
limits differ, and the wrong pairing is how heads get damaged
([dongle and driver conflicts](/blog/dongle-driver-conflicts)).

## 4. ICC profile for the current ink batch

Reload the profile for the ink you are printing with today, and choose the intent deliberately — perceptual, relative
colorimetric or saturation. A profile carried over from last year&apos;s ink is a colour mismatch, not a printer fault
([ICC profiles](/blog/icc-profiles-color-mismatch)).

## 5. Ink limits per channel

Stay at the manual floor: about 15–20 % at 1440×1440, 25–30 % at 2880×1440. Higher DPI adds passes, not detail.
White needs its own limit — do not fix a clog by raising droplet size
([droplet size](/blog/dont-raise-droplet-size-to-fix-a-clog)).

## 6. White layer mode and offset

Generation mode, density, circulation and the white offset (up to 20 px) are per-machine values. Save them per machine
([saved settings](/blog/saved-settings-per-machine)), because two printers of the same model often need different numbers.

## 7. Nozzle check first, then a test strip

F11 nozzle check, F12 cleaning only if the check shows a broken line. Then one small test print with white underbase
before the customer job ([banding](/blog/banding-nozzle-check)).

## 8. Print order and drying time

Print order and drying time shift when the white mode changes — a film that looked fine in the old version smears in
the new one ([print order and drying](/blog/print-order-and-drying-time)).

## 9. Waste counter

Check the waste pad counter after the first long run; an overflow stops the job mid-print
([waste ink counter](/blog/waste-ink-counter-overflow)).

## 10. Send the settings, not just a screenshot of the error

Version number, model, ink, fabric, operating system and connection — that is what makes a remote session short.
[Book one](/remote-setup) at $50/hour, minimum one hour, then 15-minute blocks; email support is free with the license.
