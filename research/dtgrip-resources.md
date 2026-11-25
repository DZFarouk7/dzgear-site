# DTGrip — collected online resources (2026-11-25)

Research base for site content. All claims below trace to a cited source; site pages only state what
these sources support.

## Naming flag (boss needs to know)
**DTGRIP® is a registered trademark of Acrorip** (acrorip.com footer: "Acrorip.com ® | DTGRIP ® | DTFRIP ®").
Acrorip V10 is sold as "DTGRIP". So the product name on dzgear.com sits on top of an existing trademark —
check with boss before any public marketing, since it affects SEO (searches for "DTGrip" surface Acrorip)
and legal exposure. Sources:
- https://acrorip.com/where-to-buy.php
- https://acrorip.com/features.php

## What the software family does (source: acrorip.com/features.php, dtfbuild.com article)
- Rasterizes per color channel; ICC profiles and ink limits
- Custom channel settings from V10.5 onward — channels are not fixed
- Channel substitution: a clogged CMYK nozzle can be worked around by reusing a white channel with a
  different ink (e.g. yellow clogged → use a white channel with yellow ink, close the original channel)
- One-pass white + color printing (no second pass needed on dark garments)
- Faster load times vs older versions; multi-image handling in V11 only
- RIP BOOST speed setting for Epson L1800 (30–40%)
- Roll feeding on L1800 / P400 / P600 / P800
- WAVE feature (UV, Epson heads) reduces banding via wider spray
- Paper cut function on Stylus Pro 4800/4880/4900/P5000/7800/7880
- Licensing model: USB security dongle, transferable across more than one computer; V9 and older are
  unsupported; V10 (DTGRIP) gets only bug-fix/minor updates, new features and new printers go to V11

## UI as observed in boss's screenshot (DTG RIP Ver 10.5.2)
Title bar with open file path; menu bar File/Edit/Language/View Help; left checkerboard preview +
Image Information (Image Size, Resolution, Mode, File Size, Original Size); cm rulers with dashed
selection box and 8 handles; filmstrip of open files; right Color Management panel:
Print Setting (dropdown + Initialize / Save… / Delete…), Ink Channel (dropdown, e.g. YKLcLmMC, Setup…),
Ink Limit (1–100 per channel, white on its own row), tone curve grid, Input/Output/Brightness/Contrast,
ICC Profile (OFF); bottom tab bar Layout / Printer / Color / White + status "Ready".
Mirrored in `components/simulator.tsx`.

## Known issues gathered from the vendor forum + shop troubleshooting
1. **"Command error – white empty"** — set White copies = 1 / Color copies = 1 depending on whether the
   image uses white; if it persists, a Windows update caused a virtual error: uninstall DTGRIP, delete
   the C:\DTGRIP folder, reinstall. Also check that a white channel exists in COLOR → SETUP; without a
   white channel in setup, the print dialog does not even offer white.
   Source: https://www.acrorip.com/forum/?qa=357/how-to-overcome-command-error-white-empty
2. **Dongle required at all times** — the software shows "can not find a key lock" if the USB dongle is
   not inserted. Source: AcroRIP V10.3 user manual PDF (cncu.co.za mirror), and the vendor warns
   non-genuine builds are glitchy and virus-prone.
3. **Windows 11 driver conflicts** — vendor recommends not upgrading; compatibility depends on Epson
   driver support, and driver conflicts appear whenever Microsoft updates the OS. Full Epson drivers
   required, not the generic ones Windows installs.
   Sources: https://acrorip.com/support-training.php, forum RSS.
4. **Reinstalling the RIP silently resets** ICC profile, ink limits, resolution, pass count, color
   management, queue/media profile and channel settings — a common "color changed after reinstall" case.
   Source: bchtechnologies.com ET-8550 thread.
5. **Hardware vs software split** — software cannot unclog a blocked printhead; cleaning the head does
   not fix a misconfigured queue. Check which side you are on before troubleshooting.
   Source: bchtechnologies.com, agoodprinter.com, mtutech.store.
6. **White ink settling** — titanium dioxide is heavier than CMYK pigment; it settles when idle, clogs
   nozzles and weakens the underbase. Daily circulation/shake plus nozzle check.
   Sources: xinflyinggroup.com, agoodprinter.com, mtutech.store.
7. **Banding** — light clogging plus low pass count; raise pass count in the RIP. Head height/platen
   flatness also produces banding. Sources: agoodprinter.com, jinlongprints.com.
8. **Mac support** — most DTG RIPs in this family are Windows-only; macOS options are limited
   (ZoroPrint, Caldera Direct-to-Film). If the product runs on Mac, that is a real differentiator worth
   stating on the site. Sources: dtfbuild.com, zoroprint.com comparison.

## Competitor pricing snapshot (for context, not for copying claims)
- AcroRIP V11: $375 one-time + dongle
- CADlink / Fiery Digital Factory 12: $395–445 desktop, $800 production, +$200 per extra printer
- Kothari NeoRip: $849.95 DTF edition
- ZoroPrint: free for one printer, $72/yr Solo, $168/yr Shop (Mac + Windows + Linux)
- EKPrint Studio: $199 LITE / $449 / $499
- Flexi DTF Pro: $99.99/month or $899.99/yr
Source: https://zoroprint.com/blog/best-dtf-rip-software-2026

## Supported printer list (V10.7 / V11.4, for the support page — needs boss's confirmation for DTGrip)
V10.7 (DTGRIP): R2000, R3000, P400, P600, P800, 3880, 4880, 4890, 1390, 1400, Artisan 1430, L1800,
4900, XP-15000, ET-8500, 4000, I1600, I3200, XP600, P7000, P8000.
V11.4 desktopDTF adds L800/L805, L8050, L18050, ET-18100, ET-5800, ET-5850, ET-L8180, DTFPro models.
V11.4 wideDTF: 3800/3880/3885/4000/4800/4880/4890/4900/7800/7880/7890/7900/9900, P800, P5000, P6000,
P900, P7000, P8000, Hoson PrintEXP I1600/I3200/XP600 boards.
Source: https://www.acrorip.com/supported-printers.php
