/*!
 * File Upload · Motionmart · Airpost pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A drag-and-drop file uploader as pneumatic tube post. Every file is loaded into a capsule that waits on the shelf,
 * goes into the intake and rides up the glass tube as it uploads: its height in the tube is the real upload progress
 * (pass your own upload function and call progress()). When the upload finishes the last stretch is a real ride, with
 * the air cushion and a bump on the buffer, and the capsule joins the others in the receiver. A failed upload drops
 * back down and offers Retry. Files go one at a time, as capsules cannot pass each other in a tube.
 * Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface FileUploadOptions {
  /**
   * Upload one file: call progress(0..1) as it goes and resolve when the server has it. Without it the uploads are
   * simulated (about 2.5 MB a second), so the component can be tried as is.
   */
  upload?: (file: File, progress: (p: number) => void, signal: AbortSignal) => Promise<unknown>;
  /** The file input's accept list, e.g. "image/*,.pdf". */
  accept?: string;
  /** Largest file in bytes; bigger files are refused with a message. Default 50 MB. */
  maxSize?: number;
  title?: string;
  dark?: boolean;
  /** Width in px. Default 720. */
  width?: number;
  note?: string;
  onSent?: (file: File) => void;
  onError?: (file: File, error: unknown) => void;
  /** Showcase: loads three sample files and sends them, then starts again, every N ms while visible. */
  autoplay?: number | false;
}
export interface FileUpload {
  add(files: File[] | FileList): void;
  clear(): void;
  destroy(): void;
}

/** Bytes as a short label: 940 B, 12.4 KB, 3.1 MB. */
export function formatBytes(n: number): string {
  if (n < 1000) return `${n} B`;
  const u = ['KB', 'MB', 'GB', 'TB'];
  let v = n / 1000, i = 0;
  while (v >= 1000 && i < u.length - 1) {
    v /= 1000;
    i++;
  }
  return `${v >= 100 ? Math.round(v) : v.toFixed(1)} ${u[i]}`;
}
/** Overall progress, weighted by size: what share of all the bytes has arrived. */
export function totalProgress(items: { size: number; p: number }[]): number {
  const all = items.reduce((s, f) => s + f.size, 0);
  if (!all) return items.length && items.every((f) => f.p >= 1) ? 1 : 0;
  return items.reduce((s, f) => s + f.size * Math.min(1, Math.max(0, f.p)), 0) / all;
}
/** The short code printed on a capsule: the file's extension, up to four letters. */
export const fileTag = (name: string) => (/\.([a-z0-9]{1,4})$/i.exec(name)?.[1] ?? 'FILE').toUpperCase();

