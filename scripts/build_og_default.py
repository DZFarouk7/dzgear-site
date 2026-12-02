"""Site Open Graph card: 1200x630, same dark palette as the blog feature images."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent.parent / "public/opengraph"
OUT.mkdir(parents=True, exist_ok=True)
W, H = 1200, 630
BG, PANEL, ACCENT, INK, MUTED, GRID = "#12161b", "#1a2026", "#2f7ed8", "#e9e5df", "#9aa4ae", "#39434d"

def pick(size):
    for name in ("arialbd.ttf", "segoeui.ttf", "DejaVuSans-Bold.ttf", "arial.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except Exception:
            continue
    return ImageFont.load_default()

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)
for x in range(0, W, 40):
    for y in range(0, H, 40):
        d.point((x, y), fill=GRID)
d.rectangle([60, 60, W - 60, H - 100], fill=PANEL, outline=GRID, width=2)
d.rectangle([60, 60, W - 60, 64], fill=ACCENT)

d.text((100, 120), "DZGear", fill=ACCENT, font=pick(40))
d.text((100, 190), "DTGrip", fill=INK, font=pick(88))
d.text((100, 320), "DTG & DTF RIP software - ink limits, colour curves,", fill=MUTED, font=pick(30))
d.text((100, 362), "white ink settings, printer profiles", fill=MUTED, font=pick(30))
d.text((100, 440), "$150 license - Windows & macOS - support included", fill=INK, font=pick(30))
d.text((100, 500), "dzgear.com", fill="#8b959e", font=pick(24))

img.save(OUT / "og-default.png")
print("wrote", OUT / "og-default.png", img.size)
