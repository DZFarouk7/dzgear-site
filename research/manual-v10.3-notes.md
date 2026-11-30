# AcroRIP / DTGRIP V10.3 User Manual (BETA GUIDE 1.0, October 2021) — source notes

Source file: `C:/Users/Legion/Downloads/AM.CO.ZA AcroRIP V10.3 User Manual and Usage Guide 1.0.pdf` (48 pages).
Manufacturer: Acrorip.com. DTGRIP® and DTFRIP® are Acrorip trademarks; DZGear is a reseller/support service.

## Confirmed feature surface (matches the simulator panels)
- Four settings tabs: **Layout, Printer, Color, White** — configured per open image.
- Color tab: saved **Print Setting** (load via Initialize, Save, Delete), **Ink Channel** setup dialog (assign any color to any cartridge slot), **Ink Limit** per channel (universal or per-channel radio), **Ink Curves** (add point by click, remove by right-click, link button applies to all channels), **Brightness/Contrast**, **ICC Profile** dialog + intents: Perceptual (photo), Relative Colorimetric, Saturation.
- White tab: white layer generation (Fill All Area, 100% White Under Any Colored Pixel, Gradient White), White Gradient negative/positive, Spot Color (TIFF RGB), Black Handling + Black Detect Threshold, preview view (white / color / combined), White Channel Settings (disable individual white channels), White Layer Offset (up to 20 px per side, "Except White Only").
- Printer tab: printer driver list, Port list (`PORT <OS printer name>`), Check Paper Size, Resolution (White) and Resolution (Color) — 4 options each, Feeding (Sheet for DTG/UV, Roll only for DTF/paper), Speed (Bidirectional / Unidirectional L->R / R->L), Wave (UV only, helps DX5 banding), Ink Droplet size (Mix, Small, Medium, Large, Medium+Large, Small+Medium).
- Layout tab: image alignment (top-left, top-right, horizontal center, vertical center, center), Rotate 90 clockwise, Mirror, Paper Size / Page Width+Height, Output Position X/Y, Output Size, Scale Equal Proportion TRUE/FALSE, Repeat X/Y, Distribute vs Spacing, Pattern Normal / Even Number Rotate 180, rulers, guidelines, templates.
- File menu: Open (Alt+O) — EPS, PS, PDF, BMP, TIFF, JPG, PNG, PSD; Reload (F5); Close; Close All; Page Margin Setup (Left/Top, saved margin sets, Initialize/Save/Delete); Unit (Inch, MM, CM); **Nozzle Check (F11)**; **Head Cleaning (F12)**; Printout-size Revision; **Print (F10)**; Reload Printer Port (Ctrl+R); Exit.
- Edit menu: alignment, Center (Alt+E+X), Rotate, Mirror. View menu: status bar, grid interval, Show Grid, Snap To Grid, Guidelines (Add/Move/Delete/Clear, Lock), Template, Show Template. Help menu: About Program (version, Product-ID). Language: English only.
- Print dialog: settings summary, Drying Time per print head pass (1/10 s increments, only some older large-format printers), Print Color First vs White + Color (single pass), Tumbler (fewer nozzles = better narrow-line detail, slower), Set Copies (min 1).
- Templates: Shirt (DTG), Rectangle (DTF/UV), Ellipse; Start X/Y, Width/Height, Interval X/Y, X/Y Steps, Angle (90° increments), Line width; saved custom template settings with Save/Rename/Delete.

## Numbers worth quoting on the site (from the manual, not invented)
- Ink limit guidance: **~15–20% at 1440×1440 DPI**, **~25–30% at 2880×1440 DPI**; white usually higher than color for a dense underbase.
- Raising DPI does **not** increase detail; it increases print time. Density comes from Ink Limit, not DPI.
- Recommended working images: under ~2000 px per dimension and a few MB, high DPI — oversized uncompressed/RAW files can make the app unresponsive or crash during conversion.
- RIP BOOST: modified driver for Epson Stylus **L1800 / 1390**, up to **40%** faster.
- Line width range for dry-mode lines: 1/1000 inch up to 1 inch.
- White layer offset: up to 20 px per side.
- Using larger droplet sizes to compensate for clogged nozzles is discouraged — the manual says flush the head with warm cleaning solution instead; prolonged large-droplet use can damage the head.

## Supported printers (Appendix A, V10.33)
RipBOOST (L1800/1390 modified driver), EcoTank L800/L805, Stylus Photo 1390, 1400, EcoTank L1800, Photo XP-15000, R1900, R2000, R2400, R2880, R3000, Stylus Pro 3000, 3880/3885, 4000, 4880/4890, 4900, 7800, 7880, 7890, 7900, SureColor P400, P600, P800, P5000, P6000, EcoTank ET-8500, ET-8550.
Manual also notes: models close in release often share drivers (R1900/R2000/P400/XP-820 example, unused channel can be disabled) — unsupported models are possible but risky.

## Conflict to resolve with boss
Manual states **"Works only with Windows 7 / 8 / 10"**. The site currently claims native macOS builds. If DZGear sells a Mac build, that is a different product/version — the site must say which, otherwise the macOS claim is unbacked. Also: the license runs from a **USB dongle key that must stay inserted** (manual). If the site sells an activation without a dongle, say so explicitly.
