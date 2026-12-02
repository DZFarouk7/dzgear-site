#!/usr/bin/env python3
"""Generate one feature image per blog post (SVG for cards, PNG for OpenGraph).

Each post gets a frontmatter `image:` pointing at /blog-images/<slug>.svg, plus a
rendered PNG at public/opengraph/<slug>.png for social previews.
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
POSTS_DIR = ROOT / "content" / "blog"
SVG_DIR = ROOT / "public" / "blog-images"
PNG_DIR = ROOT / "public" / "opengraph"
SVG_DIR.mkdir(parents=True, exist_ok=True)
PNG_DIR.mkdir(parents=True, exist_ok=True)

BG = "#12161b"
PANEL = "#1a2026"
ACCENT = "#2f7ed8"
INK = "#e9e5df"
GRID = "#39434d"
HEX = lambda c: tuple(int(c[i : i + 2], 16) for i in (1, 3, 5))

MOTIFS = {
    "white-ink-clogging": "droplet",
    "banding-nozzle-check": "banding",
    "icc-profiles-color-mismatch": "curve",
    "jobs-failing-to-send": "queue",
    "waste-ink-counter-overflow": "counter",
    "dtg-rip-on-mac-workflow": "layout",
    "command-error-white-empty": "error",
    "dongle-driver-conflicts": "dongle",
    "ink-limit-vs-dpi": "counter",
    "oversized-image-files-crash": "error",
    "white-layer-generation-modes": "droplet",
    "print-order-and-drying-time": "queue",
    "saved-settings-per-machine": "layout",
    "dont-raise-droplet-size-to-fix-a-clog": "nozzle",
}


def motif_svg(kind: str) -> str:
    """Motif drawn in local coordinates (0..260 x 0..120), placed on the right half."""
    if kind == "nozzle":
        return "".join(
            f'<circle cx="{10 + i * 26}" cy="60" r="6" fill="{ACCENT if i % 3 else INK}"/>' for i in range(10)
        )
    if kind == "banding":
        return "".join(
            f'<rect x="0" y="{6 + i * 10}" width="250" height="4" fill="{ACCENT if i % 2 else "#39434d"}"/>' for i in range(12)
        )
    if kind == "curve":
        return f'<polyline points="0,115 60,105 130,70 190,35 250,5" fill="none" stroke="{INK}" stroke-width="3"/>'
    if kind == "queue":
        return "".join(
            f'<rect x="0" y="{6 + i * 26}" width="250" height="18" rx="4" fill="{PANEL}" stroke="{ACCENT if i == 1 else "#39434d"}"/>' for i in range(4)
        )
    if kind == "counter":
        return f'<rect x="0" y="10" width="250" height="90" rx="6" fill="{PANEL}" stroke="{ACCENT}"/><rect x="12" y="78" width="160" height="10" fill="{ACCENT}"/>'
    if kind == "layout":
        return f'<rect x="20" y="10" width="220" height="95" fill="#fbfbf7" stroke="#39434d" stroke-dasharray="5 4"/>'
    if kind == "error":
        return f'<polygon points="125,10 175,95 75,95" fill="{ACCENT}"/><rect x="120" y="40" width="10" height="32" fill="{BG}"/><circle cx="125" cy="82" r="6" fill="{BG}"/>'
    if kind == "droplet":
        return f'<path d="M125 5 C150 45 165 65 165 80 A40 40 0 0 1 85 80 C85 65 100 45 125 5 Z" fill="{ACCENT}"/><circle cx="125" cy="80" r="12" fill="{BG}"/>'
    if kind == "dongle":
        return f'<rect x="10" y="35" width="160" height="50" rx="8" fill="{PANEL}" stroke="{ACCENT}"/><rect x="170" y="45" width="60" height="30" rx="4" fill="{ACCENT}"/>'
    return f'<rect x="10" y="35" width="240" height="50" rx="8" fill="{PANEL}" stroke="{ACCENT}"/>'


def motif_png(d, kind: str, ox: int, oy: int, s: float = 0.75) -> None:
    """Same motifs rasterized for the social-preview PNG (no SVG renderer here)."""
    a, g, i_, p, bg = HEX(ACCENT), HEX(GRID), HEX(INK), HEX(PANEL), HEX(BG)
    if kind == "nozzle":
        for n in range(10):
            cx, cy = ox + (10 + n * 26) * s, oy + 60 * s
            r = 6 * s
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=a if n % 3 else i_)
    elif kind == "banding":
        for n in range(12):
            y = oy + (6 + n * 10) * s
            d.rectangle([ox, y, ox + 250 * s, y + 3], fill=a if n % 2 else g)
    elif kind == "curve":
        pts = [(0, 115), (60, 105), (130, 70), (190, 35), (250, 5)]
        d.line([(ox + x * s, oy + y * s) for x, y in pts], fill=i_, width=2)
    elif kind == "queue":
        for n in range(4):
            y = oy + (6 + n * 26) * s
            d.rectangle([ox, y, ox + 250 * s, y + 13], fill=p, outline=a if n == 1 else g)
    elif kind == "counter":
        d.rectangle([ox, oy + 7, ox + 187, oy + 74], fill=p, outline=a)
        d.rectangle([ox + 9, oy + 58, ox + 129, oy + 65], fill=a)
    elif kind == "layout":
        d.rectangle([ox + 15, oy + 7, ox + 180, oy + 78], fill="#fbfbf7", outline=g)
    elif kind == "error":
        d.polygon([(ox + 94, oy + 7), (ox + 131, oy + 71), (ox + 56, oy + 71)], fill=a)
        d.rectangle([ox + 90, oy + 30, ox + 97, oy + 54], fill=bg)
    elif kind == "droplet":
        d.polygon([(ox + 94, oy + 4), (ox + 124, oy + 60), (ox + 64, oy + 60)], fill=a)
        d.ellipse([ox + 82, oy + 48, ox + 106, oy + 72], fill=bg)
    else:  # dongle
        d.rectangle([ox + 7, oy + 26, ox + 127, oy + 63], fill=p, outline=a)
        d.rectangle([ox + 127, oy + 34, ox + 172, oy + 56], fill=a)


def wrap(title: str, width: int = 26, lines: int = 3) -> list[str]:
    words, out, cur = title.split(), [], ""
    for w in words:
        if len(cur) + len(w) + 1 <= width:
            cur = (cur + " " + w).strip()
        else:
            out.append(cur)
            cur = w
            if len(out) == lines:
                break
    if cur and len(out) < lines:
        out.append(cur)
    return out


def build_svg(title: str, slug: str) -> str:
    lines = wrap(title, width=30, lines=3)
    text = "".join(
        f'<text x="34" y="{62 + i * 32}" font-family="Arial, sans-serif" font-size="24" '
        f'font-weight="bold" fill="{INK}">{l}</text>'
        for i, l in enumerate(lines)
    )
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240" width="640" height="240">
  <rect width="640" height="240" rx="12" fill="{BG}"/>
  <rect x="404" y="46" width="200" height="148" rx="10" fill="{PANEL}"/>
  <text x="34" y="42" font-family="Arial, sans-serif" font-size="14" fill="{ACCENT}">DTGrip · troubleshooting</text>
  {text}
  <text x="34" y="212" font-family="Arial, sans-serif" font-size="13" fill="{ACCENT}">dzgear.com</text>
  <g transform="translate(430,66) scale(0.62)">{motif_svg(MOTIFS[slug])}</g>
</svg>
'''


def frontmatter_title(path: pathlib.Path) -> str:
    text = path.read_text(encoding="utf-8")
    m = re.search(r'^title:\s*"?(.*?)"?\s*$', text, re.M)
    return m.group(1) if m else path.stem


def main() -> None:
    for md in sorted(POSTS_DIR.glob("*.md")):
        slug = md.stem
        title = frontmatter_title(md)
        svg = build_svg(title, slug)
        (SVG_DIR / f"{slug}.svg").write_text(svg, encoding="utf-8")
        try:
            from PIL import Image, ImageDraw, ImageFont

            # PNG social preview: same layout as the SVG, drawn with PIL primitives
            # (no SVG renderer available on this host).
            # social preview at Open Graph size (1200x630)
            FONT = ImageFont.truetype("arialbd.ttf", 38)
            SMALL = ImageFont.truetype("arialbd.ttf", 26)
            img = Image.new("RGB", (1200, 630), HEX(BG))
            d = ImageDraw.Draw(img)
            d.rectangle([0, 0, 1200, 8], fill=HEX(ACCENT))
            d.rectangle([758, 118, 1133, 467], fill=HEX(PANEL))
            d.text((64, 86), "DTGrip \u00b7 troubleshooting", fill=HEX(ACCENT), font=SMALL)
            for i, line in enumerate(wrap(title, width=28, lines=3)):
                d.text((64, 150 + i * 50), line, fill=HEX(INK), font=FONT)
            d.text((64, 548), "dzgear.com", fill=HEX(ACCENT), font=SMALL)
            motif_png(d, MOTIFS[slug], 790, 140, s=1.25)
            img.save(PNG_DIR / f"{slug}.png")
            print(f"{slug}: svg + png")
        except ImportError:
            print(f"{slug}: svg only (PIL not installed)")


if __name__ == "__main__":
    main()
