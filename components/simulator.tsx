'use client';

import { useState } from "react";

/* Replica of the real DTG RIP window (Ver 10.5.2): title bar, menu bar, image
   information, canvas with cm rulers, Color Management panel, bottom tab bar. */

type Tab = "Layout" | "Printer" | "Color" | "White";

const FILES = [
  {
    name: "THEBARNS.PNG",
    path: "c:\\users\\legion\\downlo…",
    size: "3500 x 3500 pixel",
    dpi: "1007 x 1007 DPI",
    mode: "RGB",
    mb: "8.93 MB",
    orig: "29.63 x 29.63 cm",
    art: "barn",
  },
  {
    name: "COACH.PNG",
    path: "c:\\users\\legion\\downlo…",
    size: "2200 x 1100 pixel",
    dpi: "300 x 300 DPI",
    mode: "RGB",
    mb: "1.42 MB",
    orig: "18.60 x 9.30 cm",
    art: "wordmark",
  },
];

function Art({ kind }: { kind: string }) {
  if (kind === "wordmark") {
    return (
      <svg viewBox="0 0 220 110" className="h-full w-full">
        <text x="110" y="70" textAnchor="middle" fontFamily="Georgia, serif" fontSize="46" fill="#5a2d8f" fontWeight="bold">COACH</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2a13a" />
          <stop offset="100%" stopColor="#d97b2f" />
        </linearGradient>
      </defs>
      <path d="M20 20 h160 v120 h-160 z" fill="url(#sky)" />
      <path d="M60 110 h80 v40 h-80 z" fill="#7c5a3a" />
      <path d="M55 110 L100 80 L145 110 Z" fill="#5f4429" />
      <circle cx="140" cy="45" r="14" fill="#f7e2b0" />
      <path d="M35 130 h40 M45 120 v20 M45 145 L60 130 M55 150 L70 135" stroke="#3c2c1c" strokeWidth="4" fill="none" />
      <text x="100" y="180" textAnchor="middle" fontFamily="Georgia, serif" fontSize="26" fill="#f3e6c8">THE BARN</text>
    </svg>
  );
}

function Curve({ pts }: { pts: { x: number; y: number }[] }) {
  const W = 210, H = 130, P = 8;
  const sx = (v: number) => P + (v / 100) * (W - 2 * P);
  const sy = (v: number) => H - P - (v / 100) * (H - 2 * P);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ background: "#fff", border: "1px solid #6b6b6b" }}>
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={i} x1={P} y1={sy(i * 10)} x2={W - P} y2={sy(i * 10)} stroke="#c9c9c9" strokeWidth="0.5" />
      ))}
      {Array.from({ length: 11 }).map((_, i) => (
        <line key={`v${i}`} x1={sx(i * 10)} y1={P} x2={sx(i * 10)} y2={H - P} stroke="#c9c9c9" strokeWidth="0.5" />
      ))}
      <polyline points={pts.map((p) => `${sx(p.x)},${sy(p.y)}`).join(" ")} fill="none" stroke="#111" strokeWidth="1.5" />
      {pts.map((p, i) => (
        <rect key={i} x={sx(p.x) - 3} y={sy(p.y) - 3} width="6" height="6" fill={i === 1 ? "#7a2f2f" : "#111"} />
      ))}
      <text x={P} y={H - 1} fontSize="7" fill="#555">0</text>
    </svg>
  );
}

const BTN = "border border-[#8a8a8a] bg-[#dcdcd4] px-2 py-1 text-[11px] shadow-[1px_1px_0_#fff_inset,-1px_-1px_0_#9a9a9a_inset] active:shadow-none";
const FIELD = "border border-[#8a8a8a] bg-[#f4f4ef] px-2 py-1 text-[11px]";

