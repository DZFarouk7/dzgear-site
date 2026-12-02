from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
OUT = Path(__file__).resolve().parent.parent / "public"
f = ImageFont.truetype("arialbd.ttf", 96)
img = Image.new("RGB", (512, 512), "#12161b")
d = ImageDraw.Draw(img)
d.rectangle([0, 0, 512, 10], fill="#2f7ed8")
d.text((48, 180), "DZGear", fill="#e9e5df", font=f)
d.text((48, 300), "DTGrip RIP", fill="#9aa4ae", font=ImageFont.truetype("arialbd.ttf", 44))
d.text((48, 380), "dzgear.com", fill="#2f7ed8", font=ImageFont.truetype("arialbd.ttf", 40))
img.save(OUT / "logo.png")
print("wrote", OUT / "logo.png")
