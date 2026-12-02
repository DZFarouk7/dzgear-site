import json, time, pathlib, urllib.request, urllib.parse, hashlib, random
from PIL import Image

HOST = "http://192.168.100.100:8188"
TPL = pathlib.Path("C:/Users/Legion/AppData/Local/hermes/skills/krea-image-generation/templates/krea_txt2img.json")
SITE = pathlib.Path("C:/Users/Legion/dzgear-site/public/site")
SITE.mkdir(parents=True, exist_ok=True)
OG = pathlib.Path("C:/Users/Legion/dzgear-site/public/opengraph")

STYLE = ("ONE single full-frame realistic documentary photograph filling the entire canvas edge to edge, "
         "wide landscape, DTG/DTF print shop, honest workshop lighting, natural shadows, shallow depth of field, "
         "no people, no text, no lettering, no watermark, no logos, no inset panels")

JOBS = {
    "hero": ("a DTG printer mid-print on a workbench, subject cluster fills the left third edge-to-edge, "
             "the right two thirds calm open space kept clear for text overlay, no panels", 1344, 768),
    "p-head": ("close-up of a piezo print head carriage on a DTG printer, ink dampers visible", 1216, 640),
    "p-film": ("fresh DTF film on the printer bed with white ink border, powder shaker nearby", 1216, 640),
    "p-press": ("heat press closing onto a printed transfer on a tumbler on the bench", 1216, 640),
    "p-ink": ("shelf of white ink bottles and dampers in a print shop, one bottle half empty", 1216, 640),
    "p-desk": ("RIP workstation beside a printer, monitor showing a dark software window with no readable letters", 1216, 640),
    "p-queue": ("stack of prepared films waiting beside an idle printer, print queue stalled", 1216, 640),
    "p-waste": ("saturated waste ink pad inside a printer with dark ink puddle", 1216, 640),
}

def req(path, data=None):
    for a in range(6):
        try:
            body = json.dumps(data).encode() if data is not None else None
            r = urllib.request.Request(HOST + path, data=body, headers={"Content-Type": "application/json"})
            return json.loads(urllib.request.urlopen(r, timeout=40).read())
        except Exception as e:
            if a == 5: raise
            time.sleep(5)

def run(name, prompt, w, h, cap=None):
    graph = json.loads(TPL.read_text(encoding="utf-8"))
    full = STYLE + ". " + prompt
    if cap:
        full += (f'. the only text in the image is the caption "{cap}" in clean white lettering on a dark '
                 "lower-left band, all text correctly spelled and perfectly legible, no other text anywhere")
    graph["4"]["inputs"]["text"] = full
    graph["6"]["inputs"]["width"] = w
    graph["6"]["inputs"]["height"] = h
    graph["7"]["inputs"]["seed"] = random.randint(1, 10**9)
    graph["9"]["inputs"]["filename_prefix"] = f"dzsite/{name}"
    pid = req("/api/prompt", {"prompt": graph, "client_id": "hermes"})["prompt_id"]
    for _ in range(90):
        hist = req(f"/api/history/{pid}")
        if pid in hist and hist[pid].get("status", {}).get("completed"):
            item = hist[pid]["outputs"]["9"]["images"][0]
            q = urllib.parse.urlencode({"filename": item["filename"], "subfolder": item.get("subfolder", ""), "type": "output"})
            raw = urllib.request.urlopen(HOST + "/api/view?" + q, timeout=40).read()
            if len(raw) < 1000:
                print(name, "EMPTY DOWNLOAD", flush=True); return None
            dest = (OG / f"{name}.png") if cap else (SITE / f"{name}.png")
            dest.write_bytes(raw)
            im = Image.open(dest).convert("RGB").resize((1200, 630) if cap else (1200, int(1200 * h / w)), Image.LANCZOS)
            im.save(dest)
            lum = sum(im.resize((1,1)).getpixel((0,0)))/3
            print(name, im.size, f"lum {lum:.0f}", hashlib.md5(dest.read_bytes()).hexdigest()[:8], flush=True)
            return dest
        time.sleep(2)
    print(name, "NO COMPLETION", flush=True); return None

if __name__ == "__main__":
    run("jobs-failing-to-send", "stack of prepared DTF films waiting beside an idle printer, print queue stalled",
        1216, 640, cap="JOB QUEUE")
    for name, (prompt, w, h) in JOBS.items():
        run(name, prompt, w, h)
    print(req("/api/free", None) if False else "done")