const STYLE = `
.mmxbu .mmxbu__head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:2px 2px 12px}
.mmxbu .mmxbu__h{margin:0;font-size:18px;font-weight:500}
.mmxbu .mmxbu__zone{position:relative;border-radius:16px;background:var(--mmxb-raise);box-shadow:inset 0 0 0 1px var(--mmxb-line);padding:8px 8px 4px;transition:box-shadow .2s}
.mmxbu .mmxbu__zone.is-over{box-shadow:inset 0 0 0 2px var(--mmxb-a)}
.mmxbu .mmxbu__drop{position:absolute;left:14px;top:12px;margin:0;color:var(--mmxb-soft);font-size:13px}
.mmxbu .mmxbu__bar{display:flex;align-items:center;gap:10px;margin-top:14px;flex-wrap:wrap}
.mmxbu .mmxbu__now{flex:1;min-width:0;margin:0;color:var(--mmxb-soft);font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mmxbu .mmxbu__list{list-style:none;margin:10px 0 0;padding:0;min-height:110px;max-height:148px;overflow:auto}
.mmxbu .mmxbu__row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:12px;min-height:36px;padding:0 4px;border-top:1px solid var(--mmxb-line);font-size:13.5px}
.mmxbu .mmxbu__name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mmxbu .mmxbu__size{color:var(--mmxb-faint);font-variant-numeric:tabular-nums}
.mmxbu .mmxbu__st{min-width:64px;text-align:right;color:var(--mmxb-soft);font-variant-numeric:tabular-nums}
.mmxbu .mmxbu__row.is-sent .mmxbu__st{color:var(--mmxb-ok)}
.mmxbu .mmxbu__row.is-fail .mmxbu__st{color:var(--mmxb-bad)}
.mmxbu .mmxbu__retry{margin-left:8px;text-decoration:underline;text-underline-offset:2px;color:var(--mmxb-tx)}
@media (max-width:620px){.mmxbu.mmxb-card{padding:14px;border-radius:16px}.mmxbu .mmxbu__h{font-size:16px}.mmxbu .mmxb-big{font-size:28px}.mmxbu .mmxbu__drop{display:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmxbu-css')) return;
  const s = document.createElement('style');
  s.id = 'mmxbu-css';
  s.textContent = STYLE;
  document.head.appendChild(s);
}

const SAMPLE = [
  { name: 'Quarterly report.pdf', size: 2_400_000 },
  { name: 'Site photos.zip', size: 6_800_000 },
  { name: 'Logo.png', size: 340_000 },
];

// ---- Airpost kit (pneumatic tube post: glass tubes, capsules driven by air pressure, diverters, steel stations) ----
const AIRPOST_CSS = `
.mmxb,.mmxb *,.mmxb *::before,.mmxb *::after{box-sizing:border-box}
.mmxb{--mmxb-a:var(--airpost-accent,#08c048);--mmxb-ink:var(--airpost-ink,#03140a);--mmxb-tx:#eeeff1;--mmxb-soft:rgb(238 239 241/.64);--mmxb-faint:rgb(238 239 241/.42);
--mmxb-line:rgb(255 255 255/.1);--mmxb-card:#111214;--mmxb-raise:#1d1e21;--mmxb-shadow:rgb(0 0 0/.5);--mmxb-at:color-mix(in srgb,var(--mmxb-a) 70%,#fff);
--mmxb-edge:rgb(255 255 255/.3);--mmxb-in:rgb(12 13 15/.62);--mmxb-hi:rgb(255 255 255/.42);--mmxb-cast:rgb(0 0 0/.5);--mmxb-ok:#7fd49a;--mmxb-bad:#ff7a6e;
--mmxb-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmxb-tx);text-wrap:pretty}
:where([data-theme=light]) .mmxb:not(.mmxb--dark):not(:where([data-theme=dark]) .mmxb),.mmxb.mmxb--light{--mmxb-tx:#1a1b1d;--mmxb-soft:rgb(26 27 29/.64);--mmxb-faint:rgb(26 27 29/.46);
--mmxb-line:rgb(20 22 26/.12);--mmxb-card:#ffffff;--mmxb-raise:#f2f3f4;--mmxb-shadow:rgb(20 22 30/.22);--mmxb-at:color-mix(in srgb,var(--mmxb-a) 62%,#000);
--mmxb-edge:rgb(20 24 30/.34);--mmxb-in:rgb(250 251 252/.72);--mmxb-hi:rgb(255 255 255/.9);--mmxb-cast:rgb(20 24 30/.16);--mmxb-ok:#2f7d3b;--mmxb-bad:#c0392b}
:where(.mmxb) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmxb [hidden]{display:none!important}
.mmxb :focus-visible{outline:2px solid var(--mmxb-at);outline-offset:2px}
.mmxb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmxb .mmxb-note{display:block;margin-top:10px;color:var(--mmxb-faint);font-size:11.5px}
.mmxb.mmxb-card{width:var(--mmxb-w,720px);max-width:100%;padding:20px;border-radius:20px;background:var(--mmxb-card);box-shadow:0 0 0 1px var(--mmxb-line),0 20px 50px -28px var(--mmxb-shadow)}
.mmxb .mmxb-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:38px;padding:0 16px;border-radius:10px;background:var(--mmxb-a);color:var(--mmxb-ink);font-size:14px;font-weight:500;white-space:nowrap;text-decoration:none;
box-shadow:inset 0 1px 0 rgb(255 255 255/.3),inset 0 -1px 0 rgb(0 0 0/.2),0 1px 2px rgb(0 0 0/.3);transition:transform .12s}
.mmxb .mmxb-btn:active{transform:translateY(1px)}
.mmxb .mmxb-btn--q{background:var(--mmxb-raise);color:var(--mmxb-tx);font-weight:400;box-shadow:inset 0 0 0 1px var(--mmxb-line)}
.mmxb .mmxb-btn:disabled{opacity:.4;cursor:default;transform:none}
.mmxb .mmxb-steel{position:relative;border-radius:10px;color:#1b1c1f;
background:repeating-linear-gradient(90deg,rgb(255 255 255/.09) 0 1px,rgb(0 0 0/0) 1px 2px,rgb(0 0 0/.035) 2px 3px),linear-gradient(180deg,#e6e8eb,#c9ccd1 52%,#b1b5bb);
box-shadow:inset 0 1px 0 rgb(255 255 255/.85),inset 0 -1px 0 rgb(0 0 0/.18),0 1px 1px rgb(0 0 0/.35),0 10px 18px -10px rgb(0 0 0/.6)}
.mmxb .mmxb-stage{position:relative;display:block;width:100%;height:auto;overflow:hidden}
.mmxb .mmxb-big{font:300 34px/1 var(--mmxb-num);font-variant-numeric:tabular-nums;letter-spacing:-.01em;color:var(--mmxb-tx)}
.mmxb .mmxb-big small{font-size:13px;letter-spacing:0;color:var(--mmxb-soft);margin-left:6px}
.mmxb .mmxb-field{height:38px;padding:0 12px;border:0;border-radius:10px;background:var(--mmxb-raise);box-shadow:inset 0 0 0 1px var(--mmxb-line);color:var(--mmxb-tx);font:inherit;min-width:0}
.mmxb .t-cast{fill:none;stroke:var(--mmxb-cast)}
.mmxb .t-edge{fill:none;stroke:var(--mmxb-edge)}
.mmxb .t-in{fill:none;stroke:var(--mmxb-in)}
.mmxb .t-hi{fill:none;stroke:var(--mmxb-hi);stroke-linecap:round}
.mmxb .t-sheen{fill:none;stroke:rgb(255 255 255/.06)}
`;
export function airpostInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmxb-css')) return;
  const s = document.createElement('style');
  s.id = 'mmxb-css';
  s.textContent = AIRPOST_CSS;
  document.head.appendChild(s);
}
export const apReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const apClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export function apRoot(cls: string, dark?: boolean) {
  const r = document.createElement('div');
  r.className = `mmxb ${cls}${dark === true ? ' mmxb--dark' : dark === false ? ' mmxb--light' : ''}`;
  return r;
}
export function apEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
const AP_NS = 'http://www.w3.org/2000/svg';
export function apSvg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, parent?: Element): SVGElementTagNameMap[K] {
  const e = document.createElementNS(AP_NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  parent?.appendChild(e);
  return e;
}
/** Showcase timer: the first step comes quickly, it waits under a hovering mouse, and stops for good on a real press or key. */
export function apAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void, first = 600) {
  if (!ms) return () => {};
  let seen = true, hover = false, n = 0, t = 0;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const run = () => {
    if (seen && !hover) fn(n++);
    t = window.setTimeout(run, ms);
  };
  t = window.setTimeout(run, first);
  const enter = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') hover = true;
  };
  const leave = () => {
    hover = false;
  };
  const stop = (e?: Event) => {
    if (e && !e.isTrusted) return;
    clearTimeout(t);
    io?.disconnect();
    el.removeEventListener('pointerdown', stop, true);
    el.removeEventListener('keydown', stop, true);
    el.removeEventListener('pointerenter', enter);
    el.removeEventListener('pointerleave', leave);
  };
  el.addEventListener('pointerdown', stop, true);
  el.addEventListener('keydown', stop, true);
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);
  return () => stop();
}

/* ---------- capsule dynamics (pure, tested in node) ---------- */
/**
 * A capsule in a tube, per unit mass, in px and seconds. The blower's pressure difference across the capsule gives a
 * constant push (`drive` = dP x A / m); air drag grows with the square of speed (`drag`); the felt rings rub the wall
 * (`fric`); in a bend the wall must supply the centripetal force v^2 x kappa, and friction on that adds `bend` x v^2 x
 * kappa. At the terminal the air ahead is trapped and acts as a cushion over the last `cushion` px (pushing back on
 * the drive and damping the speed by `damp`), and the capsule strikes the buffer with restitution `e`.
 */
export interface ApParams {
  drive: number;
  drag: number;
  fric: number;
  bend: number;
  cushion: number;
  /** Damping of the air cushion, 1/s. */
  damp: number;
  e: number;
}
export const AP_PARAMS: ApParams = { drive: 2200, drag: 0.0019, fric: 140, bend: 0.55, cushion: 70, damp: 15, e: 0.32 };
/** Terminal speed in a straight tube: drive = fric + drag v^2. */
export const apTerminal = (p: ApParams = AP_PARAMS) => Math.sqrt(Math.max(0, p.drive - p.fric) / p.drag);
export interface ApState {
  s: number;
  v: number;
  done: boolean;
  hits: number;
}
/** One step of the ride (semi-implicit Euler). `kappa` is the tube's curvature at s (1/px), `L` its length. */
export function apStep(st: ApState, dt: number, L: number, kappa: number, p: ApParams = AP_PARAMS): ApState {
  if (st.done) return st;
  const toEnd = L - st.s;
  // the pressure behind always pushes forward; drag, wall friction and bend friction oppose the motion
  let a = p.drive - Math.sign(st.v) * (p.fric + p.drag * st.v * st.v + p.bend * Math.abs(kappa) * st.v * st.v);
  // the trapped air ahead: as the gap closes it pushes back against the drive and damps the speed
  if (toEnd < p.cushion) {
    const k = 1 - Math.max(0, toEnd) / p.cushion;
    a -= k * (p.drive * 0.85 + p.damp * st.v);
  }
  let v = st.v + a * dt;
  let s = st.s + v * dt;
  let hits = st.hits;
  if (s >= L) {
    s = L;
    v = -Math.abs(v) * p.e;
    hits++;
    if (Math.abs(v) < 40 || hits > 4) return { s: L, v: 0, done: true, hits };
  }
  if (s < 0) {
    s = 0;
    v = 0;
  }
  return { s, v, done: false, hits };
}
/** Simulate a whole ride: the time in seconds, the top speed and the speed it strikes the buffer at (tests, showcase plans). */
export function apRideTime(L: number, kappaAt: (s: number) => number = () => 0, p: ApParams = AP_PARAMS, dt = 1 / 240) {
  let st: ApState = { s: 0, v: 0, done: false, hits: 0 }, t = 0, top = 0, impact = 0;
  while (!st.done && t < 20) {
    const v0 = st.v, h0 = st.hits;
    st = apStep(st, dt, L, kappaAt(st.s), p);
    if (st.hits === 1 && h0 === 0) impact = v0;
    top = Math.max(top, st.v);
    t += dt;
  }
  return { t, top, hits: st.hits, impact };
}
/** Where a capsule should be for a progress value 0..1: the last stretch is kept for the landing, so it lands only at 1. */
export const apProgressToS = (progress: number, L: number, landing = 46) => (progress >= 1 ? L : apClamp(progress, 0, 1) * Math.max(0, L - landing));

/* ---------- tube networks (pure, tested in node) ---------- */
export interface ApGraph {
  /** [a, b, length]: tubes run both ways. */
  edges: [string, string, number][];
}
/** Shortest route by tube length (Dijkstra). Null when the two are not connected. */
export function apShortest(g: ApGraph, from: string, to: string): string[] | null {
  const adj = new Map<string, [string, number][]>();
  for (const [a, b, w] of g.edges) {
    (adj.get(a) ?? adj.set(a, []).get(a)!).push([b, w]);
    (adj.get(b) ?? adj.set(b, []).get(b)!).push([a, w]);
  }
  if (!adj.has(from) || !adj.has(to)) return null;
  const dist = new Map<string, number>([[from, 0]]), prev = new Map<string, string>(), done = new Set<string>();
  while (true) {
    let u: string | null = null, best = Infinity;
    for (const [n, d] of dist) {
      if (!done.has(n) && d < best) {
        best = d;
        u = n;
      }
    }
    if (u === null) return null;
    if (u === to) break;
    done.add(u);
    for (const [v, w] of adj.get(u) ?? []) {
      const nd = best + w;
      if (nd < (dist.get(v) ?? Infinity)) {
        dist.set(v, nd);
        prev.set(v, u);
      }
    }
  }
  const path = [to];
  while (path[0] !== from) path.unshift(prev.get(path[0]!)!);
  return path;
}
/** The route through every stop in order (each leg the shortest); null if any leg is impossible. */
export function apRouteVia(g: ApGraph, stops: string[]): string[] | null {
  let out: string[] = [];
  for (let i = 1; i < stops.length; i++) {
    const leg = apShortest(g, stops[i - 1]!, stops[i]!);
    if (!leg) return null;
    out = out.length ? out.concat(leg.slice(1)) : leg;
  }
  return stops.length === 1 ? [stops[0]!] : out;
}
/** How each diverter must be set for a route: for every junction the route passes through, the node it leaves toward. */
export function apDiverters(route: string[], junctions: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  route.forEach((n, i) => {
    if (junctions.includes(n) && i + 1 < route.length) out[n] = route[i + 1]!;
  });
  return out;
}

/* ---------- glass tubes and capsules (SVG) ---------- */
let apUid = 0;
export interface ApStage {
  svg: SVGSVGElement;
  back: SVGGElement;
  mid: SVGGElement;
  front: SVGGElement;
  defs: SVGDefsElement;
  id: string;
}
/** An SVG stage in design units, scaled to its box. Layers: tubes behind, capsules, glass in front. */
export function apStage(w: number, h: number, label?: string): ApStage {
  const id = `mmxb${++apUid}`;
  const svg = apSvg('svg', { viewBox: `0 0 ${w} ${h}`, class: 'mmxb-stage', 'aria-hidden': label ? 'false' : 'true' });
  if (label) {
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', label);
  }
  const defs = apSvg('defs', {}, svg);
  // the capsule body: lit from above, the accent filling it
  const body = apSvg('linearGradient', { id: `${id}-body`, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  apSvg('stop', { offset: 0, style: 'stop-color:color-mix(in srgb,var(--mmxb-a) 62%,#fff)' }, body);
  apSvg('stop', { offset: 0.35, style: 'stop-color:var(--mmxb-a)' }, body);
  apSvg('stop', { offset: 1, style: 'stop-color:color-mix(in srgb,var(--mmxb-a) 62%,#000)' }, body);
  const steel = apSvg('linearGradient', { id: `${id}-steel`, x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
  apSvg('stop', { offset: 0, 'stop-color': '#f1f2f4' }, steel);
  apSvg('stop', { offset: 0.5, 'stop-color': '#b9bdc3' }, steel);
  apSvg('stop', { offset: 1, 'stop-color': '#7d828a' }, steel);
  const back = apSvg('g', {}, svg), mid = apSvg('g', {}, svg), front = apSvg('g', {}, svg);
  return { svg, back, mid, front, defs, id };
}
export interface ApTube {
  path: SVGPathElement;
  L: number;
  at(s: number): { x: number; y: number; a: number };
  kappa(s: number): number;
}
/**
 * A glass tube along an SVG path: a contact shadow on the panel, the glass walls, the darker air inside, a sheen and a
 * highlight on the side toward the light (top left), and steel couplings at the given distances.
 */
export function apTube(st: ApStage, d: string, o: { w?: number; couplings?: number[] } = {}): ApTube {
  const w = o.w ?? 24;
  const g = apSvg('g', {}, st.back), f = apSvg('g', {}, st.front);
  // the glass: its shadow on the panel, the lit rim (the full width), the bore inside it a shade darker, a soft sheen
  // and a highlight line on the side toward the light (top left)
  apSvg('path', { d, class: 't-cast', 'stroke-width': w + 2, transform: `translate(${w * 0.14} ${w * 0.3})` }, g);
  apSvg('path', { d, class: 't-edge', 'stroke-width': w }, g);
  const path = apSvg('path', { d, class: 't-in', 'stroke-width': w - 3.5 }, g);
  apSvg('path', { d, class: 't-sheen', 'stroke-width': w * 0.42 }, f);
  apSvg('path', { d, class: 't-hi', 'stroke-width': Math.max(1.4, w * 0.09), transform: `translate(${-w * 0.24} ${-w * 0.26})` }, f);
  let L = 0;
  try {
    L = path.getTotalLength();
  } catch {
    L = 0;
  }
  const N = Math.max(2, Math.ceil(L / 4));
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i <= N; i++) {
    const p = path.getPointAtLength((i / N) * L);
    pts.push({ x: p.x, y: p.y });
  }
  const ang: number[] = pts.map((_p, i) => {
    const a = pts[Math.max(0, i - 1)]!, b = pts[Math.min(N, i + 1)]!;
    return Math.atan2(b.y - a.y, b.x - a.x);
  });
  const kap: number[] = ang.map((_a, i) => {
    if (i === 0 || i === N) return 0;
    let da = ang[i + 1]! - ang[i - 1]!;
    while (da > Math.PI) da -= 2 * Math.PI;
    while (da < -Math.PI) da += 2 * Math.PI;
    return da / ((2 * L) / N);
  });
  const idx = (s: number) => apClamp((s / (L || 1)) * N, 0, N);
  const tube: ApTube = {
    path,
    L,
    at(s) {
      const k = idx(s), i = Math.floor(k), j = Math.min(N, i + 1), t = k - i;
      const a = pts[i]!, b = pts[j]!;
      let da = ang[j]! - ang[i]!;
      while (da > Math.PI) da -= 2 * Math.PI;
      while (da < -Math.PI) da += 2 * Math.PI;
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, a: ((ang[i]! + da * t) * 180) / Math.PI };
    },
    kappa: (s) => kap[Math.round(idx(s))] ?? 0,
  };
  for (const c of o.couplings ?? []) {
    const p = tube.at(apClamp(c, 0, L));
    apSvg('rect', { x: -4, y: -w / 2 - 3, width: 8, height: w + 6, rx: 1.5, fill: `url(#${st.id}-steel)`, stroke: 'rgb(0 0 0/.35)', 'stroke-width': 0.6, transform: `translate(${p.x} ${p.y}) rotate(${p.a})` }, f);
  }
  return tube;
}
export interface ApCapsule {
  g: SVGGElement;
  len: number;
  place(x: number, y: number, a: number): void;
  show(on: boolean): void;
  label(s: string): void;
}
/** A capsule: an accent body with steel end caps and felt rings, lit from above, with a shadow on the tube's back wall. */
export function apCapsule(st: ApStage, o: { len?: number; dia?: number; text?: string } = {}): ApCapsule {
  const len = o.len ?? 40, dia = o.dia ?? 16;
  const g = apSvg('g', {}, st.mid);
  apSvg('rect', { x: -len / 2 + 2, y: -dia / 2 + 3, width: len, height: dia, rx: dia / 2, fill: 'rgb(0 0 0/.35)' }, g);
  apSvg('rect', { x: -len / 2, y: -dia / 2, width: len, height: dia, rx: dia / 2, fill: `url(#${st.id}-body)` }, g);
  for (const sx of [-1, 1]) {
    apSvg('rect', { x: sx < 0 ? -len / 2 + 1 : len / 2 - 8, y: -dia / 2 - 1, width: 7, height: dia + 2, rx: 3, fill: `url(#${st.id}-steel)`, stroke: 'rgb(0 0 0/.3)', 'stroke-width': 0.5 }, g);
    apSvg('rect', { x: sx < 0 ? -len / 2 + 8 : len / 2 - 11, y: -dia / 2 - 0.5, width: 3, height: dia + 1, rx: 1, fill: '#3a3530' }, g);
  }
  apSvg('rect', { x: -len / 2 + 11, y: -dia / 2 + 2.2, width: len - 22, height: 1.6, rx: 0.8, fill: 'rgb(255 255 255/.55)' }, g);
  const t = apSvg('text', { x: 0, y: 0.5, 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'font-size': Math.round(dia * 0.52), 'font-weight': 500, style: 'fill:var(--mmxb-ink)' }, g);
  t.textContent = o.text ?? '';
  return {
    g,
    len,
    place(x, y, a) {
      // the capsule is the same at both ends, so turn it end for end when it travels leftward or down:
      // its lit side stays toward the light and its label stays upright
      let r = ((((a + 180) % 360) + 360) % 360) - 180;
      if (r >= 90 || r < -90) r += 180;
      g.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)})`);
    },
    show(on) {
      g.style.display = on ? '' : 'none';
    },
    label(s) {
      t.textContent = s;
    },
  };
}
/**
 * Send a capsule down a tube: it speeds up under the air pressure, slows in the bends, is caught by the air cushion at
 * the end and bumps the buffer. Resolves when it rests. With reduced motion it appears at the end.
 */
export function apRide(tube: ApTube, cap: ApCapsule, o: { from?: number; to?: number; params?: ApParams; flip?: boolean; onMove?: (s: number) => void } = {}): Promise<void> {
  // `to`: stop at a station part way along (a gate there catches it as the buffer does at the end);
  // by default the buffer is where the whole capsule is still inside the tube
  const L = o.to ?? tube.L - cap.len / 2 - 2, p = o.params ?? AP_PARAMS;
  const put = (s: number) => {
    const q = tube.at(s);
    cap.place(q.x, q.y, q.a + (o.flip ? 180 : 0));
    o.onMove?.(s);
  };
  cap.show(true);
  if (apReduced()) {
    put(L);
    return Promise.resolve();
  }
  let st: ApState = { s: o.from ?? 0, v: 0, done: false, hits: 0 };
  put(st.s);
  return new Promise((res) => {
    let last = performance.now();
    const tick = (now: number) => {
      let dt = Math.min(1 / 30, (now - last) / 1000);
      last = now;
      // small fixed steps so the cushion and the buffer stay stable at any frame rate
      while (dt > 0 && !st.done) {
        const h = Math.min(dt, 1 / 240);
        st = apStep(st, h, L, tube.kappa(st.s), p);
        dt -= h;
      }
      put(st.s);
      if (st.done) res();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
/** Keep a capsule chasing a moving target (upload progress): a critically damped spring along the tube. */
export function apFollow(tube: ApTube, cap: ApCapsule, o: { flip?: boolean } = {}) {
  let s = 0, v = 0, target = 0, raf = 0, last = 0;
  const put = () => {
    const q = tube.at(s);
    cap.place(q.x, q.y, q.a + (o.flip ? 180 : 0));
  };
  const tick = (now: number) => {
    const dt = Math.min(1 / 30, (now - last) / 1000);
    last = now;
    const k = 60;
    v += (k * (target - s) - 2 * Math.sqrt(k) * v) * dt;
    s += v * dt;
    put();
    raf = Math.abs(target - s) > 0.3 || Math.abs(v) > 0.5 ? requestAnimationFrame(tick) : 0;
    if (!raf) {
      s = target;
      put();
    }
  };
  cap.show(true);
  put();
  return {
    to(next: number) {
      target = apClamp(next, 0, tube.L - cap.len / 2 - 2);
      if (apReduced()) {
        s = target;
        put();
        return;
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    },
    get s() {
      return s;
    },
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}
// ---- end Airpost kit ----

export function createFileUpload(host: HTMLElement, opts: FileUploadOptions = {}): FileUpload {
  airpostInjectCss();
  injectCss();
  const maxSize = opts.maxSize ?? 50_000_000;
  const root = apRoot('mmxb-card mmxbu', opts.dark);
  if (opts.width) root.style.setProperty('--mmxb-w', `${opts.width}px`);
  const head = apEl('div', 'mmxbu__head');
  const h = apEl('p', 'mmxbu__h', opts.title ?? 'Upload files');
  const big = apEl('p', 'mmxb-big');
  big.style.margin = '0';
  head.append(h, big);
  const zone = apEl('div', 'mmxbu__zone');
  const drop = apEl('p', 'mmxbu__drop', 'Drop files anywhere here');
  const narrow = host.clientWidth ? host.clientWidth < 540 : typeof matchMedia !== 'undefined' && matchMedia('(max-width: 620px)').matches;
  const W = narrow ? 400 : 680, H = narrow ? 304 : 262;
  const st = apStage(W, H);
  zone.append(st.svg, drop);
  const bar = apEl('div', 'mmxbu__bar');
  const now = apEl('p', 'mmxbu__now');
  const input = apEl('input');
  input.type = 'file';
  input.multiple = true;
  if (opts.accept) input.accept = opts.accept;
  input.hidden = true;
  const browse = apEl('button', 'mmxb-btn', 'Browse files');
  const clearBtn = apEl('button', 'mmxb-btn mmxb-btn--q', 'Clear');
  browse.type = clearBtn.type = 'button';
  bar.append(now, clearBtn, browse, input);
  const list = apEl('ul', 'mmxbu__list');
  list.setAttribute('aria-label', 'Files');
  const live = apEl('p', 'mmxb-sr');
  live.setAttribute('aria-live', 'polite');
  const note = apEl('span', 'mmxb-note', opts.note ?? '');
  note.hidden = !opts.note;
  root.append(head, zone, bar, list, live, note);
  host.appendChild(root);

  // the stations: an intake on the left, a receiver with a window on the right, and the shelf of waiting capsules
  // between them (under them on a narrow layout)
  const S = st.back, IX = narrow ? 8 : 52, RX = W - IX - 156, IC = IX + 78, RC = RX + 78;
  apSvg('rect', { x: IX, y: 160, width: 156, height: 94, rx: 12, fill: `url(#${st.id}-steel)`, stroke: 'rgb(0 0 0/.35)', 'stroke-width': 0.8 }, S);
  apSvg('rect', { x: IX + 6, y: 248, width: 144, height: 10, rx: 4, fill: 'rgb(0 0 0/.35)' }, S);
  apSvg('ellipse', { cx: IC, cy: 166, rx: 22, ry: 6, fill: '#0b0c0d' }, S);
  apSvg('rect', { x: IC - 38, y: 214, width: 76, height: 7, rx: 3.5, fill: '#2a2c30' }, S);
  apSvg('rect', { x: RX, y: 160, width: 156, height: 94, rx: 12, fill: `url(#${st.id}-steel)`, stroke: 'rgb(0 0 0/.35)', 'stroke-width': 0.8 }, S);
  apSvg('rect', { x: RX + 6, y: 248, width: 144, height: 10, rx: 4, fill: 'rgb(0 0 0/.35)' }, S);
  apSvg('rect', { x: RX + 18, y: 188, width: 120, height: 56, rx: 8, fill: '#0e0f11', stroke: 'rgb(0 0 0/.5)', 'stroke-width': 1 }, S);
  const landed = apSvg('g', {}, S);
  const shelfY = narrow ? H - 26 : 238;
  if (narrow) apSvg('rect', { x: 16, y: H - 12, width: W - 32, height: 4, rx: 2, fill: 'var(--mmxb-cast)' }, S);
  else apSvg('rect', { x: IX + 170, y: 252, width: RX - IX - 184, height: 4, rx: 2, fill: 'var(--mmxb-cast)' }, S);
  const tube = apTube(st, `M${IC} 166 V 100 Q${IC} 40 ${IC + 60} 40 H ${RC - 60} Q ${RC} 40 ${RC} 100 V 164`, { w: 36, couplings: [8, 170, RC - IC + 140] });
  const shelfX = (i: number) => (narrow ? 56 + i * 72 : IX + 210 + i * 70);

  interface Item {
    file: File;
    p: number;
    state: 'wait' | 'up' | 'sent' | 'fail';
    row: HTMLLIElement;
    stEl: HTMLSpanElement;
    cap: ApCapsule;
    ctl?: AbortController;
  }
  const items: Item[] = [];
  let running = false, alive = true, sentCount = 0;

  const drawLanded = () => {
    landed.replaceChildren();
    const n = Math.min(sentCount, 5);
    for (let i = 0; i < n; i++) {
      const y = 232 - i * 9;
      apSvg('rect', { x: RX + 34 + (i % 2) * 6, y, width: 82, height: 8, rx: 4, style: 'fill:color-mix(in srgb,var(--mmxb-a) 82%,#000)' }, landed);
      apSvg('rect', { x: RX + 42 + (i % 2) * 6, y: y + 1.4, width: 62, height: 1.3, rx: 0.6, fill: 'rgb(255 255 255/.4)' }, landed);
    }
  };
  const shelve = () => {
    let i = 0;
    for (const it of items) {
      if (it.state !== 'wait') continue;
      if (i < 4) {
        it.cap.show(true);
        it.cap.place(shelfX(i), shelfY, 0);
      } else it.cap.show(false);
      i++;
    }
  };
  const render = () => {
    const p = totalProgress(items.map((x) => ({ size: x.file.size, p: x.state === 'sent' ? 1 : x.p })));
    big.replaceChildren(document.createTextNode(`${Math.round(p * 100)}%`));
    const sm = apEl('small', '', items.length ? `${sentCount} of ${items.length} sent` : 'No files yet');
    big.appendChild(sm);
    const cur = items.find((x) => x.state === 'up');
    now.textContent = cur ? `Sending ${cur.file.name}, ${formatBytes(cur.file.size)}` : items.length && sentCount === items.length ? 'Every file arrived.' : 'Files go up the tube one at a time.';
    for (const it of items) {
      it.row.className = `mmxbu__row${it.state === 'sent' ? ' is-sent' : it.state === 'fail' ? ' is-fail' : ''}`;
      if (it.state === 'fail') continue;
      it.stEl.textContent = it.state === 'sent' ? 'Sent' : it.state === 'up' ? `${Math.round(it.p * 100)}%` : 'Waiting';
    }
  };
  const simulate = (file: File, progress: (p: number) => void, signal: AbortSignal) =>
    new Promise<void>((res, rej) => {
      const ms = Math.max(1300, (file.size / 2_500_000) * 1000);
      const t0 = performance.now();
      const iv = window.setInterval(() => {
        const p = Math.min(1, (performance.now() - t0) / ms);
        progress(p);
        if (p >= 1) {
          clearInterval(iv);
          res();
        }
      }, 90);
      signal.addEventListener('abort', () => {
        clearInterval(iv);
        rej(new Error('aborted'));
      });
    });
  const loadIntake = (cap: ApCapsule) =>
    new Promise<void>((res) => {
      const from = tube.at(0);
      if (apReduced()) {
        cap.place(from.x, from.y, from.a);
        res();
        return;
      }
      // lifted off the shelf, turned upright and dropped into the intake
      const x0 = shelfX(0), y0 = shelfY, t0 = performance.now(), T = 520;
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / T), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        const x = x0 + (from.x - x0) * e, y = y0 + (from.y + 34 - y0) * e - Math.sin(Math.PI * k) * 60;
        cap.place(x, y - 34 * Math.max(0, (k - 0.75) / 0.25), e * from.a);
        if (k < 1) requestAnimationFrame(step);
        else res();
      };
      requestAnimationFrame(step);
    });
  async function run() {
    if (running) return;
    running = true;
    while (alive) {
      const it = items.find((x) => x.state === 'wait');
      if (!it) break;
      it.state = 'up';
      it.p = 0;
      render();
      shelve();
      await loadIntake(it.cap);
      if (!alive) return;
      const follow = apFollow(tube, it.cap);
      const ctl = new AbortController();
      it.ctl = ctl;
      try {
        await (opts.upload ?? simulate)(
          it.file,
          (p) => {
            it.p = apClamp(p, 0, 1);
            follow.to(apProgressToS(Math.min(it.p, 0.999), tube.L));
            render();
          },
          ctl.signal,
        );
        if (!alive) return;
        follow.stop();
        it.p = 1;
        await apRide(tube, it.cap, { from: follow.s });
        if (!alive) return;
        it.state = 'sent';
        it.cap.show(false);
        sentCount++;
        drawLanded();
        live.textContent = `${it.file.name} sent.`;
        opts.onSent?.(it.file);
      } catch (err) {
        follow.to(0);
        if (!alive) return;
        it.state = 'fail';
        it.stEl.textContent = 'Failed';
        const retry = apEl('button', 'mmxbu__retry', 'Retry');
        retry.type = 'button';
        retry.addEventListener('click', () => {
          retry.remove();
          it.state = 'wait';
          it.p = 0;
          shelve();
          render();
          void run();
        });
        it.stEl.appendChild(retry);
        await new Promise((r) => setTimeout(r, 500));
        it.cap.show(false);
        live.textContent = `${it.file.name} did not upload. Retry is beside it.`;
        if (!ctl.signal.aborted) opts.onError?.(it.file, err);
      }
      render();
    }
    running = false;
    render();
  }
  function add(files: File[] | FileList) {
    const refused: string[] = [];
    for (const file of Array.from(files)) {
      if (file.size > maxSize) {
        refused.push(file.name);
        continue;
      }
      const row = apEl('li', 'mmxbu__row');
      const name = apEl('span', 'mmxbu__name', file.name), size = apEl('span', 'mmxbu__size', formatBytes(file.size)), stEl = apEl('span', 'mmxbu__st');
      row.append(name, size, stEl);
      list.appendChild(row);
      const cap = apCapsule(st, { len: 64, dia: 26, text: fileTag(file.name) });
      items.push({ file, p: 0, state: 'wait', row, stEl, cap });
    }
    if (refused.length) live.textContent = `${refused.join(', ')} ${refused.length > 1 ? 'are' : 'is'} over the ${formatBytes(maxSize)} limit.`;
    shelve();
    render();
    void run();
  }
  function clear() {
    for (const it of items) {
      it.ctl?.abort();
      it.cap.g.remove();
      it.row.remove();
    }
    items.length = 0;
    sentCount = 0;
    drawLanded();
    render();
  }

  browse.addEventListener('click', () => input.click());
  input.addEventListener('change', () => {
    if (input.files?.length) add(input.files);
    input.value = '';
  });
  clearBtn.addEventListener('click', () => {
    clear();
    live.textContent = 'Cleared.';
  });
  let depth = 0;
  root.addEventListener('dragenter', (e) => {
    e.preventDefault();
    depth++;
    zone.classList.add('is-over');
  });
  root.addEventListener('dragover', (e) => e.preventDefault());
  root.addEventListener('dragleave', () => {
    depth = Math.max(0, depth - 1);
    if (!depth) zone.classList.remove('is-over');
  });
  root.addEventListener('drop', (e) => {
    e.preventDefault();
    depth = 0;
    zone.classList.remove('is-over');
    if (e.dataTransfer?.files.length) add(e.dataTransfer.files);
  });
  drawLanded();
  render();

  const sample = () => SAMPLE.map((f) => new File([new Uint8Array(Math.min(f.size, 64))], f.name, { type: 'application/octet-stream' }));
  const sizes = new Map(SAMPLE.map((f) => [f.name, f.size]));
  // sample files are tiny in memory; give them their listed sizes for the labels and the timing
  const sampleFiles = () =>
    sample().map((f) => {
      Object.defineProperty(f, 'size', { value: sizes.get(f.name) ?? f.size });
      return f;
    });
  const stopAuto = apAutoplay(
    root,
    opts.autoplay,
    (n) => {
      if (n === 0) add(sampleFiles());
      else if (!running && items.length && sentCount === items.length && n % 6 === 0) {
        clear();
        add(sampleFiles());
      }
    },
    300,
  );

  return {
    add,
    clear,
    destroy() {
      alive = false;
      stopAuto();
      for (const it of items) it.ctl?.abort();
      root.remove();
    },
  };
}

/** Recolor: Airpost components read --airpost-accent / --airpost-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--airpost-accent': accent, '--airpost-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  // the ink with more contrast: near-black above a luminance of about 0.2, white below
  return L > 0.2 ? '#03140a' : '#ffffff';
}
