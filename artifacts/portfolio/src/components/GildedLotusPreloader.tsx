// Gilded Lotus opening: ink moon, gold-leaf progress ring and a blooming lotus on blush linen.
// Adapted from the supplied component: blush preset only, no loop mode, plus click/Enter/Esc to skip.
import * as React from "react";

const C = {
  canvas: "#d9ccc6", canvasDeep: "#b6a6a1", ink: "#121012", inkCore: "#4b4446",
  gold: "#cfa52e", goldLight: "#f3dd8e", goldDeep: "#8a6a14",
  petal: "#fbf6f3", petalTip: "#c95f7a", petalBase: "#e59bae", text: "#45393a",
};
const SERIF = '"Cormorant Garamond", "Iowan Old Style", Palatino, Georgia, serif';
const MONO = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace';

const HOLD_MS = 900, FLOOD_MS = 1500, CARD_MS = 2000, OPEN_MS = 900;
const RAY_WINDOW = 28, SOLID_LAG = 14, FEATHER = 12, TAPER = 22;
const GLP_START = 150, GLP_SWEEP = 270;

function rnd(seed: number) {
  let a = (seed >>> 0) || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
const stage = (p: number, from: number, to: number) => (to <= from ? (p >= to ? 1 : 0) : clamp((p - from) / (to - from), 0, 1));
const easeOut = (k: number) => 1 - Math.pow(1 - clamp(k, 0, 1), 3);
const easeInOut = (k: number) => { const c = clamp(k, 0, 1); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
const back = (k: number) => { if (k <= 0) return 0; if (k >= 1) return 1; const s = 1.2; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
const simulated = (t: number) => { const k = clamp(t, 0, 1); const stall = 0.03 * Math.sin(k * Math.PI * 4) * Math.sin(k * Math.PI); return clamp((easeInOut(k) - stall) * 100, 0, 100); };
const lead = (p: number) => GLP_START + GLP_SWEEP * clamp(p, 0, 1);
const stemAt = (p: number) => easeOut(stage(p, 0, 0.16));
const inkAt = (p: number) => 1 - Math.pow(1 - stage(p, 0.12, 0.62), 4);
const riseAt = (p: number) => back(stage(p, 0.24, 0.42));
const bloomAt = (p: number) => stage(p, 0.36, 0.98);
const openAt = (bloom: number, start: number, span: number) => back(stage(bloom, start, start + span));

const f2 = (n: number) => String(Math.round(n * 100) / 100);
const petalPath = (L: number, w: number) => "M0 0C" + f2(w * 0.9) + " " + f2(-L * 0.1) + " " + f2(w * 1.02) + " " + f2(-L * 0.62) + " 0 " + f2(-L) + "C" + f2(-w * 1.02) + " " + f2(-L * 0.62) + " " + f2(-w * 0.9) + " " + f2(-L * 0.1) + " 0 0Z";
const veinPath = (L: number) => "M0 " + f2(-L * 0.05) + "Q0.6 " + f2(-L * 0.38) + " 0 " + f2(-L * 0.7);

type Petal = { row: string; angle: number; length: number; width: number; start: number; span: number };
const PETALS: Petal[] = (() => {
  const rows: Petal[] = [];
  const add = (row: string, angles: number[], length: number, width: number, start: number, span: number) => { for (const angle of angles) rows.push({ row, angle, length, width, start, span }); };
  add("back", [-46, -23, 0, 23, 46], 100, 27, 0.12, 0.55);
  add("outer", [-64, 64], 54, 21, 0, 0.5);
  add("mid", [-34, -11, 11, 34], 82, 29, 0.3, 0.55);
  add("front", [-20, 0, 20], 60, 32, 0.45, 0.55);
  return rows;
})();

function blot(cx: number, cy: number, r: number, rough: number[], amp: number, phase: number) {
  const n = rough.length; const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const wave = 0.034 * Math.sin(3 * a + phase * 0.7) + 0.021 * Math.sin(7 * a - phase * 1.3) + 0.012 * Math.sin(11 * a + phase * 2.1);
    const k = 1 + amp * (wave + 0.022 * (rough[i] - 0.5));
    out.push(cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k);
  }
  return out;
}
function roughness(seed: number, n: number) {
  const r = rnd(seed); const raw: number[] = [];
  for (let i = 0; i < n; i++) raw.push(r());
  return raw.map((_, i) => (raw[(i + n - 1) % n] + raw[i] * 2 + raw[(i + 1) % n]) / 4);
}
type Strokes = { count: number; a: number[]; r0: number[]; r1: number[]; tone: number[]; width: number[]; alpha: number[] };
function strokesFor(seed: number, count: number): Strokes {
  const r = rnd(seed); const s: Strokes = { count, a: [], r0: [], r1: [], tone: [], width: [], alpha: [] };
  for (let i = 0; i < count; i++) {
    const a = GLP_START + (GLP_SWEEP * (i + r())) / count; const out = r() < 0.04;
    s.a.push(a); s.r0.push(out ? -0.03 + r() * 0.06 : r() * 0.2); s.r1.push(out ? 1 + r() * 0.035 : 0.75 + r() * 0.25);
    s.tone.push(r() < 0.3 ? r() * 0.35 : 0.45 + r() * 0.55); s.width.push(0.5 + r() * 0.8);
    s.alpha.push((0.3 + r() * 0.4) * stage(a - GLP_START, 0, TAPER));
  }
  return s;
}
function raysFor(seed: number, count: number): Strokes {
  const r = rnd(seed); const s: Strokes = { count, a: [], r0: [], r1: [], tone: [], width: [], alpha: [] };
  for (let i = 0; i < count; i++) {
    const a = GLP_START + (GLP_SWEEP * (i + r())) / count; const long = r() < 0.3;
    s.a.push(a); s.r0.push(r() < 0.45 ? r() * 0.25 : 0.3 + r() * 0.5); s.r1.push(long ? 1.05 + r() * 0.35 : 0.8 + r() * 0.25);
    s.tone.push(0.35 + r() * 0.65); s.width.push(0.45 + r() * 0.7); s.alpha.push(0.35 + r() * 0.55);
  }
  return s;
}
const hex = (h: string): number[] => { const n = parseInt(h.replace("#", ""), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const mix = (a: number[], b: number[], k: number) => { const t = clamp(k, 0, 1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
const rgba = (c: number[], alpha: number) => "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + alpha + ")";
const angleDelta = (from: number, to: number) => { let d = (to - from) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };

const CSS = `
.glp-gate{position:fixed;inset:0;z-index:100;overflow:hidden;outline:none;cursor:pointer;background:${C.canvas};transition:opacity 900ms ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation;font-family:${MONO};color:${C.text}}
.glp-gate[data-phase="open"]{opacity:0;pointer-events:none}
.glp-layer{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.glp-lotus{position:absolute;overflow:visible;pointer-events:none;max-width:none;transform-origin:50% 100%;transition:opacity 800ms ease,transform 1400ms cubic-bezier(.2,.7,.1,1)}
.glp-gate[data-phase="flood"] .glp-lotus,.glp-gate[data-phase="card"] .glp-lotus,.glp-gate[data-phase="open"] .glp-lotus{opacity:0;transform:translate3d(0,-4%,0) scale(1.06)}
.glp-petal{fill-rule:evenodd}
.glp-corner{position:absolute;z-index:3;display:flex;flex-direction:column;gap:6px;font-size:12px;letter-spacing:.24em;text-transform:uppercase;pointer-events:none;transition:opacity 600ms ease}
.glp-tl{left:clamp(18px,3vw,40px);top:clamp(18px,3vw,34px);opacity:.62}
.glp-bl{left:clamp(18px,3vw,40px);bottom:clamp(16px,3vw,28px);opacity:.55}
.glp-br{right:clamp(18px,3vw,40px);bottom:clamp(16px,3vw,28px);text-align:right;align-items:flex-end}
.glp-count{display:inline-flex;align-items:baseline;gap:4px;font-size:14px;letter-spacing:.16em;font-variant-numeric:tabular-nums}
.glp-count small{font-size:10px;letter-spacing:.2em;opacity:.55}
.glp-rule{width:38px;height:1px;background:${C.text};opacity:.28}
.glp-gate[data-phase="hold"] .glp-bl{opacity:0}
.glp-gate[data-phase="flood"] .glp-corner,.glp-gate[data-phase="card"] .glp-corner,.glp-gate[data-phase="open"] .glp-corner{opacity:0}
.glp-card{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;opacity:0;pointer-events:none;transition:opacity 500ms ease}
.glp-title{margin:0;font-family:${SERIF};font-weight:400;font-size:clamp(34px,6.4vw,84px);line-height:1.05;letter-spacing:.05em;color:${C.goldLight};opacity:0;transform:translateY(14px);transition:opacity 900ms ease,transform 1300ms cubic-bezier(.2,.7,.1,1)}
.glp-card-rule{width:0;height:1px;margin:22px 0 18px;background:${C.gold};opacity:.8;transition:width 1100ms cubic-bezier(.2,.7,.1,1) 250ms}
.glp-tagline{margin:0;font-size:12px;letter-spacing:.34em;text-transform:uppercase;color:${C.goldLight};opacity:0;transform:translateY(8px);transition:opacity 900ms ease 420ms,transform 1100ms cubic-bezier(.2,.7,.1,1) 420ms}
.glp-gate[data-phase="card"] .glp-card,.glp-gate[data-phase="open"] .glp-card{opacity:1}
.glp-gate[data-phase="card"] .glp-title,.glp-gate[data-phase="open"] .glp-title{opacity:1;transform:none}
.glp-gate[data-phase="card"] .glp-card-rule,.glp-gate[data-phase="open"] .glp-card-rule{width:56px}
.glp-gate[data-phase="card"] .glp-tagline,.glp-gate[data-phase="open"] .glp-tagline{opacity:.75;transform:none}
.glp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.glp-gate,.glp-lotus,.glp-corner,.glp-card,.glp-title,.glp-card-rule,.glp-tagline{transition:none}}
`;

type Phase = "draw" | "hold" | "flood" | "card" | "open";

export default function GildedLotusPreloader({ onDone, title, tagline, meta }: { onDone: () => void; title: string; tagline: string; meta: string }) {
  const seed = 11;
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const linenRef = React.useRef<HTMLCanvasElement | null>(null);
  const inkRef = React.useRef<HTMLCanvasElement | null>(null);
  const goldRef = React.useRef<HTMLCanvasElement | null>(null);
  const lotusRef = React.useRef<SVGSVGElement | null>(null);
  const bloomRef = React.useRef<SVGGElement | null>(null);
  const petalRefs = React.useRef<(SVGGElement | null)[]>([]);
  const [phase, setPhase] = React.useState<Phase>("draw");
  const [pct, setPct] = React.useState(0);
  const rushRef = React.useRef(false);
  const skipRef = React.useRef<(() => void) | null>(null);
  const onDoneRef = React.useRef(onDone);
  onDoneRef.current = onDone;
  const uid = React.useId().replace(/\W/g, "");

  React.useEffect(() => {
    const root = rootRef.current, linen = linenRef.current, inkCanvas = inkRef.current, goldCanvas = goldRef.current, lotus = lotusRef.current;
    if (!root || !linen || !inkCanvas || !goldCanvas || !lotus) return;
    const lc = linen.getContext("2d"), ic = inkCanvas.getContext("2d"), gc = goldCanvas.getContext("2d");
    if (!lc || !ic || !gc) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvasRgb = hex(C.canvas), deepRgb = hex(C.canvasDeep), inkRgb = hex(C.ink), coreRgb = hex(C.inkCore);
    const goldRgb = hex(C.gold), lightRgb = hex(C.goldLight), deepGoldRgb = hex(C.goldDeep);
    let w = 1, h = 1, dpr = 1, cx = 0, cy = 0, rOut = 1, rIn = 1, mx = 0, my = 0, mr = 1, baseY = 0, cover = 1;
    let ringTex: HTMLCanvasElement | null = null, inkTex: HTMLCanvasElement | null = null, rimTex: HTMLCanvasElement | null = null;
    let strokes = strokesFor(seed, 10), rays = raysFor(seed + 3, 10);
    const rough = roughness(seed + 5, 220), roughIn = roughness(seed + 8, 180), roughOut = roughness(seed + 9, 180);
    let raf = 0, last = performance.now(), started = last, shown = 0, pctLast = -1;
    let local: Phase = "draw", holdAt = 0, floodAt = 0, cardAt = 0, light = -1.05, lastBloom = -1, lastRise = -1, finished = false;
    let flakes: { x: number; y: number; vx: number; vy: number; rot: number; vr: number; s: number; life: number; age: number; tone: number }[] = [];
    const setLocal = (p: Phase) => { local = p; setPhase(p); };
    const tone = (t: number) => (t < 0.5 ? mix(deepGoldRgb, goldRgb, t * 2) : mix(goldRgb, lightRgb, (t - 0.5) * 2));
    const rad = (d: number) => (d * Math.PI) / 180;
    const tracePoly = (ctx: CanvasRenderingContext2D, pts: number[]) => {
      const n = pts.length / 2;
      ctx.moveTo((pts[0] + pts[n * 2 - 2]) / 2, (pts[1] + pts[n * 2 - 1]) / 2);
      for (let i = 0; i < n; i++) { const j = (i + 1) % n; ctx.quadraticCurveTo(pts[i * 2], pts[i * 2 + 1], (pts[i * 2] + pts[j * 2]) / 2, (pts[i * 2 + 1] + pts[j * 2 + 1]) / 2); }
      ctx.closePath();
    };

    const paintLinen = () => {
      lc.setTransform(dpr, 0, 0, dpr, 0, 0);
      lc.fillStyle = C.canvas; lc.fillRect(0, 0, w, h);
      const wash = lc.createRadialGradient(cx, cy, rOut * 0.2, cx, cy, Math.hypot(w, h) * 0.6);
      wash.addColorStop(0, rgba(mix(canvasRgb, [255, 255, 255], 0.22), 1)); wash.addColorStop(0.45, rgba(canvasRgb, 1)); wash.addColorStop(1, rgba(deepRgb, 1));
      lc.fillStyle = wash; lc.fillRect(0, 0, w, h);
      const r = rnd(seed + 21);
      for (let i = 0; i < 14; i++) {
        const x = r() * w, y = r() * h, rr = (0.12 + r() * 0.3) * Math.max(w, h);
        const g = lc.createRadialGradient(x, y, 0, x, y, rr); const lp = r() < 0.5;
        g.addColorStop(0, lp ? "rgba(255,255,255,0.06)" : rgba(deepRgb, 0.09)); g.addColorStop(1, "rgba(0,0,0,0)");
        lc.fillStyle = g; lc.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      }
      const threads = Math.round(w * 1.4);
      for (let i = 0; i < threads; i++) {
        const x = Math.floor(r() * w) + 0.5, y = r() * h, len = 14 + r() * 160, l = r() < 0.5;
        lc.strokeStyle = l ? "rgba(255,255,255," + (0.05 + r() * 0.07) + ")" : rgba(deepRgb, 0.12 + r() * 0.12);
        lc.lineWidth = 1; lc.beginPath(); lc.moveTo(x, y); lc.lineTo(x, y + len); lc.stroke();
      }
      for (let i = 0; i < (w * h) / 60; i++) { lc.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.08)" : rgba(deepRgb, 0.14); lc.fillRect(r() * w, r() * h, 1, 1); }
    };

    const paintInkTex = () => {
      const pad = 1.12; const size = Math.max(8, Math.round(mr * pad * 2 * dpr));
      inkTex = document.createElement("canvas"); inkTex.width = size; inkTex.height = size;
      const t = inkTex.getContext("2d"); if (!t) return;
      const R = mr * pad; t.setTransform(dpr, 0, 0, dpr, 0, 0);
      t.fillStyle = C.inkCore; t.beginPath(); t.arc(R, R, R, 0, Math.PI * 2); t.fill();
      const r = rnd(seed + 33);
      for (let i = 0; i < 110; i++) {
        const a = r() * Math.PI * 2, d = Math.sqrt(r()) * mr * 0.95, x = R + Math.cos(a) * d, y = R + Math.sin(a) * d, rr = mr * (0.06 + r() * 0.3);
        const g = t.createRadialGradient(x, y, 0, x, y, rr); const dark = r() < 0.62;
        g.addColorStop(0, dark ? rgba(inkRgb, 0.28 + r() * 0.3) : rgba(mix(coreRgb, [255, 255, 255], 0.18), 0.22 + r() * 0.2)); g.addColorStop(1, "rgba(0,0,0,0)");
        t.fillStyle = g; t.fillRect(x - rr, y - rr, rr * 2, rr * 2);
      }
      const edge = t.createRadialGradient(R, R, mr * 0.45, R, R, mr * 1.02);
      edge.addColorStop(0, rgba(inkRgb, 0)); edge.addColorStop(0.62, rgba(inkRgb, 0.55)); edge.addColorStop(1, rgba(inkRgb, 0.97));
      t.fillStyle = edge; t.fillRect(0, 0, R * 2, R * 2);
    };

    const paintRingTex = () => {
      ringTex = document.createElement("canvas"); ringTex.width = Math.round(w * dpr); ringTex.height = Math.round(h * dpr);
      const t = ringTex.getContext("2d"); if (!t) return;
      t.setTransform(dpr, 0, 0, dpr, 0, 0);
      const band = rOut - rIn;
      const outer = blot(cx, cy, rOut, roughOut, 0.42, 0), inner = blot(cx, cy, rIn, roughIn, 0.3, 2);
      t.beginPath(); tracePoly(t, outer); tracePoly(t, inner);
      const leaf = t.createRadialGradient(cx, cy, rIn * 0.96, cx, cy, rOut * 1.02);
      leaf.addColorStop(0, rgba(mix(goldRgb, deepGoldRgb, 0.55), 1)); leaf.addColorStop(0.18, rgba(mix(goldRgb, deepGoldRgb, 0.15), 1));
      leaf.addColorStop(0.55, rgba(mix(goldRgb, lightRgb, 0.22), 1)); leaf.addColorStop(0.85, rgba(goldRgb, 1)); leaf.addColorStop(1, rgba(mix(goldRgb, deepGoldRgb, 0.3), 1));
      t.fillStyle = leaf; t.fill("evenodd");
      t.save(); t.beginPath(); tracePoly(t, outer); tracePoly(t, inner); t.clip("evenodd");
      const sheets = rnd(seed + 61);
      for (let a = GLP_START - 2; a < GLP_START + GLP_SWEEP + 2; a += 7 + sheets() * 9) {
        const span = 6 + sheets() * 10; const lighter = sheets() < 0.5;
        t.fillStyle = lighter ? rgba(lightRgb, 0.05 + sheets() * 0.1) : rgba(deepGoldRgb, 0.06 + sheets() * 0.12);
        t.beginPath(); t.moveTo(cx, cy); t.arc(cx, cy, rOut * 1.2, rad(a), rad(a + span)); t.closePath(); t.fill();
      }
      t.restore();
      t.lineCap = "butt";
      for (let i = 0; i < strokes.count; i++) {
        const a = rad(strokes.a[i]), ca = Math.cos(a), sa = Math.sin(a), r0 = rIn + strokes.r0[i] * band, r1 = rIn + strokes.r1[i] * band;
        t.strokeStyle = rgba(tone(strokes.tone[i]), strokes.alpha[i]); t.lineWidth = strokes.width[i];
        t.beginPath(); t.moveTo(cx + ca * r0, cy + sa * r0); t.lineTo(cx + ca * r1, cy + sa * r1); t.stroke();
      }
      t.globalCompositeOperation = "destination-out"; t.fillStyle = "rgba(0,0,0,1)";
      t.beginPath(); t.moveTo(cx, cy); t.arc(cx, cy, rOut * 1.5, rad(GLP_START + GLP_SWEEP), rad(GLP_START - 3 + 360)); t.closePath(); t.fill();
      const slices = 26;
      for (let i = 0; i < slices; i++) {
        const a0 = GLP_START - 3 + ((TAPER + 3) * i) / slices, a1 = a0 + (TAPER + 3) / slices + 0.15;
        t.fillStyle = "rgba(0,0,0," + (1 - easeInOut(i / slices)) + ")";
        t.beginPath(); t.moveTo(cx, cy); t.arc(cx, cy, rOut * 1.3, rad(a0), rad(a1)); t.closePath(); t.fill();
      }
      t.globalCompositeOperation = "source-over";
    };

    const placeLotus = () => {
      const unit = mr * 0.0064;
      lotus.style.left = mx - 120 * unit + "px"; lotus.style.top = baseY - 118 * unit + "px";
      lotus.style.width = 240 * unit + "px"; lotus.style.height = 138 * unit + "px";
    };

    const layout = () => {
      const rect = root.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width)); h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(3600000 / (w * h)));
      for (const c of [linen, inkCanvas, goldCanvas]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      const U = Math.min(w * 0.53, h * 0.48);
      cx = w / 2; cy = h > w * 1.2 ? h * 0.45 : h * 0.47; rOut = U * 0.9; rIn = U * 0.6; mx = cx; my = cy + U * 0.02; mr = U * 0.5; baseY = my + mr * 0.58;
      cover = Math.hypot(Math.max(mx, w - mx), Math.max(my, h - my)) * 1.32;
      strokes = strokesFor(seed, Math.round(clamp(rOut * 5.2, 1200, 3400))); rays = raysFor(seed + 3, 440);
      paintLinen(); paintInkTex(); paintRingTex();
      rimTex = document.createElement("canvas"); rimTex.width = rimTex.height = Math.max(8, Math.round(mr * 3.2 * dpr));
      placeLotus(); lastBloom = -1; lastRise = -1;
    };

    const spawnFlakes = (ld: number) => {
      const r = rnd(seed + 77); flakes = [];
      const n = Math.round(clamp(rOut * 0.9, 120, 320));
      for (let i = 0; i < n; i++) {
        const a = rad(GLP_START + r() * Math.max(10, ld - GLP_START)), rr = rIn + r() * (rOut - rIn);
        flakes.push({ x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr, vx: (r() - 0.5) * 18 + Math.cos(a) * 10, vy: -22 - r() * 50, rot: r() * Math.PI, vr: (r() - 0.5) * 4, s: 1.5 + r() * r() * 5, life: 1400 + r() * 1600, age: -r() * 900, tone: r() });
      }
    };

    const drawInk = (now: number, r: number, amp: number, stem: number, ink: number, rimAlpha: number, glow: number) => {
      ic.setTransform(1, 0, 0, 1, 0, 0); ic.clearRect(0, 0, inkCanvas.width, inkCanvas.height); ic.setTransform(dpr, 0, 0, dpr, 0, 0);
      const ph = now / 1000;
      if (ink > 0.05 && r < cover) {
        const top = my + Math.min(r, mr) * 0.88, wTop = mr * 0.085, wBot = mr * 0.14;
        const g = ic.createLinearGradient(0, top, 0, h);
        g.addColorStop(0, rgba(inkRgb, 0.3 * ink)); g.addColorStop(0.35, rgba(inkRgb, 0.16 * ink)); g.addColorStop(1, rgba(inkRgb, 0.05 * ink));
        ic.fillStyle = g; ic.beginPath(); ic.moveTo(mx - wTop, top); ic.lineTo(mx + wTop, top); ic.lineTo(mx + wBot, h + 2); ic.lineTo(mx - wBot, h + 2); ic.closePath(); ic.fill();
        const soft = ic.createLinearGradient(mx - wBot, 0, mx + wBot, 0);
        soft.addColorStop(0, rgba(canvasRgb, 1)); soft.addColorStop(0.3, rgba(canvasRgb, 0)); soft.addColorStop(0.7, rgba(canvasRgb, 0)); soft.addColorStop(1, rgba(canvasRgb, 1));
        ic.globalCompositeOperation = "destination-out"; ic.fillStyle = soft; ic.fillRect(mx - wBot, top, wBot * 2, h - top + 2); ic.globalCompositeOperation = "source-over";
      }
      if (r > 0.5) {
        for (let i = 5; i >= 1; i--) {
          const bleed = blot(mx, my, r * (1 + 0.019 * i), rough, amp * (1 + 0.12 * i), ph * 0.6 + i * 0.35);
          ic.fillStyle = rgba(inkRgb, 0.07 + (5 - i) * 0.02); ic.beginPath(); tracePoly(ic, bleed); ic.fill();
        }
        const edge = blot(mx, my, r, rough, amp, ph * 0.6 + 0.8);
        ic.save(); ic.beginPath(); tracePoly(ic, edge); ic.clip();
        if (inkTex) { const k = r * 1.12; ic.drawImage(inkTex, mx - k, my - k, k * 2, k * 2); } else { ic.fillStyle = C.ink; ic.fillRect(0, 0, w, h); }
        ic.restore();
      }
      if (glow > 0.01 && r < cover) {
        const gy = baseY - mr * 0.26; const g = ic.createRadialGradient(mx, gy, 0, mx, gy, mr * 0.5);
        g.addColorStop(0, "rgba(255,246,240," + 0.2 * glow + ")"); g.addColorStop(0.5, "rgba(255,240,236," + 0.06 * glow + ")"); g.addColorStop(1, "rgba(255,255,255,0)");
        ic.fillStyle = g; ic.beginPath(); ic.arc(mx, gy, mr * 0.5, 0, Math.PI * 2); ic.fill();
      }
      if (stem > 0) {
        const topY = baseY + (h + 4 - baseY) * (1 - stem); const g = ic.createLinearGradient(0, baseY, 0, h);
        g.addColorStop(0, rgba(lightRgb, 1)); g.addColorStop(0.25, rgba(goldRgb, 1)); g.addColorStop(1, rgba(deepGoldRgb, 0.9));
        ic.lineCap = "round"; ic.strokeStyle = g; ic.lineWidth = Math.max(1.6, mr * 0.011);
        ic.beginPath(); ic.moveTo(mx, topY); ic.lineTo(mx, h + 4); ic.stroke();
      }
      if (rimAlpha > 0.01 && r > 0.5 && rimTex) {
        const rr = Math.min(r, mr * 1.3), half = rimTex.width / dpr / 2, t = rimTex.getContext("2d");
        if (t) {
          t.setTransform(1, 0, 0, 1, 0, 0); t.clearRect(0, 0, rimTex.width, rimTex.height); t.setTransform(dpr, 0, 0, dpr, 0, 0);
          const g = t.createRadialGradient(half, half, rr * 0.88, half, half, rr * 1.14);
          g.addColorStop(0, rgba(lightRgb, 0)); g.addColorStop(0.45, rgba(lightRgb, 0.4 * rimAlpha)); g.addColorStop(0.62, rgba(goldRgb, 0.22 * rimAlpha)); g.addColorStop(1, rgba(goldRgb, 0));
          t.fillStyle = g; t.beginPath(); t.arc(half, half, rr * 1.15, Math.PI, Math.PI * 2); t.closePath(); t.fill();
          const fall = t.createLinearGradient(0, half - rr * 1.15, 0, half);
          fall.addColorStop(0, "rgba(0,0,0,0)"); fall.addColorStop(0.55, "rgba(0,0,0,0.35)"); fall.addColorStop(1, "rgba(0,0,0,1)");
          t.globalCompositeOperation = "destination-out"; t.fillStyle = fall; t.fillRect(0, 0, half * 2, half * 2); t.globalCompositeOperation = "source-over";
          ic.drawImage(rimTex, mx - half, my - half, half * 2, half * 2);
        }
      }
    };

    const drawGold = (now: number, dt: number, ld: number, alpha: number, flash: number) => {
      gc.setTransform(1, 0, 0, 1, 0, 0); gc.clearRect(0, 0, goldCanvas.width, goldCanvas.height);
      if (alpha <= 0.01 && !flakes.length) return;
      gc.setTransform(dpr, 0, 0, dpr, 0, 0); gc.globalAlpha = alpha;
      const band = rOut - rIn, solidTo = ld - SOLID_LAG;
      if (ringTex && solidTo > GLP_START - 3) {
        gc.save(); gc.beginPath(); gc.moveTo(cx, cy); gc.arc(cx, cy, rOut * 1.5, rad(GLP_START - 4), rad(solidTo)); gc.closePath(); gc.clip();
        gc.setTransform(1, 0, 0, 1, 0, 0); gc.drawImage(ringTex, 0, 0); gc.restore(); gc.setTransform(dpr, 0, 0, dpr, 0, 0);
        gc.globalCompositeOperation = "destination-out";
        const slices = 8;
        for (let i = 0; i < slices; i++) {
          const a0 = solidTo - FEATHER + (FEATHER * i) / slices, a1 = a0 + FEATHER / slices + 0.25;
          gc.fillStyle = "rgba(0,0,0," + easeInOut((i + 1) / slices) + ")"; gc.beginPath(); gc.moveTo(cx, cy); gc.arc(cx, cy, rOut * 1.5, rad(a0), rad(a1)); gc.closePath(); gc.fill();
        }
        gc.globalCompositeOperation = "source-over";
      }
      gc.lineCap = "round"; const from = ld - RAY_WINDOW;
      for (let i = 0; i < rays.count; i++) {
        const a = rays.a[i]; if (a < from || a > ld || a < GLP_START - 2) continue;
        const k = (a - from) / RAY_WINDOW, fade = stage(a - GLP_START, 0, TAPER), ra = rad(a), ca = Math.cos(ra), sa = Math.sin(ra);
        const r0 = rIn + rays.r0[i] * band, r1 = rIn + rays.r1[i] * band * (1 - k * 0.35);
        gc.strokeStyle = rgba(tone(rays.tone[i]), rays.alpha[i] * (1 - k * 0.8) * fade); gc.lineWidth = rays.width[i];
        gc.beginPath(); gc.moveTo(cx + ca * r0, cy + sa * r0); gc.lineTo(cx + ca * r1, cy + sa * r1); gc.stroke();
      }
      gc.globalCompositeOperation = "source-atop";
      const lx = Math.cos(light), ly = Math.sin(light);
      const sheen = gc.createLinearGradient(cx - lx * rOut, cy - ly * rOut, cx + lx * rOut, cy + ly * rOut);
      sheen.addColorStop(0, "rgba(40,24,4,0.42)"); sheen.addColorStop(0.5, "rgba(0,0,0,0)"); sheen.addColorStop(1, rgba(lightRgb, 0.5));
      gc.fillStyle = sheen; gc.fillRect(0, 0, w, h);
      if (flash > 0) {
        const fa = rad(GLP_START + GLP_SWEEP * flash), fx = Math.cos(fa), fy = Math.sin(fa);
        const run = gc.createLinearGradient(cx + fy * rOut, cy - fx * rOut, cx - fy * rOut, cy + fx * rOut), peak = Math.sin(flash * Math.PI);
        run.addColorStop(0.4, "rgba(255,255,255,0)"); run.addColorStop(0.5, "rgba(255,252,236," + 0.55 * peak + ")"); run.addColorStop(0.6, "rgba(255,255,255,0)");
        gc.fillStyle = run; gc.beginPath(); gc.moveTo(cx, cy); gc.arc(cx, cy, rOut * 1.5, fa - Math.PI / 2, fa + Math.PI / 2); gc.closePath(); gc.fill();
      }
      gc.globalCompositeOperation = "source-over"; gc.globalAlpha = 1;
      if (flakes.length) {
        const sec = dt / 1000; let alive = 0;
        for (const f of flakes) {
          f.age += dt; if (f.age < 0) { alive++; continue; } if (f.age > f.life) continue; alive++;
          const t = f.age / f.life; f.vy -= 26 * sec; f.vx += Math.sin(now / 350 + f.rot * 3) * 9 * sec; f.x += f.vx * sec; f.y += f.vy * sec; f.rot += f.vr * sec;
          const a = (t < 0.15 ? t / 0.15 : 1 - stage(t, 0.55, 1)) * 0.95;
          gc.save(); gc.translate(f.x, f.y); gc.rotate(f.rot); gc.fillStyle = rgba(tone(f.tone), a); gc.fillRect(-f.s / 2, -f.s * 0.3, f.s, f.s * 0.6); gc.restore();
        }
        if (!alive) flakes = [];
      }
    };

    const updateLotus = (rise: number, bloom: number) => {
      if (rise === lastRise && bloom === lastBloom) return; lastRise = rise; lastBloom = bloom;
      const g = bloomRef.current;
      if (g) { g.setAttribute("transform", "translate(0 " + ((1 - rise) * 10).toFixed(2) + ") scale(" + (0.18 + 0.82 * rise).toFixed(4) + ")"); g.setAttribute("opacity", clamp(rise * 1.6, 0, 1).toFixed(3)); }
      for (let i = 0; i < PETALS.length; i++) {
        const el = petalRefs.current[i]; if (!el) continue;
        const p = PETALS[i], open = openAt(bloom, p.start, p.span), rot = p.angle * (0.06 + 0.94 * open);
        const sx = 0.6 + 0.4 * clamp(open, 0, 1), sy = 0.78 + 0.22 * clamp(open, 0, 1);
        el.setAttribute("transform", "rotate(" + rot.toFixed(2) + ") scale(" + sx.toFixed(3) + " " + sy.toFixed(3) + ")");
      }
    };

    skipRef.current = () => {
      if (local === "draw") rushRef.current = true;
      else if (!finished) { finished = true; setLocal("open"); }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(64, Math.max(0, now - last)); last = now;
      if (local === "draw") {
        const t = (now - started) / 5200;
        let target = simulated(t); if (rushRef.current) target = 100;
        shown = reduced ? target : Math.max(shown, shown + (target - shown) * (rushRef.current ? 0.18 : 0.11));
        if (target >= 100 && shown > 99.6) shown = 100;
        const p = Math.floor(shown); if (p !== pctLast) { pctLast = p; setPct(p); }
        if (shown >= 100) { holdAt = now; setLocal("hold"); }
      } else if (local === "hold" && now - holdAt > HOLD_MS) {
        floodAt = now; if (reduced) { cardAt = now; setLocal("card"); } else { spawnFlakes(lead(1)); setLocal("flood"); }
      } else if (local === "flood" && now - floodAt > FLOOD_MS) { cardAt = now; setLocal("card"); }
      else if (local === "card" && now - cardAt > CARD_MS && !finished) { finished = true; setLocal("open"); }

      const p = shown / 100, ld = lead(p), stem = stemAt(p), ink = inkAt(p), rise = riseAt(p), bloom = bloomAt(p);
      light += angleDelta(light, -1.05 + Math.sin(now / 5200) * 0.22) * (reduced ? 1 : 0.07);
      let r = mr * ink, amp = 1, ringAlpha = 1, rim = ink, flash = 0, stemNow = stem;
      if (local === "hold") flash = clamp((now - holdAt) / 1000, 0, 1);
      else if (local === "flood") {
        const k = easeInOut((now - floodAt) / FLOOD_MS);
        r = mr + (cover - mr) * k; amp = 1 + 2.2 * k; ringAlpha = 1 - stage(k, 0.1, 0.7); rim = 1 - stage(k, 0, 0.35); stemNow = 1 - easeInOut(stage(k, 0.05, 0.75));
      } else if (local === "card" || local === "open") { r = cover; amp = 3; ringAlpha = 0; rim = 0; stemNow = 0; }
      drawInk(now, r, amp, stemNow, ink, rim, local === "draw" || local === "hold" ? rise : 0);
      drawGold(now, dt, ld, ringAlpha, flash);
      updateLotus(rise, bloom);
    };

    layout(); started = performance.now(); last = started; raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(() => layout()); ro.observe(root);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  React.useEffect(() => {
    if (phase !== "open") return;
    const t = setTimeout(() => onDoneRef.current(), OPEN_MS);
    return () => clearTimeout(t);
  }, [phase]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") skipRef.current?.(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const count = (pct < 10 ? "00" : pct < 100 ? "0" : "") + pct;
  const gF = uid + "-pf", gB = uid + "-pb", gG = uid + "-pg";
  return (
    <div ref={rootRef} className="glp-gate" data-phase={phase} role="progressbar" aria-label="Loading portfolio" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} tabIndex={0}
      onClick={() => skipRef.current?.()} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); skipRef.current?.(); } }}>
      <style>{CSS}</style>
      <canvas ref={linenRef} className="glp-layer" aria-hidden="true" />
      <canvas ref={inkRef} className="glp-layer" aria-hidden="true" />
      <canvas ref={goldRef} className="glp-layer" aria-hidden="true" />
      <svg ref={lotusRef} className="glp-lotus" viewBox="-120 -118 240 138" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gF} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.petalTip} /><stop offset="0.12" stopColor={C.petalBase} /><stop offset="0.34" stopColor={C.petal} /><stop offset="0.88" stopColor={C.petal} /><stop offset="1" stopColor={C.petalBase} /></linearGradient>
          <linearGradient id={gB} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.petalTip} /><stop offset="0.16" stopColor={C.petalBase} /><stop offset="0.44" stopColor={C.petal} /><stop offset="0.82" stopColor={C.petalBase} /><stop offset="1" stopColor={C.petalTip} /></linearGradient>
          <linearGradient id={gG} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={C.goldDeep} /><stop offset="0.5" stopColor={C.goldLight} /><stop offset="1" stopColor={C.gold} /></linearGradient>
        </defs>
        <g ref={bloomRef} opacity="0">
          {PETALS.map((p, i) => (
            <g key={i} ref={(el) => { petalRefs.current[i] = el; }}>
              <path className="glp-petal" d={petalPath(p.length, p.width)} fill={"url(#" + (p.row === "back" || p.row === "outer" ? gB : gF) + ")"} stroke={C.petalTip} strokeOpacity={p.row === "front" ? 0.28 : 0.42} strokeWidth="0.55" strokeLinejoin="round" />
              {p.row !== "front" ? <path d={petalPath(p.length, p.width)} fill="#2a1418" opacity={p.row === "mid" ? 0.08 : 0.16} /> : null}
              <path d={veinPath(p.length)} fill="none" stroke={C.petalTip} strokeOpacity="0.22" strokeWidth="0.5" />
            </g>
          ))}
          <path d="M-7 3C-13 0 -16 -7 -10 -9M7 3C13 0 16 -7 10 -9" fill="none" stroke={"url(#" + gG + ")"} strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="0" cy="2.2" rx="5.5" ry="2.4" fill={"url(#" + gG + ")"} />
        </g>
      </svg>
      <div className="glp-corner glp-tl" aria-hidden="true"><span>{meta}</span></div>
      <div className="glp-corner glp-bl" aria-hidden="true"><span>Click to skip</span></div>
      <div className="glp-corner glp-br" aria-hidden="true"><span className="glp-rule" /><span className="glp-count">{count}<small>%</small></span></div>
      <div className="glp-card" aria-hidden={phase !== "card"}>
        <h2 className="glp-title">{title}</h2><span className="glp-card-rule" />
        <p className="glp-tagline">{tagline}</p>
      </div>
      <span className="glp-sr" aria-live="polite">{phase === "draw" ? "" : title}</span>
    </div>
  );
}
