import json, time, base64, pathlib, sys, hashlib
import urllib.request, urllib.parse

HOST = "http://192.168.100.100:8188"
TPL = pathlib.Path("C:/Users/Legion/AppData/Local/hermes/skills/krea-image-generation/templates/krea_txt2img.json")
OUT = pathlib.Path("C:/Users/Legion/dzgear-site/public/opengraph")
OUT.mkdir(parents=True, exist_ok=True)
W, H = 1216, 640

STYLE = ("ONE single full-frame realistic documentary photograph filling the entire canvas edge to edge, "
         "wide landscape, DTG/DTF print shop workbench, honest workshop lighting, natural shadows, "
         "shallow depth of field, no people")

CAPTION_RULE = ('the only text in the image is the caption "{cap}" in clean white lettering on a dark lower-left band, '
                'all text correctly spelled and perfectly legible, no other text anywhere, no logo, no watermark, '
                'no inset panels, no split frames')

SCENES = {
    "white-ink-clogging": "close-up of a white ink damper with dried white crust around the filter, clog visible",
    "banding-nozzle-check": "a nozzle check test strip lying on the printer bed showing broken horizontal lines",
    "command-error-white-empty": "an empty white ink bottle on a printer shelf, printer idle with a warning light lit",
    "dongle-driver-conflicts": "a small USB hardware key plugged into a hub on the back panel of a printer",
    "dont-raise-droplet-size-to-fix-a-clog": "macro shot of a piezo print head firing tiny droplets onto film",
    "dtg-rip-on-mac-workflow": "a Mac studio desk beside a DTG printer, printer cable running between them",
    "icc-profiles-color-mismatch": "printed colour swatch strip on the bench next to a screen showing a different tone",
    "ink-limit-vs-dpi": "a grid of printed ink density patches at different sizes on transfer film",
    "jobs-failing-to-send": "stack of prepared DTF films waiting beside a printer that never fired",
    "oversized-image-files-crash": "a dark RIP window frozen on screen with a huge file open, no readable letters",
    "print-order-and-drying-time": "freshly printed film on a warming tray, ink still glossy and wet",
    "saved-settings-per-machine": "two printers side by side, each with its own control panel preset",
    "waste-ink-counter-overflow": "saturated waste ink pad inside a printer with a dark ink puddle",
    "white-layer-generation-modes": "white ink layer printed on film, halftone coverage shown against the black layer",
}

CAPS = {
    "white-ink-clogging": "WHITE INK CLOG",
    "banding-nozzle-check": "NOZZLE CHECK",
    "command-error-white-empty": "WHITE EMPTY",
    "dongle-driver-conflicts": "DONGLE CONFLICT",
    "dont-raise-droplet-size-to-fix-a-clog": "DROPLET SIZE",
    "dtg-rip-on-mac-workflow": "MAC WORKFLOW",
    "icc-profiles-color-mismatch": "ICC PROFILE",
    "ink-limit-vs-dpi": "INK LIMIT",
    "jobs-failing-to-send": "JOB QUEUE",
    "oversized-image-files-crash": "BIG FILE",
    "print-order-and-drying-time": "DRYING TIME",
    "saved-settings-per-machine": "PER MACHINE",
    "waste-ink-counter-overflow": "WASTE PAD",
    "white-layer-generation-modes": "WHITE LAYER",
}

def req(path, data=None):
    for attempt in range(6):
        try:
            url = HOST + path
            body = json.dumps(data).encode() if data is not None else None
            r = urllib.request.Request(url, data=body, headers={"Content-Type": "application/json"})
            return json.loads(urllib.request.urlopen(r, timeout=30).read())
        except Exception as e:
            if attempt == 5:
                raise
            time.sleep(5)

def run(slug, seed):
    graph = json.loads(TPL.read_text(encoding="utf-8"))
    prompt = STYLE + ". " + SCENES[slug] + ". " + CAPTION_RULE.format(cap=CAPS[slug])
    graph["4"]["inputs"]["text"] = prompt
    graph["6"]["inputs"]["width"] = W
    graph["6"]["inputs"]["height"] = H
    graph["7"]["inputs"]["seed"] = seed
    graph["9"]["inputs"]["filename_prefix"] = f"dzblog/{slug}"
    pid = req("/api/prompt", {"prompt": graph, "client_id": "hermes"})["prompt_id"]
    for _ in range(60):
        hist = req(f"/api/history/{pid}")
        if pid in hist and hist[pid].get("status", {}).get("completed"):
            item = hist[pid]["outputs"]["9"]["images"][0]
            q = urllib.parse.urlencode({"filename": item["filename"], "subfolder": item.get("subfolder", ""), "type": "output"})
            raw = urllib.request.urlopen(HOST + "/api/view?" + q, timeout=30).read()
            if len(raw) < 1000:
                return None, "empty download"
            dest = OUT / f"{slug}.png"
            dest.write_bytes(raw)
            from PIL import Image
            im = Image.open(dest).convert("RGB")
            im = im.resize((1200, 630), Image.LANCZOS)
            im.save(dest)
            mean = sum(im.resize((1, 1)).getpixel((0, 0))) / 3
            return dest, f"{im.size} meanlum {mean:.0f} md5 {hashlib.md5(dest.read_bytes()).hexdigest()[:8]}"
        time.sleep(2)
    return None, "no completion"

if __name__ == "__main__":
    only = sys.argv[1:] or list(SCENES)
    for slug in only:
        dest, info = run(slug, int(time.time()) % 10**9 + abs(hash(slug)) % 1000)
        print(slug, "FAILED" if dest is None else "OK", info, flush=True)
    req("/api/free", {"unload_models": True, "free_memory": True}) if False else None