export function Simulator() {
  const [fileIdx, setFileIdx] = useState(0);
  const [tab, setTab] = useState<Tab>("Color");
  const [channel, setChannel] = useState("YKLcLmMC");
  const [limits, setLimits] = useState<Record<string, number>>({ C: 40, M: 40, Y: 40, K: 40, White: 50 });
  const [curve, setCurve] = useState([{ x: 0, y: 0 }, { x: 50, y: 52 }, { x: 100, y: 100 }]);
  const [status, setStatus] = useState("Ready");
  const file = FILES[fileIdx];

  return (
    <div className="border border-[#7a7a7a] bg-[#e8e8e2] text-[12px] text-[#1a1a1a] shadow-lg">
      <div className="flex items-center justify-between border-b border-[#b8b8b8] bg-[#f2f2ec] px-2 py-1">
        <span className="font-semibold">DTG RIP Ver10.5.2 &lt;{file.name}&gt;</span>
        <span className="text-[10px] text-[#666]">— □ ×</span>
      </div>

      <div className="flex gap-4 border-b border-[#c4c4c4] bg-[#f2f2ec] px-2 py-1">
        {["File", "Edit", "Language", "View", "Help"].map((m) => (
          <button key={m} onClick={() => setStatus(`${m} — interactive replica, menus are illustrative`)}>
            <span className="underline">{m[0]}</span>{m.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[220px_1fr_240px]">
        <div className="border-r border-[#c4c4c4] p-2">
          <div className="flex h-[150px] items-center justify-center border border-[#9a9a9a]"
               style={{ background: "#dcdcd4", backgroundImage: "repeating-conic-gradient(#e9e9e3 0% 25%, #f6f6f1 0% 50%)", backgroundSize: "12px 12px" }}>
            <div className="h-[120px] w-[120px]"><Art kind={file.art} /></div>
          </div>
          <div className="mt-3 bg-[#3f4a52] px-2 py-1 text-[11px] font-semibold text-white">Image Information</div>
          <dl className="mt-2 space-y-1 text-[11px]">
            {[["Image Size", file.size], ["Resolution", file.dpi], ["Mode", file.mode], ["File Size", file.mb], ["Original Size", file.orig]].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2">
                <dt className="text-[#555]">{k}</dt>
                <dd className="text-right font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="p-2">
          <div className="border border-[#9a9a9a] bg-[#dcdcd4] p-1">
            <div className="flex justify-between px-1 text-[10px] text-[#555]"><span>cm</span><span>0</span><span>10</span></div>
            <div className="relative h-[260px] border border-[#8a8a8a] bg-[#fbfbf7]">
              <div className="absolute left-[18%] top-[8%] h-[45%] w-[55%] border border-dashed border-[#2f7ed8]">
                <div className="h-full w-full"><Art kind={file.art} /></div>
                {[[0, 0], [100, 0], [0, 100], [100, 100], [50, 0], [50, 100], [0, 50], [100, 50]].map(([x, y], i) => (
                  <span key={i} className="absolute h-2 w-2 border border-[#2f7ed8] bg-white" style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%,-50%)" }} />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-2 flex gap-2">
            {FILES.map((f, i) => (
              <button key={f.name} onClick={() => { setFileIdx(i); setStatus(`Loaded ${f.name}`); }}
                className={`flex w-[90px] flex-col items-start border ${i === fileIdx ? "border-dashed border-[#2f7ed8]" : "border-[#c4c4c4]"} bg-[#fbfbf7] p-1`}>
                <div className="h-[50px] w-full"><Art kind={f.art} /></div>
                <span className="mt-1 text-[9px] text-[#555]">{f.path}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-2">
          <p className="mb-1 font-semibold">
            {tab === "Printer" ? "Printer Settings" : tab === "White" ? "White Ink Settings" : tab === "Layout" ? "Layout" : "Color Management"}
          </p>

          {tab === "Color" && (
            <>
              <label className="block text-[11px] text-[#555]">Print Setting</label>
              <select className={`${FIELD} mt-1 w-full`}>
                <option>User Defined Print Setting</option>
                <option>Standard DTG</option>
                <option>Textile — dark garment</option>
              </select>
              <div className="mt-1 flex gap-1">
                <button className={BTN} onClick={() => setStatus("Print setting initialized")}>Initialize</button>
                <button className={BTN} onClick={() => setStatus("Print setting saved")}>Save…</button>
                <button className={BTN} onClick={() => setStatus("Print setting deleted")}>Delete…</button>
              </div>

              <label className="mt-3 block text-[11px] text-[#555]">Ink Channel</label>
              <div className="mt-1 flex items-center gap-1">
                <select className={`${FIELD} flex-1`} value={channel} onChange={(e) => setChannel(e.target.value)}>
                  <option>YKLcLmMC</option>
                  <option>CMYK + White</option>
                  <option>K only</option>
                </select>
                <button className={BTN} onClick={() => setStatus("Channel mapping shown in the Printer tab")}>Setup…</button>
              </div>

              <p className="mt-3 text-[11px] text-[#555]">Ink Limit <span className="text-[10px]">(1 ~ 100)</span></p>
              <div className="mt-1 space-y-1">
                {["C", "M", "Y", "K"].map((c) => (
                  <div key={c} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1">
                      <span className="h-3 w-3 border border-[#888]" style={{ background: c === "C" ? "#2f7ed8" : c === "M" ? "#d33a7c" : c === "Y" ? "#e0b400" : "#111" }} />
                      <span className="h-2 w-2 rounded-full border border-[#666] bg-white" />
                    </span>
                    <input type="number" min={1} max={100} value={limits[c]} className={`${FIELD} w-[52px] text-center`}
                      onChange={(e) => { setLimits((s) => ({ ...s, [c]: Number(e.target.value) })); setStatus(`${c} ink limit ${e.target.value}%`); }} />
                    <span className="text-[10px] text-[#555]">%</span>
                  </div>
                ))}
                <div className="flex items-center justify-between gap-2 border-t border-[#c4c4c4] pt-2">
                  <span className="h-3 w-3 border border-[#888] bg-white" />
                  <input type="number" min={1} max={100} value={limits.White} className={`${FIELD} w-[52px] text-center`}
                    onChange={(e) => { setLimits((s) => ({ ...s, White: Number(e.target.value) })); setStatus(`White ink limit ${e.target.value}%`); }} />
                  <span className="text-[10px] text-[#555]">%</span>
                </div>
              </div>

              <div className="mt-3">
                <Curve pts={curve} />
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div><label className="text-[10px] text-[#555]">Input</label><input className={`${FIELD} w-full text-center`} value={curve[1].x} onChange={(e) => setCurve((c) => [{ x: 0, y: 0 }, { x: Number(e.target.value), y: c[1].y }, { x: 100, y: 100 }])} /></div>
                  <div><label className="text-[10px] text-[#555]">Output</label><input className={`${FIELD} w-full text-center`} value={curve[1].y} onChange={(e) => setCurve((c) => [{ x: 0, y: 0 }, { x: c[1].x, y: Number(e.target.value) }, { x: 100, y: 100 }])} /></div>
                  <div><label className="text-[10px] text-[#555]">Brightness</label><input className={`${FIELD} w-full text-center`} defaultValue={100} onChange={(e) => setStatus(`Brightness ${e.target.value}`)} /></div>
                  <div><label className="text-[10px] text-[#555]">Contrast</label><input className={`${FIELD} w-full text-center`} defaultValue={100} onChange={(e) => setStatus(`Contrast ${e.target.value}`)} /></div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button className={BTN} onClick={() => setStatus("ICC Profile: OFF — load the profile matching your ink batch")}>ICC Profile…</button>
                  <span className="text-[11px]">-OFF</span>
                </div>
              </div>
            </>
          )}

          {tab === "Printer" && (
            <div className="space-y-2">
              <div className="flex justify-between"><span className="text-[11px] text-[#555]">Printer</span><span className="font-semibold">DTG-8550 (USB)</span></div>
              <div className="flex justify-between"><span className="text-[11px] text-[#555]">Transport</span><span className="font-semibold">EPSON-CTRL / EPSON-DATA</span></div>
              <div className="flex justify-between"><span className="text-[11px] text-[#555]">Pass count</span><span className="font-semibold">4</span></div>
              <div className="flex justify-between"><span className="text-[11px] text-[#555]">Platen height</span><span className="font-semibold">30 cm</span></div>
              <div className="flex gap-1 pt-1">
                <button className={BTN} onClick={() => setStatus("Nozzle check: all nozzles OK")}>Nozzle check</button>
                <button className={BTN} onClick={() => setStatus("Cleaning cycle sent (head + white channel)")}>Cleaning</button>
                <button className={BTN} onClick={() => setStatus("Status read — no fatal codes, waste counter 41%")}>Read status</button>
              </div>
              <p className="pt-1 text-[10px] text-[#555]">Channel mapping here must match the Ink Channel in the Color tab, or the white layer is skipped — the most common cause of jobs printing without white.</p>
            </div>
          )}

          {tab === "White" && (
            <div className="space-y-2">
              <div className="flex justify-between"><span className="text-[11px] text-[#555]">White density</span><span className="font-semibold">{limits.White}.0 %</span></div>
              <div className="flex justify-between"><span className="text-[11px] text-[#555]">Generate white</span><span className="font-semibold">Auto (dark garment)</span></div>
              <div className="flex justify-between"><span className="text-[11px] text-[#555]">Circulation</span><span className="font-semibold">On</span></div>
              <div className="flex gap-1 pt-1">
                <button className={BTN} onClick={() => setStatus("White circulation cycle started")}>Circulate</button>
                <button className={BTN} onClick={() => setStatus("White underbase preview generated")}>Preview underbase</button>
              </div>
              <p className="pt-1 text-[10px] text-[#555]">Dark, textured fabric needs a heavier underbase than light fabric — raise density here, not in the artwork.</p>
            </div>
          )}

          {tab === "Layout" && (
            <div className="space-y-2">
              <div className="flex justify-between"><span className="text-[11px] text-[#555]">Canvas</span><span className="font-semibold">{file.orig}</span></div>
              <div className="flex justify-between"><span className="text-[11px] text-[#555]">Placement</span><span className="font-semibold">Center, locked</span></div>
              <button className={BTN} onClick={() => setStatus("Selection snapped to platen center")}>Snap to center</button>
              <p className="pt-1 text-[10px] text-[#555]">Rulers are in cm: the dashed box is the actual print area, not the artwork bounds.</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between border-t border-[#b8b8b8] bg-[#f2f2ec] px-2 py-1">
        <span className="text-[11px]">{status}</span>
        <span className="flex gap-2">
          {(["Layout", "Printer", "Color", "White"] as Tab[]).map((t) => (
            <button key={t} onClick={() => { setTab(t); setStatus(`${t} panel`); }}
              className={`px-2 py-1 text-[11px] ${tab === t ? "border border-[#666] bg-[#e2e2dc]" : "text-[#333]"}`}>
              {t}
            </button>
          ))}
          <span className="text-[10px] text-[#555]">NUM</span>
        </span>
      </div>
    </div>
  );
}
