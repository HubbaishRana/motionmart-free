/*!
 * Bubble Badge · Motionmart · Betta pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A notification badge made of a betta's bubble nest: for each new notification the fish rises under the floating
 * leaf and blows one more bubble into its nest, and the count goes up; open it and the nest bubbles pop one by one.
 * It is a real button whose name carries the count ("Messages, 4 new"), with a polite announcement for each new one.
 * Reduced motion: the nest shows the right number of bubbles at once. Framework-free: the React, Vue and HTML exports
 * all wrap this file.
 */
export interface BubbleBadgeOptions {
  /** Unread count. Default 3. */
  count?: number;
  /** What is counted. Default "Messages". */
  label?: string;
  /** Most bubbles in the nest; the badge shows "max+" above it. Default 12. */
  max?: number;
  dark?: boolean;
  /** Showcase: a new notification every `autoplay` ms, cleared now and then, until someone touches it. */
  autoplay?: number | false;
  /** Called on press; the badge clears itself unless you return false. */
  onClick?: () => boolean | void;
}
export interface BubbleBadge {
  readonly count: number;
  setCount(n: number): void;
  destroy(): void;
}

const CSS = `
.mmbtn{width:320px;max-width:100%}
.mmbtn .mmbtn-b{display:flex;flex-direction:column;gap:12px;width:100%;text-align:left;border-radius:24px}
.mmbtn .mmbtn-b:focus-visible{outline-offset:4px}
.mmbtn .mmbtn-sc{position:relative;width:100%;aspect-ratio:320/260;border-radius:22px;overflow:hidden;background:var(--mmbt-table);box-shadow:var(--mmbt-lift)}
.mmbtn .mmbtn-sc canvas{position:absolute;inset:0;width:100%;height:100%}
.mmbtn .mmbtn-row{display:flex;align-items:center;gap:10px;padding:0 4px}
.mmbtn .mmbtn-l{font-size:16px;font-weight:450}
.mmbtn .mmbtn-n{min-width:28px;height:28px;padding:0 9px;border-radius:999px;display:inline-grid;place-items:center;font-size:15px;font-weight:500;color:var(--mmbt-ink);background:var(--mmbt-a);transition:transform .25s cubic-bezier(.3,1.6,.5,1)}
.mmbtn .mmbtn-n[data-z]{background:color-mix(in srgb,var(--mmbt-tx) 10%,transparent);color:var(--mmbt-soft)}
.mmbtn .mmbtn-n.mmbtn-pop{transform:scale(1.22)}
.mmbtn .mmbtn-h{margin-left:auto;font-size:14px;color:var(--mmbt-soft)}
@media (prefers-reduced-motion:reduce){.mmbtn .mmbtn-n{transition:none}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmbtn-css')) return;
  const s = document.createElement('style');
  s.id = 'mmbtn-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
type Nest = { x: number; y: number; r: number; on: number; pop: number };
type Rise = { x: number; y: number; r: number; i: number };

// ---- Betta kit (a glass fish bowl: water, gravel, a plant and a betta in the accent with long flowing fins) ----
const BETTA_CSS = `
.mmbt,.mmbt *,.mmbt *::before,.mmbt *::after{box-sizing:border-box}
.mmbt{--mmbt-a:var(--betta-accent,#1159d6);--mmbt-ink:var(--betta-ink,#ffffff);
--mmbt-tx:#eef0f4;--mmbt-soft:rgb(238 240 244/.62);--mmbt-line:rgb(255 255 255/.14);--mmbt-table:#101114;
--mmbt-at:color-mix(in srgb,var(--mmbt-a) 55%,#fff);--mmbt-lift:0 1px 2px rgb(0 0 0/.45),0 16px 26px -12px rgb(0 0 0/.75);
--mmbt-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 15px/1.4 var(--mm-font-body,system-ui,sans-serif);color:var(--mmbt-tx);text-wrap:pretty}
:where([data-theme=light]) .mmbt:not(.mmbt--dark):not(:where([data-theme=dark]) .mmbt),.mmbt.mmbt--light{
--mmbt-tx:#15171c;--mmbt-soft:rgb(21 23 28/.6);--mmbt-line:rgb(10 20 30/.14);--mmbt-table:#e4e6ea;
--mmbt-at:color-mix(in srgb,var(--mmbt-a) 80%,#000);--mmbt-lift:0 1px 2px rgb(10 20 30/.14),0 16px 26px -12px rgb(10 20 30/.35)}
:where(.mmbt) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmbt [hidden]{display:none!important}
.mmbt :focus-visible{outline:2px solid var(--mmbt-at);outline-offset:3px}
.mmbt canvas{display:block}
.mmbt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmbt .mmbt-num{font-family:var(--mmbt-num);font-weight:300;font-variant-numeric:tabular-nums;letter-spacing:-.02em;line-height:1}
.mmbt .mmbt-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 22px;border-radius:999px;font-size:15.5px;font-weight:500;color:var(--mmbt-ink);
background:linear-gradient(180deg,color-mix(in srgb,var(--mmbt-a) 70%,#fff),var(--mmbt-a) 50%,color-mix(in srgb,var(--mmbt-a) 82%,#000));
box-shadow:inset 0 1px 0 rgb(255 255 255/.42),inset 0 -2px 0 rgb(0 0 0/.2),var(--mmbt-lift);transition:transform .15s,filter .2s}
.mmbt .mmbt-btn:hover{filter:brightness(1.07)}
.mmbt .mmbt-btn:active{transform:scale(.97)}
.mmbt .mmbt-btn--q{color:var(--mmbt-tx);background:linear-gradient(180deg,color-mix(in srgb,var(--mmbt-tx) 15%,transparent),color-mix(in srgb,var(--mmbt-tx) 6%,transparent));box-shadow:inset 0 1px 0 rgb(255 255 255/.14),var(--mmbt-lift)}
@media (prefers-reduced-motion:reduce){.mmbt .mmbt-btn{transition:none}}
`;
export function bettaInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmbt-css')) return;
  const s = document.createElement('style');
  s.id = 'mmbt-css';
  s.textContent = BETTA_CSS;
  document.head.appendChild(s);
}
export const btReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const btClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const btLerp = (a: number, b: number, t: number) => a + (b - a) * t;
let btN = 0;
/** A page-unique id for ARIA wiring. */
export const btId = (p: string) => `${p}-${(++btN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export function btRoot(cls: string, dark?: boolean) {
  const r = document.createElement('div');
  r.className = `mmbt ${cls}${dark === true ? ' mmbt--dark' : dark === false ? ' mmbt--light' : ''}`;
  return r;
}
/** Builds an element: btEl('button', 'cls', { type: 'button' }, 'text'). */
export function btEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}
/** A polite live region: say() announces a sentence to screen readers. */
export function btAnnouncer(root: HTMLElement) {
  const r = btEl('div', 'mmbt-sr', { 'aria-live': 'polite', 'aria-atomic': 'true' });
  root.appendChild(r);
  let t = 0;
  return (msg: string) => {
    r.textContent = '';
    clearTimeout(t);
    t = window.setTimeout(() => (r.textContent = msg), 40);
  };
}
/** rAF loop that sleeps off screen; frame(dt, now) returns false to stop until kick(). */
export function btLoop(el: Element, frame: (dt: number, now: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick() {
    const now = performance.now();
    const dt = btClamp((now - last) / 1000, 0, 1 / 24);
    last = now;
    raf = seen && frame(dt, now) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return { kick, stop: () => (cancelAnimationFrame(raf), (raf = 0), io?.disconnect()) };
}
/** Showcase mode: runs fn(n) every `ms` while visible; it pauses under a hovering mouse, and a person's press or key stops it for good. */
export function btAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void, onStop?: () => void) {
  if (!ms || btReduced()) return () => {};
  let seen = true, over = false, n = 0;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && !over && fn(n++), ms);
  const enter = (e: PointerEvent) => e.pointerType === 'mouse' && (over = true);
  const leave = () => (over = false);
  const halt = () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener('pointerdown', stop, true);
    el.removeEventListener('keydown', stop, true);
    el.removeEventListener('pointerenter', enter);
    el.removeEventListener('pointerleave', leave);
  };
  function stop(e?: Event) {
    if (e && !e.isTrusted) return;
    halt();
    if (e) onStop?.();
  }
  el.addEventListener('pointerdown', stop, true);
  el.addEventListener('keydown', stop, true);
  el.addEventListener('pointerenter', enter);
  el.addEventListener('pointerleave', leave);
  return () => halt();
}
/** Seeded random (mulberry32). */
export function btRng(seed: number) {
  let a = seed >>> 0 || 0x9e3779b9;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** A stable 32-bit hash of a string (FNV-1a), for figures seeded by a name. */
export function btHash(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return h >>> 0;
}
const btDpr = () => Math.min(2, (typeof devicePixelRatio === 'number' ? devicePixelRatio : 1) || 1);
/** Canvas sized to its laid-out box at device pixel ratio; returns the 2D context already scaled. */
export function btCanvas(cv: HTMLCanvasElement, w: number, h: number) {
  const dpr = btDpr();
  const pw = Math.max(1, Math.round(w * dpr)), ph = Math.max(1, Math.round(h * dpr));
  if (cv.width !== pw || cv.height !== ph) (cv.width = pw), (cv.height = ph);
  cv.style.width = `${w}px`;
  cv.style.height = `${h}px`;
  const g = cv.getContext('2d')!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return g;
}
export type BtRgb = [number, number, number];
/** Resolves any CSS colour (var(), color-mix()) inside `root` to rgb 0-255. */
export function btResolve(root: HTMLElement, css: string): BtRgb {
  const p = btEl('i', '', { 'aria-hidden': 'true' });
  p.style.cssText = `position:absolute;width:0;height:0;visibility:hidden;color:${css}`;
  root.appendChild(p);
  const c = getComputedStyle(p).color;
  p.remove();
  const n = (c.match(/[\d.]+/g) ?? []).map(Number);
  if (c.startsWith('color(')) return [Math.round(n[0]! * 255), Math.round(n[1]! * 255), Math.round(n[2]! * 255)];
  return [n[0] ?? 0, n[1] ?? 0, n[2] ?? 0];
}
export const btCss = (c: BtRgb, al = 1) => `rgb(${c[0] | 0} ${c[1] | 0} ${c[2] | 0}${al < 1 ? ` / ${al.toFixed(3)}` : ''})`;
const btLum = (c: BtRgb) => {
  const l = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * l(c[0]) + 0.7152 * l(c[1]) + 0.0722 * l(c[2]);
};

// ---- betta ----
// A round glass fish bowl under one overhead light: clear water with a faint green-blue cast, natural river gravel,
// a live plant with long leaves, and a betta painted in the accent: a scaled body with an iridescent sheen and long
// translucent fins with rays that drape, ripple and flare. Gradients in CSS px, no blur filters.
const btMix = (a: BtRgb, b: BtRgb, t: number): BtRgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const BT_W: BtRgb = [255, 255, 255], BT_K: BtRgb = [0, 0, 0];

/** Theme reader: the accent (as rgb) and whether the page is light, refreshed about once a second. */
export function btTheme(root: HTMLElement) {
  let at = -1e9, c: BtRgb = [17, 89, 214], light = false;
  return (now: number) => {
    if (now - at > 1000) {
      at = now;
      c = btResolve(root, 'var(--betta-accent, #1159d6)');
      light = btLum(btResolve(root, 'var(--mmbt-table)')) > 0.3;
    }
    return { acc: c, light };
  };
}
/** A cached offscreen layer for static parts, redrawn only when its key changes. */
export function btLayer() {
  const cv = typeof document !== 'undefined' ? document.createElement('canvas') : (null as unknown as HTMLCanvasElement);
  let key = '';
  return (W: number, H: number, dpr: number, k: string, paint: (g: CanvasRenderingContext2D) => void) => {
    const kk = `${W}x${H}@${dpr}:${k}`;
    if (kk !== key) {
      key = kk;
      cv.width = Math.max(1, Math.round(W * dpr));
      cv.height = Math.max(1, Math.round(H * dpr));
      const g = cv.getContext('2d')!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(g);
    }
    return cv;
  };
}
/** A damped spring, sub-stepped so a stiff one stays stable on a slow frame. */
export type BtSpring = { x: number; v: number };
export function btSpring(s: BtSpring, to: number, dt: number, k = 260, c = 24) {
  const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
  for (let i = 0; i < n; i++) {
    s.v += ((to - s.x) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(to - s.x) > 1e-3 || Math.abs(s.v) > 1e-3;
}
/** A soft shadow: an ellipse fading out, drawn with a gradient. */
export function btShadow(g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, a: number) {
  if (rx < 0.5 || ry < 0.2) return;
  g.save();
  g.translate(x, y);
  g.scale(1, ry / rx);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
  gr.addColorStop(0, `rgb(0 0 0 / ${a.toFixed(3)})`);
  gr.addColorStop(0.55, `rgb(0 0 0 / ${(a * 0.45).toFixed(3)})`);
  gr.addColorStop(1, 'rgb(0 0 0 / 0)');
  g.fillStyle = gr;
  g.beginPath();
  g.arc(0, 0, rx, 0, Math.PI * 2);
  g.fill();
  g.restore();
}
/** A rounded rectangle path. */
export function btRR(g: CanvasRenderingContext2D | Path2D, x: number, y: number, w: number, h: number, r: number) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/** The bowl's shape: a sphere of radius R at (cx, cy) cut flat at the top, with a turned-out lip. */
export type BtBowl = { cx: number; cy: number; R: number; top: number; bot: number; lipR: number };
export function btBowlGeo(cx: number, cy: number, R: number): BtBowl {
  const top = cy - R * 0.72;
  return { cx, cy, R, top, bot: cy + R, lipR: Math.sqrt(R * R - (top - cy) ** 2) };
}
/** The water's half-width at screen height y inside the bowl (0 outside). */
export function btHalf(b: BtBowl, y: number, inset = 0) {
  const r = b.R - inset, d = y - b.cy;
  return d * d >= r * r ? 0 : Math.sqrt(r * r - d * d);
}
/** The inside of the bowl as a clip path. */
export function btInside(b: BtBowl, inset = 2) {
  const p = new Path2D();
  const r = b.R - inset, a = Math.asin(Math.max(-1, Math.min(1, (b.top - b.cy) / r)));
  p.arc(b.cx, b.cy, r, a, Math.PI - a, false);
  p.closePath();
  return p;
}
/**
 * The back of the bowl: its shadow on the table, the far glass, the water up to `level` (screen y of the surface),
 * the gravel and its caustics. Static: paint it into a layer.
 */
export function btBowlBack(g: CanvasRenderingContext2D, b: BtBowl, level: number, light: boolean, seed = 11) {
  const { cx, cy, R } = b;
  btShadow(g, cx + R * 0.06, b.bot + R * 0.02, R * 0.85, R * 0.12, light ? 0.3 : 0.55);
  const inside = btInside(b, 0);
  // the far glass: a faint tint and a darker band at the edge where the glass is seen edge-on
  const gg = g.createRadialGradient(cx, cy, R * 0.55, cx, cy, R);
  gg.addColorStop(0, light ? 'rgb(255 255 255 / .1)' : 'rgb(200 230 240 / .03)');
  gg.addColorStop(0.85, light ? 'rgb(140 170 180 / .14)' : 'rgb(170 210 225 / .08)');
  gg.addColorStop(1, light ? 'rgb(80 110 120 / .3)' : 'rgb(190 225 235 / .2)');
  g.fillStyle = gg;
  g.fill(inside);
  g.save();
  g.clip(inside);
  // the water
  if (level < b.bot) {
    const wg = g.createLinearGradient(0, level, 0, b.bot);
    wg.addColorStop(0, light ? 'rgb(150 205 215 / .45)' : 'rgb(60 140 160 / .34)');
    wg.addColorStop(1, light ? 'rgb(60 130 145 / .6)' : 'rgb(10 60 75 / .62)');
    g.fillStyle = wg;
    g.fillRect(cx - R, level, R * 2, b.bot - level);
  }
  const gy = b.bot - R * 0.2;
  btGravel(g, cx - R, cx + R, gy, b.bot + 4, R, seed);
  // under water the stones go cooler and darker towards the back
  if (level < gy) {
    g.fillStyle = light ? 'rgb(40 110 125 / .22)' : 'rgb(10 60 75 / .3)';
    g.fillRect(cx - R, gy - R * 0.05, R * 2, R * 0.4);
  }
  g.restore();
}
/** River gravel from x0 to x1: a bed whose top is near gy, filled down to bot, with rounded stones lit from above. R sets the stone size. */
export function btGravel(g: CanvasRenderingContext2D, x0: number, x1: number, gy: number, bot: number, R: number, seed = 11) {
  // the gravel: rounded river stones in greys, ochres and browns, lit from above
  const rng = btRng(seed), cx = (x0 + x1) / 2, hw = (x1 - x0) / 2;
  const tones: BtRgb[] = [[148, 140, 128], [176, 160, 132], [112, 98, 84], [196, 186, 168], [132, 112, 90], [90, 86, 82]];
  const stones: [number, number, number, BtRgb][] = [];
  for (let i = 0; i < hw * 1.6; i++) {
    const x = cx + (rng() * 2 - 1) * hw, y = gy + rng() * R * 0.22 + Math.abs(x - cx) * -0.05;
    const r = R * (0.028 + rng() * 0.03);
    stones.push([x, y, r, tones[Math.floor(rng() * tones.length)]!]);
  }
  stones.sort((p, q) => p[1] - q[1]);
  // the gravel bed's top edge, a little uneven
  g.fillStyle = 'rgb(70 62 52)';
  g.beginPath();
  g.moveTo(x0, bot);
  for (let x = -hw; x <= hw; x += hw / 12) g.lineTo(cx + x, gy + R * 0.03 + Math.sin(x * 0.11 + seed) * R * 0.015);
  g.lineTo(x1, bot);
  g.fill();
  for (const [x, y, r, c] of stones) {
    g.fillStyle = 'rgb(0 0 0 / .35)';
    g.beginPath();
    g.ellipse(x + r * 0.15, y + r * 0.35, r, r * 0.7, 0, 0, Math.PI * 2);
    g.fill();
    const sg = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r * 1.05);
    sg.addColorStop(0, btCss(btMix(c, BT_W, 0.35)));
    sg.addColorStop(0.6, btCss(c));
    sg.addColorStop(1, btCss(btMix(c, BT_K, 0.45)));
    g.fillStyle = sg;
    g.beginPath();
    g.ellipse(x, y, r, r * 0.72, 0, 0, Math.PI * 2);
    g.fill();
  }
}

/** Caustics: the overhead light focused by the rippling surface, a moving net of light on the gravel. */
export function btCaustics(g: CanvasRenderingContext2D, b: BtBowl, level: number, t: number, a = 1) {
  const gy = b.bot - b.R * 0.2;
  if (level > gy) return;
  g.save();
  g.clip(btInside(b, 3));
  g.strokeStyle = `rgb(220 255 250 / ${(0.12 * a).toFixed(3)})`;
  g.lineWidth = 1.2;
  for (let k = 0; k < 7; k++) {
    g.beginPath();
    for (let i = 0; i <= 16; i++) {
      const x = b.cx - b.R + (i / 16) * b.R * 2;
      const y = gy - b.R * 0.02 + k * b.R * 0.035 + Math.sin(i * 1.3 + t * 1.6 + k * 2.1) * b.R * 0.012;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
  }
  g.restore();
}
/** The water surface at `level`: the meniscus line and its slight ripple. */
export function btSurface(g: CanvasRenderingContext2D, b: BtBowl, level: number, t: number, amp = 1) {
  const hw = btHalf(b, level, 2);
  if (hw < 2) return;
  g.save();
  g.clip(btInside(b, 2));
  const sg = g.createLinearGradient(0, level - 3, 0, level + 6);
  sg.addColorStop(0, 'rgb(255 255 255 / 0)');
  sg.addColorStop(0.35, 'rgb(230 250 255 / .5)');
  sg.addColorStop(1, 'rgb(255 255 255 / 0)');
  g.fillStyle = sg;
  g.beginPath();
  g.moveTo(b.cx - hw, level + 6);
  for (let i = 0; i <= 24; i++) {
    const x = b.cx - hw + (i / 24) * hw * 2;
    g.lineTo(x, level + Math.sin(i * 0.9 + t * 3) * 1.1 * amp);
  }
  g.lineTo(b.cx + hw, level + 6);
  g.fill();
  g.restore();
}
/** The front of the bowl: the rim at the top and the overhead light caught in the curved glass. */
export function btBowlFront(g: CanvasRenderingContext2D, b: BtBowl, light: boolean) {
  const { cx, cy, R, top, lipR } = b;
  // the rim, a thick rolled edge seen a little from above
  const ry = R * 0.07;
  g.lineWidth = Math.max(1.6, R * 0.025);
  g.strokeStyle = light ? 'rgb(120 150 160 / .55)' : 'rgb(210 235 240 / .45)';
  g.beginPath();
  g.ellipse(cx, top, lipR * 1.06, ry, 0, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 1;
  g.strokeStyle = 'rgb(255 255 255 / .7)';
  g.beginPath();
  g.ellipse(cx, top, lipR * 1.06, ry, 0, Math.PI * 1.05, Math.PI * 1.6);
  g.stroke();
  // the outline of the glass
  const a = Math.asin((top - cy) / R);
  g.lineWidth = Math.max(1.2, R * 0.012);
  g.strokeStyle = light ? 'rgb(90 120 130 / .45)' : 'rgb(210 235 240 / .3)';
  g.beginPath();
  g.arc(cx, cy, R, a, Math.PI - a, false);
  g.stroke();
  // the window light: a long curved highlight on the left, a small one on the right, a glint below
  g.lineCap = 'round';
  g.strokeStyle = 'rgb(255 255 255 / .55)';
  g.lineWidth = Math.max(2, R * 0.035);
  g.beginPath();
  g.arc(cx, cy, R * 0.86, Math.PI * 1.08, Math.PI * 1.32);
  g.stroke();
  g.strokeStyle = 'rgb(255 255 255 / .22)';
  g.lineWidth = Math.max(4, R * 0.09);
  g.beginPath();
  g.arc(cx, cy, R * 0.8, Math.PI * 1.02, Math.PI * 1.2);
  g.stroke();
  g.strokeStyle = 'rgb(255 255 255 / .4)';
  g.lineWidth = Math.max(1.5, R * 0.022);
  g.beginPath();
  g.arc(cx, cy, R * 0.88, Math.PI * 1.7, Math.PI * 1.78);
  g.stroke();
  g.strokeStyle = 'rgb(255 255 255 / .18)';
  g.lineWidth = Math.max(2, R * 0.03);
  g.beginPath();
  g.arc(cx, cy, R * 0.9, Math.PI * 0.18, Math.PI * 0.32);
  g.stroke();
}

/** A plant rooted in the gravel: long ribbon leaves swaying in the water. */
export function btPlant(g: CanvasRenderingContext2D, x: number, y: number, h: number, t: number, seed = 3, sway = 1) {
  const rng = btRng(seed);
  const n = 5 + Math.floor(rng() * 3);
  for (let i = 0; i < n; i++) {
    const lean = (rng() - 0.5) * 0.9, len = h * (0.55 + rng() * 0.45), w = h * (0.045 + rng() * 0.03), ph = rng() * 6;
    const c: BtRgb = rng() < 0.5 ? [58, 130, 58] : [86, 150, 62];
    const pts: [number, number][] = [];
    for (let k = 0; k <= 10; k++) {
      const u = k / 10;
      const bend = Math.sin(t * 1.1 + ph + u * 2.2) * u * u * h * 0.12 * sway;
      pts.push([x + (i - n / 2) * w * 0.7 + lean * len * u + bend, y - len * u]);
    }
    const lg = g.createLinearGradient(x - w, 0, x + w, 0);
    lg.addColorStop(0, btCss(btMix(c, BT_K, 0.35)));
    lg.addColorStop(0.5, btCss(btMix(c, BT_W, 0.12)));
    lg.addColorStop(1, btCss(btMix(c, BT_K, 0.2)));
    g.fillStyle = lg;
    g.beginPath();
    for (let k = 0; k <= 10; k++) {
      const u = k / 10, ww = w * Math.sin(Math.PI * Math.min(1, 0.15 + u * 0.95)) * 0.5 + 0.3;
      g.lineTo(pts[k]![0] - ww, pts[k]![1]);
    }
    for (let k = 10; k >= 0; k--) {
      const u = k / 10, ww = w * Math.sin(Math.PI * Math.min(1, 0.15 + u * 0.95)) * 0.5 + 0.3;
      g.lineTo(pts[k]![0] + ww, pts[k]![1]);
    }
    g.fill();
    // the midrib
    g.strokeStyle = 'rgb(200 240 170 / .3)';
    g.lineWidth = 0.7;
    g.beginPath();
    pts.forEach(([px, py], k) => (k ? g.lineTo(px, py) : g.moveTo(px, py)));
    g.stroke();
  }
}

/** An air bubble: clear, with a bright rim on the lit side and a tiny highlight. */
export function btBubble(g: CanvasRenderingContext2D, x: number, y: number, r: number, a = 1) {
  if (r < 0.3) return;
  g.fillStyle = `rgb(220 245 255 / ${(0.12 * a).toFixed(3)})`;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = `rgb(235 250 255 / ${(0.65 * a).toFixed(3)})`;
  g.lineWidth = Math.max(0.6, r * 0.14);
  g.stroke();
  g.fillStyle = `rgb(255 255 255 / ${(0.9 * a).toFixed(3)})`;
  g.beginPath();
  g.arc(x - r * 0.35, y - r * 0.38, r * 0.22, 0, Math.PI * 2);
  g.fill();
}
/** A food flake: a thin irregular chip, red-brown to ochre, catching the light as it turns. */
export function btFlake(g: CanvasRenderingContext2D, x: number, y: number, s: number, rot: number, seed: number) {
  const rng = btRng(seed);
  const c: BtRgb = [[190, 70, 40], [210, 140, 50], [160, 60, 50]][Math.floor(rng() * 3)] as BtRgb;
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(rot * 1.7)));
  g.fillStyle = btCss(btMix(c, BT_W, 0.15 * Math.abs(Math.sin(rot * 2))));
  g.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, r = s * (0.6 + rng() * 0.5);
    g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  g.fill();
  g.restore();
}

/** A betta's look: tail shape and pattern, seeded or default. */
export type BtLook = { tail: 'veil' | 'halfmoon' | 'crown' | 'plakat'; pattern: 'solid' | 'marble' | 'butterfly' | 'dragon'; seed: number };
export const BT_LOOK: BtLook = { tail: 'halfmoon', pattern: 'solid', seed: 7 };
/**
 * A betta seen side-on at (x, y), body length s, facing right when face = 1 (face passes through 0 as it turns).
 * t is its own clock (fins ripple and the tail sweeps), flare 0..1 spreads every fin and shows the gill beard,
 * swim 0..1 how hard it is swimming. Drawn in the accent, translucent where the fins are thin.
 */
export function btFish(g: CanvasRenderingContext2D, x: number, y: number, s: number, face: number, t: number, flare: number, acc: BtRgb, swim = 0.4, look: BtLook = BT_LOOK, tilt = 0) {
  const f = flare, TAU = Math.PI * 2;
  const deep = btMix(acc, BT_K, 0.45), pale = btMix(acc, BT_W, 0.45);
  const sx = Math.sign(face || 1) * Math.max(0.16, Math.abs(face));
  g.save();
  g.translate(x, y + Math.sin(t * 2.1) * s * 0.015);
  g.rotate(tilt);
  g.scale(sx * s, s);
  const lw = 1 / s;
  // body half-height at x along the body: head at +0.5, tail base at -0.42
  const hh = (bx: number) => {
    const u = (bx + 0.42) / 0.92;
    if (u <= 0) return 0.055;
    return 0.055 + 0.13 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.78 + 0.02)), 0.8) - (u > 0.86 ? (u - 0.86) * 0.6 : 0);
  };
  const ripple = (k: number, a = 1) => Math.sin(k * 5.2 - t * (3 + swim * 3)) * 0.025 * a;
  // a fin membrane: a fan of rays from base points to edge points, filled, with the rays drawn over it
  const membrane = (base: [number, number][], edge: [number, number][], alpha: number) => {
    const p = new Path2D();
    base.forEach(([bx, by], i) => (i ? p.lineTo(bx, by) : p.moveTo(bx, by)));
    for (let i = edge.length - 1; i >= 0; i--) p.lineTo(edge[i]![0], edge[i]![1]);
    p.closePath();
    const cx0 = base.reduce((a, b) => a + b[0], 0) / base.length, cy0 = base.reduce((a, b) => a + b[1], 0) / base.length;
    const gr = g.createRadialGradient(cx0, cy0, 0.02, cx0, cy0, 0.85);
    gr.addColorStop(0, btCss(btMix(acc, BT_K, 0.15), alpha));
    gr.addColorStop(0.55, btCss(acc, alpha * 0.82));
    gr.addColorStop(1, btCss(pale, alpha * 0.55));
    g.fillStyle = gr;
    g.fill(p);
    // the rays
    g.strokeStyle = btCss(deep, 0.35);
    g.lineWidth = lw * 0.8;
    const n = edge.length;
    for (let i = 0; i < n; i += 2) {
      const b = base[Math.min(base.length - 1, Math.round((i / (n - 1)) * (base.length - 1)))]!, e = edge[i]!;
      g.beginPath();
      g.moveTo(b[0], b[1]);
      g.quadraticCurveTo((b[0] + e[0]) / 2 + (e[1] - b[1]) * 0.06, (b[1] + e[1]) / 2, e[0], e[1]);
      g.stroke();
    }
    // the thin bright edge
    g.strokeStyle = btCss(pale, alpha * 0.7);
    g.lineWidth = lw * 1.1;
    g.beginPath();
    edge.forEach(([ex, ey], i) => (i ? g.lineTo(ex, ey) : g.moveTo(ex, ey)));
    g.stroke();
    if (look.tail === 'crown') {
      // crown tails: the rays run past the webbing as spikes
      g.strokeStyle = btCss(acc, alpha);
      g.lineWidth = lw * 1.2;
      for (let i = 1; i < n - 1; i += 2) {
        const b = base[Math.min(base.length - 1, Math.round((i / (n - 1)) * (base.length - 1)))]!, e = edge[i]!;
        g.beginPath();
        g.moveTo(e[0], e[1]);
        g.lineTo(e[0] + (e[0] - b[0]) * 0.12, e[1] + (e[1] - b[1]) * 0.12);
        g.stroke();
      }
    }
  };
  const long = look.tail === 'plakat' ? 0.45 : 1;
  // the tail fin: a fan from the tail base, drooping when slow, spread to a half circle when flared, and sweeping
  {
    const spread = (look.tail === 'halfmoon' ? 0.85 : 0.6) + 0.55 * f, droop = 0.32 * (1 - f) * (1 - swim * 0.5);
    const R = (0.62 + 0.2 * f) * (look.tail === 'veil' ? 1.15 : 1) * (0.5 + 0.5 * long);
    const sweep = 0.82 + 0.18 * Math.cos(t * (2.4 + swim * 4));
    const base: [number, number][] = [[-0.4, -0.07], [-0.44, 0], [-0.4, 0.07]];
    const edge: [number, number][] = [];
    for (let i = 0; i <= 16; i++) {
      const u = i / 16, a = Math.PI + (u * 2 - 1) * spread + droop + (look.tail === 'veil' ? u * u * 0.4 * (1 - f) : 0);
      const r = R * (1 + ripple(u * 3) + (look.tail === 'veil' ? u * 0.25 : 0));
      edge.push([-0.42 + Math.cos(a) * r * sweep, Math.sin(a) * r + ripple(u * 3 + 1, 1.5)]);
    }
    membrane(base, edge, 0.78);
  }
  // the dorsal fin, along the back and streaming behind
  {
    const lift = 0.16 + 0.14 * f;
    const base: [number, number][] = [];
    const edge: [number, number][] = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10, bx = -0.06 - u * 0.34;
      base.push([bx, -hh(bx) + 0.02]);
      const ex = bx - (0.08 + u * (0.28 + 0.06 * f) * long), ey = -hh(bx) - lift * Math.sin(Math.PI * (0.25 + u * 0.75)) * (0.6 + 0.4 * u) - (1 - f) * u * u * -0.1;
      edge.push([ex + ripple(u * 2 + 2, 0.6), ey + ripple(u * 2, 1)]);
    }
    membrane(base, edge, 0.72);
  }
  // the anal fin: long, hanging under the belly to the tail
  {
    const base: [number, number][] = [];
    const edge: [number, number][] = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12, bx = 0.14 - u * 0.54;
      base.push([bx, hh(bx) - 0.02]);
      const depth = (0.26 + 0.14 * f) * long * (0.45 + 0.55 * Math.sin(Math.PI * Math.min(1, 0.2 + u * 0.9)));
      edge.push([bx - (0.06 + u * 0.18) * long + ripple(u * 2 + 4, 0.6), hh(bx) + depth + (1 - f) * u * 0.06 + ripple(u * 2 + 3, 1.2)]);
    }
    membrane(base, edge, 0.74);
  }
  // the ventral fins: two long thin streamers under the chest
  g.lineCap = 'round';
  for (const k of [0, 1]) {
    g.strokeStyle = btCss(k ? acc : deep, 0.85);
    g.lineWidth = lw * Math.max(1.4, s * 0.018);
    g.beginPath();
    g.moveTo(0.24 - k * 0.03, hh(0.24) - 0.01);
    g.quadraticCurveTo(0.2 - k * 0.04, hh(0.24) + 0.14, 0.12 - k * 0.04 + Math.sin(t * 2 + k) * 0.02, hh(0.24) + 0.26 + 0.04 * f);
    g.stroke();
  }
  // the body
  {
    const p = new Path2D();
    for (let i = 0; i <= 24; i++) {
      const bx = -0.44 + (i / 24) * 0.94;
      p.lineTo(bx, -hh(bx));
    }
    p.quadraticCurveTo(0.53, -0.02, 0.5, 0.02);
    for (let i = 24; i >= 0; i--) {
      const bx = -0.44 + (i / 24) * 0.94;
      p.lineTo(bx, hh(bx) * 0.92);
    }
    p.closePath();
    const bg = g.createLinearGradient(0, -0.2, 0, 0.2);
    bg.addColorStop(0, btCss(btMix(acc, BT_K, 0.55)));
    bg.addColorStop(0.35, btCss(btMix(acc, BT_W, 0.08)));
    bg.addColorStop(0.55, btCss(btMix(acc, BT_W, 0.25)));
    bg.addColorStop(1, btCss(btMix(acc, BT_K, 0.35)));
    g.fillStyle = bg;
    g.fill(p);
    g.save();
    g.clip(p);
    // the pattern
    const rng = btRng(look.seed);
    if (look.pattern === 'marble')
      for (let i = 0; i < 7; i++) {
        g.fillStyle = rng() < 0.5 ? 'rgb(255 255 255 / .35)' : btCss(deep, 0.6);
        g.beginPath();
        g.ellipse(-0.4 + rng() * 0.8, (rng() - 0.5) * 0.3, 0.04 + rng() * 0.08, 0.03 + rng() * 0.05, rng() * 3, 0, TAU);
        g.fill();
      }
    if (look.pattern === 'butterfly') {
      g.fillStyle = 'rgb(255 255 255 / .22)';
      g.fillRect(-0.46, -0.3, 0.12, 0.6);
    }
    // scales: rows of small arcs catching the light, iridescent on the flank
    const dragon = look.pattern === 'dragon';
    g.lineWidth = lw * (dragon ? 1.3 : 0.8);
    for (let r = -4; r <= 4; r++)
      for (let c = 0; c < 14; c++) {
        const cx = 0.3 - c * 0.055 + (r & 1 ? 0.027 : 0), cy = r * 0.04;
        if (cx > 0.32) continue;
        const sh = Math.max(0, 1 - Math.abs(cy + 0.02) * 6);
        g.strokeStyle = dragon ? `rgb(235 245 255 / ${(0.25 + 0.4 * sh).toFixed(3)})` : `rgb(200 240 255 / ${(0.08 + 0.3 * sh * (0.6 + 0.4 * Math.sin(t * 1.3 + c * 0.7))).toFixed(3)})`;
        g.beginPath();
        g.arc(cx, cy, 0.03, Math.PI * 0.5, Math.PI * 1.5);
        g.stroke();
      }
    // the light from above along the back
    const hg = g.createLinearGradient(0, -0.2, 0, 0);
    hg.addColorStop(0, 'rgb(255 255 255 / .28)');
    hg.addColorStop(1, 'rgb(255 255 255 / 0)');
    g.fillStyle = hg;
    g.fillRect(-0.5, -0.25, 1.1, 0.2);
    g.restore();
  }
  // the gill cover, and the dark beard membrane that shows under it when it flares
  if (f > 0.02) {
    g.fillStyle = btCss(btMix(acc, [40, 10, 20], 0.7), 0.9 * f);
    g.beginPath();
    g.ellipse(0.31, 0.12, 0.035 + 0.035 * f, 0.03 + 0.05 * f, 0.4, 0, TAU);
    g.fill();
  }
  g.strokeStyle = btCss(deep, 0.6);
  g.lineWidth = lw * 1.1;
  g.beginPath();
  g.arc(0.24 + 0.03 * f, 0, 0.12, -0.9 - 0.3 * f, 0.9 + 0.3 * f);
  g.stroke();
  // the pectoral fin, a small clear fan fluttering behind the gill
  {
    const a = Math.sin(t * 9) * 0.35;
    g.fillStyle = btCss(pale, 0.4);
    g.beginPath();
    g.moveTo(0.2, 0.03);
    g.quadraticCurveTo(0.1 + a * 0.05, 0.02 + a * 0.06, 0.06, 0.1 + a * 0.05);
    g.quadraticCurveTo(0.14, 0.12, 0.2, 0.05);
    g.fill();
  }
  // the eye and the upturned mouth
  g.fillStyle = btCss(btMix(acc, BT_K, 0.6));
  g.beginPath();
  g.arc(0.37, -0.035, 0.05, 0, TAU);
  g.fill();
  g.fillStyle = '#050608';
  g.beginPath();
  g.arc(0.375, -0.035, 0.034, 0, TAU);
  g.fill();
  g.fillStyle = 'rgb(255 255 255 / .9)';
  g.beginPath();
  g.arc(0.363, -0.048, 0.012, 0, TAU);
  g.fill();
  g.strokeStyle = 'rgb(0 0 0 / .45)';
  g.lineWidth = lw * 1.1;
  g.beginPath();
  g.moveTo(0.5, -0.01);
  g.quadraticCurveTo(0.47, 0.0, 0.45, -0.02);
  g.stroke();
  g.restore();
}
/** A look seeded from a name: tail shape and pattern. */
export function btLookFor(name: string): BtLook {
  const h = btHash(name || 'betta');
  const tails: BtLook['tail'][] = ['veil', 'halfmoon', 'crown', 'plakat'];
  const pats: BtLook['pattern'][] = ['solid', 'marble', 'butterfly', 'dragon'];
  return { tail: tails[h % 4]!, pattern: pats[(h >>> 3) % 4]!, seed: h };
}

/** A fish that wanders the bowl: positions are in bowl radii from the centre; it turns to face where it goes. */
export type BtSwimmer = { x: BtSpring; y: BtSpring; face: BtSpring; t: number; tx: number; ty: number; next: number; seed: () => number };
export function btSwimmer(x = 0, y = 0, seed = 1): BtSwimmer {
  return { x: { x, v: 0 }, y: { x: y, v: 0 }, face: { x: 1, v: 0 }, t: 0, tx: x, ty: y, next: 0, seed: btRng(seed) };
}
/** Steps a swimmer: it picks a new spot inside the box every few seconds, or heads for the goal when given. Returns its speed. */
export function btSwim(f: BtSwimmer, dt: number, box: [number, number, number, number], goal?: [number, number] | null, k = 2.2) {
  f.t += dt;
  if (goal) (f.tx = goal[0]), (f.ty = goal[1]);
  else if (f.t > f.next) {
    f.next = f.t + 2.4 + f.seed() * 2.2;
    const r = f.seed;
    f.tx = box[0] + r() * (box[1] - box[0]);
    f.ty = box[2] + r() * (box[3] - box[2]);
  }
  btSpring(f.x, f.tx, dt, k, k * 1.4);
  btSpring(f.y, f.ty, dt, k, k * 1.4);
  const vx = f.x.v;
  if (Math.abs(vx) > 0.02) btSpring(f.face, Math.sign(vx), dt, 16, 7);
  return Math.hypot(f.x.v, f.y.v);
}

/** Whether the component sits on a light page. */
export function btLight(root: HTMLElement) {
  return btLum(btResolve(root, 'var(--mmbt-table)')) > 0.3;
}
/**
 * Recolor: every Betta component reads --betta-accent / --betta-ink, so set them on the component or any parent
 * (even :root). accentStyle('#2450ff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--betta-accent': accent, '--betta-ink': btInkFor(accent) };
}
export function btInkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  return btLum([(n >> 16) & 255, (n >> 8) & 255, n & 255]) > 0.3 ? '#111111' : '#ffffff';
}
// ---- end Betta kit ----
export function createBubbleBadge(host: HTMLElement, opts: BubbleBadgeOptions = {}): BubbleBadge {
  bettaInjectCss();
  injectCss();
  const reduced = btReduced();
  const label = opts.label ?? 'Messages', max = Math.max(3, Math.min(30, Math.round(opts.max ?? 12)));
  let count = Math.max(0, Math.round(opts.count ?? 3));
  const root = btRoot('mmbtn', opts.dark);
  const b = btEl('button', 'mmbtn-b', { type: 'button' });
  const sc = btEl('div', 'mmbtn-sc');
  const cv = btEl('canvas', '', { 'aria-hidden': 'true' });
  sc.appendChild(cv);
  const row = btEl('span', 'mmbtn-row', { 'aria-hidden': 'true' });
  const num = btEl('span', 'mmbtn-n');
  row.append(btEl('span', 'mmbtn-l', {}, label), num, btEl('span', 'mmbtn-h', {}, 'Open'));
  b.append(sc, row);
  root.appendChild(b);
  host.appendChild(root);
  const say = btAnnouncer(root);
  const theme = btTheme(root);
  const back = btLayer();

  let W = 320, H = 260, t = 0;
  // the nest's bubbles: packed under the leaf, near the surface, in bowl radii
  const rng = btRng(41);
  const nest: Nest[] = [];
  for (let i = 0; i < max; i++) {
    const a = i * 2.4, d = 0.045 * Math.sqrt(i + 0.6);
    nest.push({ x: 0.02 + Math.cos(a) * d * 2.2, y: 0.035 + Math.abs(Math.sin(a)) * d * 0.9, r: 0.03 + rng() * 0.022, on: i < count ? 1 : 0, pop: 0 });
  }
  const rising: Rise[] = [];
  const fish = btSwimmer(-0.2, 0.15, 9);
  let blowAt = -1, lastPop = 0;
  const setup = () => {
    W = sc.offsetWidth || 320;
    H = sc.offsetHeight || Math.round(W * (260 / 320));
  };
  // a close view of the top of the bowl: the surface sits high, the bottom is out of frame
  const bowl = () => {
    const R = Math.min(W * 0.45, H * 0.7);
    return btBowlGeo(W / 2, H * 0.14 + R * 0.72, R);
  };
  const SURF = -0.62;

  const leaf = (g: CanvasRenderingContext2D, bw: BtBowl, level: number) => {
    // a dried almond leaf floating on the water: brown, glossy, with its veins
    const x = bw.cx + bw.R * 0.02, y = level - 1, L = bw.R * 0.34;
    g.save();
    g.translate(x, y);
    g.scale(1, 0.32);
    g.rotate(Math.sin(t * 0.6) * 0.04 - 0.15);
    const lg = g.createLinearGradient(0, -L * 0.4, 0, L * 0.4);
    lg.addColorStop(0, '#a5672f');
    lg.addColorStop(0.5, '#7c4520');
    lg.addColorStop(1, '#4b2810');
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(-L, 0);
    g.bezierCurveTo(-L * 0.5, -L * 0.48, L * 0.5, -L * 0.48, L, 0);
    g.bezierCurveTo(L * 0.5, L * 0.48, -L * 0.5, L * 0.48, -L, 0);
    g.fill();
    g.strokeStyle = 'rgb(240 200 150 / .35)';
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(-L * 0.95, 0);
    g.lineTo(L * 0.95, 0);
    for (let i = -3; i <= 3; i++) {
      g.moveTo(i * L * 0.22, 0);
      g.lineTo(i * L * 0.22 + L * 0.16, -L * 0.28);
      g.moveTo(i * L * 0.22, 0);
      g.lineTo(i * L * 0.22 + L * 0.16, L * 0.28);
    }
    g.stroke();
    g.restore();
  };

  const draw = (now: number) => {
    const { acc, light } = theme(now);
    const g = btCanvas(cv, W, H);
    const dpr = Math.abs(g.getTransform().a) || 1;
    const bw = bowl(), level = bw.cy + SURF * bw.R;
    g.clearRect(0, 0, W, H);
    g.drawImage(back(W, H, dpr, String(light), (q) => btBowlBack(q, bw, level, light, 37)), 0, 0, W, H);
    g.save();
    g.clip(btInside(bw, 3));
    btPlant(g, bw.cx - bw.R * 0.62, bw.cy + bw.R * 0.35, bw.R * 0.75, t, 13, 1);
    const blowing = blowAt >= 0 && t - blowAt < 0.5 ? 1 - (t - blowAt) / 0.5 : 0;
    btFish(g, bw.cx + fish.x.x * bw.R, bw.cy + fish.y.x * bw.R, bw.R * 0.56, fish.face.x, t, blowing * 0.3, acc, 0.4, undefined, -fish.y.v * 0.6 * Math.sign(fish.face.x));
    for (const r of rising) btBubble(g, bw.cx + r.x * bw.R, bw.cy + r.y * bw.R, r.r * bw.R);
    g.restore();
    btSurface(g, bw, level, t);
    // the nest hangs just under the surface, the leaf rides on top of it
    for (const n of nest) {
      if (n.on > 0.01) btBubble(g, bw.cx + n.x * bw.R, level + n.y * bw.R, n.r * bw.R * n.on, 0.9);
      if (n.pop > 0 && n.pop < 1) {
        const a = 1 - n.pop, rr = n.r * bw.R * (1 + n.pop * 0.8);
        g.strokeStyle = `rgb(235 250 255 / ${(0.6 * a).toFixed(3)})`;
        g.lineWidth = 0.8;
        for (let k = 0; k < 6; k++) {
          const an = (k / 6) * Math.PI * 2;
          g.beginPath();
          g.moveTo(bw.cx + n.x * bw.R + Math.cos(an) * rr * 0.7, level + n.y * bw.R + Math.sin(an) * rr * 0.7);
          g.lineTo(bw.cx + n.x * bw.R + Math.cos(an) * rr, level + n.y * bw.R + Math.sin(an) * rr);
          g.stroke();
        }
      }
    }
    leaf(g, bw, level);
    btBowlFront(g, bw, light);
  };

  // which nest bubble is next to fill
  const shown = () => Math.min(count, max);
  const loop = btLoop(cv, (dt, now) => {
    if (reduced) {
      nest.forEach((n, i) => ((n.on = i < shown() ? 1 : 0), (n.pop = 0)));
      draw(now);
      return false;
    }
    t += dt;
    // bubbles still owed to the nest: the fish goes up under it and blows them one at a time
    const owed = nest.findIndex((n, i) => i < shown() && n.on === 0 && !rising.some((r) => r.i === i));
    const goal: [number, number] | null = owed >= 0 || rising.length ? [0.05 + (fish.x.x > 0.05 ? 0.28 : -0.28), SURF + 0.24] : null;
    btSwim(fish, dt, [-0.5, 0.5, -0.25, 0.25], goal, goal ? 6 : 1.8);
    if (owed >= 0 && Math.abs(fish.y.x - (SURF + 0.24)) < 0.05 && Math.abs(fish.x.v) < 0.25 && (blowAt < 0 || t - blowAt > 0.45)) {
      blowAt = t;
      const mx = fish.x.x + Math.sign(fish.face.x) * 0.2;
      rising.push({ x: mx, y: fish.y.x - 0.04, r: nest[owed]!.r, i: owed });
    }
    for (const r of rising) {
      const n = nest[r.i]!;
      r.y -= 0.6 * dt;
      r.x += (n.x - r.x) * Math.min(1, dt * 4);
      if (r.y <= SURF + n.y) n.on = 0.02;
    }
    for (let i = rising.length - 1; i >= 0; i--) if (nest[rising[i]!.i]!.on > 0) rising.splice(i, 1);
    // extra bubbles pop from the outside in, one after another
    let last = -1;
    for (let i = 0; i < max; i++) if (i >= shown() && nest[i]!.on > 0) last = i;
    if (last >= 0 && t - lastPop > 0.09) {
      lastPop = t;
      nest[last]!.on = 0;
      nest[last]!.pop = 0.001;
    }
    for (let i = 0; i < max; i++) {
      const n = nest[i]!;
      if (i < shown()) {
        if (n.on > 0) n.on = Math.min(1, n.on + dt * 5);
        n.pop = 0;
      }
      if (n.pop > 0) n.pop = Math.min(1, n.pop + dt * 3);
    }
    draw(now);
    return true;
  });

  let popT = 0;
  const sync = (bump: boolean) => {
    num.textContent = count > max ? `${max}+` : String(count);
    if (count) num.removeAttribute('data-z');
    else num.setAttribute('data-z', '');
    b.setAttribute('aria-label', count ? `${label}, ${count} new` : `${label}, none new`);
    if (bump && !reduced) {
      num.classList.add('mmbtn-pop');
      clearTimeout(popT);
      popT = window.setTimeout(() => num.classList.remove('mmbtn-pop'), 220);
    }
  };
  const set = (n: number, announce = false) => {
    n = Math.max(0, Math.round(n));
    if (n === count) return;
    const up = n > count;
    count = n;
    sync(up);
    if (announce && up) say(`${count} new ${label.toLowerCase()}`);
    loop.kick();
  };
  b.addEventListener('click', () => {
    if (opts.onClick?.() !== false) set(0);
  });

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => (setup(), draw(performance.now()))) : null;
  ro?.observe(sc);
  setup();
  sync(false);
  draw(performance.now());
  const stopAuto = btAutoplay(root, opts.autoplay, () => (count >= 7 ? set(0) : set(count + 1, true)));

  return {
    get count() {
      return count;
    },
    setCount: (n) => set(n, true),
    destroy() {
      stopAuto();
      clearTimeout(popT);
      loop.stop();
      ro?.disconnect();
      root.remove();
    },
  };
}
