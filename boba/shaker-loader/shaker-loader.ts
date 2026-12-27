/*!
 * Shaker Loader · Motionmart · Boba pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A loading indicator that is a clear tea shaker being worked: it is tossed and rattled, the pearls fly about inside
 * (simulated in the shaker's own frame, so they feel every jerk), the tea sloshes against the walls and turns to
 * froth; then it is set down and the froth rises and settles into layers, foam over tea over pearls, before the next
 * shake. role="status" with a visible label. Reduced motion: the layered shaker at rest, no shaking.
 * Framework-free: the React, Vue and HTML exports all wrap this file.
 */
export interface ShakerLoaderOptions {
  /** Visible label and status text. Default "Shaking your order". */
  label?: string;
  /** Seconds for one shake and settle. Default 3.6. */
  cycle?: number;
  dark?: boolean;
  /** Accepted for a uniform API; the loader always runs. */
  autoplay?: number | false;
}
export interface ShakerLoader {
  setLabel(text: string): void;
  destroy(): void;
}

const CSS = `
.mmbbk{display:flex;flex-direction:column;align-items:center;gap:6px;padding:4px 12px 16px;max-width:100%}
.mmbbk .mmbbk-c{position:relative;width:260px;height:360px;flex:none}
.mmbbk .mmbbk-c canvas{position:absolute;left:0;top:0;pointer-events:none}
.mmbbk .mmbbk-l{font-size:19px;font-weight:450;letter-spacing:-.01em;text-align:center}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmbbk-css')) return;
  const s = document.createElement('style');
  s.id = 'mmbbk-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

// ---- Boba kit (bubble tea: a clear cup with condensation, milk tea in the accent, glossy tapioca pearls that sink and pile, a wide straw, a sealed film lid) ----
const BOBA_CSS = `
.mmbb,.mmbb *,.mmbb *::before,.mmbb *::after{box-sizing:border-box}
.mmbb{--mmbb-a:var(--boba-accent,#9000ff);--mmbb-ink:var(--boba-ink,#ffffff);
--mmbb-tx:#eef0f4;--mmbb-soft:rgb(238 240 244/.62);--mmbb-line:rgb(255 255 255/.14);--mmbb-table:#101114;
--mmbb-at:color-mix(in srgb,var(--mmbb-a) 55%,#fff);--mmbb-lift:0 1px 2px rgb(0 0 0/.45),0 16px 26px -12px rgb(0 0 0/.75);
--mmbb-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 15px/1.4 var(--mm-font-body,system-ui,sans-serif);color:var(--mmbb-tx);text-wrap:pretty}
:where([data-theme=light]) .mmbb:not(.mmbb--dark):not(:where([data-theme=dark]) .mmbb),.mmbb.mmbb--light{
--mmbb-tx:#15171c;--mmbb-soft:rgb(21 23 28/.6);--mmbb-line:rgb(10 20 30/.14);--mmbb-table:#e4e6ea;
--mmbb-at:color-mix(in srgb,var(--mmbb-a) 80%,#000);--mmbb-lift:0 1px 2px rgb(10 20 30/.14),0 16px 26px -12px rgb(10 20 30/.35)}
:where(.mmbb) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmbb [hidden]{display:none!important}
.mmbb :focus-visible{outline:2px solid var(--mmbb-at);outline-offset:3px}
.mmbb canvas{display:block}
.mmbb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmbb .mmbb-num{font-family:var(--mmbb-num);font-weight:300;font-variant-numeric:tabular-nums;letter-spacing:-.02em;line-height:1}
.mmbb .mmbb-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 22px;border-radius:999px;font-size:15.5px;font-weight:500;color:var(--mmbb-ink);
background:linear-gradient(180deg,color-mix(in srgb,var(--mmbb-a) 70%,#fff),var(--mmbb-a) 50%,color-mix(in srgb,var(--mmbb-a) 82%,#000));
box-shadow:inset 0 1px 0 rgb(255 255 255/.42),inset 0 -2px 0 rgb(0 0 0/.2),var(--mmbb-lift);transition:transform .15s,filter .2s}
.mmbb .mmbb-btn:hover{filter:brightness(1.07)}
.mmbb .mmbb-btn:active{transform:scale(.97)}
.mmbb .mmbb-btn--q{color:var(--mmbb-tx);background:linear-gradient(180deg,color-mix(in srgb,var(--mmbb-tx) 15%,transparent),color-mix(in srgb,var(--mmbb-tx) 6%,transparent));box-shadow:inset 0 1px 0 rgb(255 255 255/.14),var(--mmbb-lift)}
@media (prefers-reduced-motion:reduce){.mmbb .mmbb-btn{transition:none}}
`;
export function bobaInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmbb-css')) return;
  const s = document.createElement('style');
  s.id = 'mmbb-css';
  s.textContent = BOBA_CSS;
  document.head.appendChild(s);
}
export const bbReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const bbClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const bbLerp = (a: number, b: number, t: number) => a + (b - a) * t;
let bbN = 0;
/** A page-unique id for ARIA wiring. */
export const bbId = (p: string) => `${p}-${(++bbN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export function bbRoot(cls: string, dark?: boolean) {
  const r = document.createElement('div');
  r.className = `mmbb ${cls}${dark === true ? ' mmbb--dark' : dark === false ? ' mmbb--light' : ''}`;
  return r;
}
/** Builds an element: bbEl('button', 'cls', { type: 'button' }, 'text'). */
export function bbEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}
/** A polite live region: say() announces a sentence to screen readers. */
export function bbAnnouncer(root: HTMLElement) {
  const r = bbEl('div', 'mmbb-sr', { 'aria-live': 'polite', 'aria-atomic': 'true' });
  root.appendChild(r);
  let t = 0;
  return (msg: string) => {
    r.textContent = '';
    clearTimeout(t);
    t = window.setTimeout(() => (r.textContent = msg), 40);
  };
}
/** rAF loop that sleeps off screen; frame(dt, now) returns false to stop until kick(). */
export function bbLoop(el: Element, frame: (dt: number, now: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick() {
    const now = performance.now();
    const dt = bbClamp((now - last) / 1000, 0, 1 / 24);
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
export function bbAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void, onStop?: () => void) {
  if (!ms || bbReduced()) return () => {};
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
export function bbRng(seed: number) {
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
export function bbHash(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return h >>> 0;
}
const bbDpr = () => Math.min(2, (typeof devicePixelRatio === 'number' ? devicePixelRatio : 1) || 1);
/** Canvas sized to its laid-out box at device pixel ratio; returns the 2D context already scaled. */
export function bbCanvas(cv: HTMLCanvasElement, w: number, h: number) {
  const dpr = bbDpr();
  const pw = Math.max(1, Math.round(w * dpr)), ph = Math.max(1, Math.round(h * dpr));
  if (cv.width !== pw || cv.height !== ph) (cv.width = pw), (cv.height = ph);
  cv.style.width = `${w}px`;
  cv.style.height = `${h}px`;
  const g = cv.getContext('2d')!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return g;
}
export type BbRgb = [number, number, number];
/** Resolves any CSS colour (var(), color-mix()) inside `root` to rgb 0-255. */
export function bbResolve(root: HTMLElement, css: string): BbRgb {
  const p = bbEl('i', '', { 'aria-hidden': 'true' });
  p.style.cssText = `position:absolute;width:0;height:0;visibility:hidden;color:${css}`;
  root.appendChild(p);
  const c = getComputedStyle(p).color;
  p.remove();
  const n = (c.match(/[\d.]+/g) ?? []).map(Number);
  if (c.startsWith('color(')) return [Math.round(n[0]! * 255), Math.round(n[1]! * 255), Math.round(n[2]! * 255)];
  return [n[0] ?? 0, n[1] ?? 0, n[2] ?? 0];
}
export const bbCss = (c: BbRgb, al = 1) => `rgb(${c[0] | 0} ${c[1] | 0} ${c[2] | 0}${al < 1 ? ` / ${al.toFixed(3)}` : ''})`;
const bbLum = (c: BbRgb) => {
  const l = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * l(c[0]) + 0.7152 * l(c[1]) + 0.0722 * l(c[2]);
};

// ---- bubble tea ----
// One light from above and a little to the left. A clear PET cup seen slightly from above (two ellipses joined by
// tapered walls), cold milk tea in tints of the accent, glossy tapioca pearls that sink, pile and jostle (a small
// circle simulation that knows the cup's taper and the tea's drag), a wide translucent straw with an angled tip,
// condensation on the cold part of the cup and a heat-sealed film lid that dents and tears.
export type BbCup = { cx: number; top: number; bot: number; rt: number; rb: number; e: number };
/** Half width of the cup at height y. */
export const bbHw = (c: BbCup, y: number) => bbLerp(c.rt, c.rb, bbClamp((y - c.top) / (c.bot - c.top), 0, 1));
export const bbMix = (a: BbRgb, b: BbRgb, t: number): BbRgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const BB_MILK: BbRgb = [247, 240, 233];
/** Milk tea from the accent: the body, the deep syrupy bottom and the lighter surface. */
export function bbTea(c: BbRgb, milk = 0.38) {
  const body = bbMix(c, BB_MILK, milk);
  return { body, deep: bbMix(bbMix(c, BB_MILK, milk * 0.35), [10, 4, 18], 0.22), top: bbMix(body, [255, 255, 255], 0.3) };
}
export type BbTeaCol = ReturnType<typeof bbTea>;
/** The cup's outline (rim back arc, tapered walls, base front arc); `inset` shrinks it to the inside of the wall. */
export function bbCupPath(c: BbCup, inset = 0) {
  const p = new Path2D();
  const rt = c.rt - inset, rb = c.rb - inset, b = c.bot - inset * 0.6;
  p.moveTo(c.cx - rt, c.top);
  p.ellipse(c.cx, c.top, rt, Math.max(0.1, rt * c.e), 0, Math.PI, Math.PI * 2);
  p.lineTo(c.cx + rb, b);
  p.ellipse(c.cx, b, rb, Math.max(0.1, rb * c.e), 0, 0, Math.PI);
  p.closePath();
  return p;
}
/** Contact shadow under the cup; on a light table the light that passed through the tea tints it. */
export function bbShadow(g: CanvasRenderingContext2D, c: BbCup, light: boolean, tint?: BbRgb, k = 1) {
  const ry = c.rb * c.e;
  g.save();
  g.translate(c.cx + 3, c.bot + ry * 0.35);
  g.scale(1, Math.max(0.12, (ry * 1.5 + 5) / (c.rb * 1.3)));
  const r = c.rb * 1.3;
  const sg = g.createRadialGradient(0, 0, r * 0.3, 0, 0, r);
  sg.addColorStop(0, `rgb(0 0 0 / ${(light ? 0.3 : 0.7) * k})`);
  sg.addColorStop(1, 'rgb(0 0 0 / 0)');
  g.fillStyle = sg;
  g.beginPath();
  g.arc(0, 0, r, 0, Math.PI * 2);
  g.fill();
  if (light && tint) {
    const tg = g.createRadialGradient(r * 0.25, r * 0.15, 0, r * 0.25, r * 0.15, r * 0.7);
    tg.addColorStop(0, bbCss(tint, 0.28 * k));
    tg.addColorStop(1, bbCss(tint, 0));
    g.fillStyle = tg;
    g.beginPath();
    g.arc(r * 0.25, r * 0.15, r * 0.7, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}
/** The inside of the cup behind the contents: the far wall and the back of the rim. */
export function bbCupBack(g: CanvasRenderingContext2D, c: BbCup, light: boolean) {
  g.save();
  g.fillStyle = light ? 'rgb(255 255 255 / .35)' : 'rgb(255 255 255 / .035)';
  g.fill(bbCupPath(c));
  g.lineWidth = 1.2;
  g.strokeStyle = light ? 'rgb(20 24 32 / .16)' : 'rgb(255 255 255 / .16)';
  g.beginPath();
  g.ellipse(c.cx, c.bot, c.rb - 2, Math.max(0.1, (c.rb - 2) * c.e), 0, Math.PI, Math.PI * 2);
  g.stroke();
  g.restore();
}
export type BbSurf = {
  /** Height of the tea's surface. */
  level: number;
  /** Slope of the surface (px per px), for sloshing. */
  tilt?: number;
  /** Ripple height and phase (seconds). */
  wave?: number;
  t?: number;
  /** Ripple rings on the surface: centre x and age 0-1. */
  ring?: { x: number; a: number }[];
};
const bbSurfY = (c: BbCup, s: BbSurf, x: number) => s.level + (s.tilt ?? 0) * (x - c.cx) + (s.wave ?? 0) * Math.sin((x - c.cx) * 0.07 + (s.t ?? 0) * 7);
/** Milk tea up to s.level: a body shaded like a lit cylinder and a surface seen slightly from above. */
export function bbLiquid(g: CanvasRenderingContext2D, c: BbCup, s: BbSurf, col: BbTeaCol, light: boolean, o: { layers?: { y: number; col: BbRgb }[]; foam?: number } = {}) {
  if (s.level >= c.bot - 1) return;
  const hw = bbHw(c, s.level), ry = Math.max(0.1, hw * c.e), N = 40;
  g.save();
  g.clip(bbCupPath(c, 2.2));
  const body = new Path2D();
  for (let i = 0; i <= N; i++) {
    const a = Math.PI + (i / N) * Math.PI, x = c.cx + Math.cos(a) * hw, y = bbSurfY(c, s, x) + Math.sin(a) * ry;
    i ? body.lineTo(x, y) : body.moveTo(x, y);
  }
  body.lineTo(c.cx + c.rt + 40, c.bot + c.rt);
  body.lineTo(c.cx - c.rt - 40, c.bot + c.rt);
  body.closePath();
  const vg = g.createLinearGradient(0, s.level, 0, c.bot + c.rb * c.e);
  vg.addColorStop(0, bbCss(col.body));
  vg.addColorStop(0.55, bbCss(bbMix(col.body, col.deep, 0.35)));
  vg.addColorStop(1, bbCss(col.deep));
  g.fillStyle = vg;
  g.fill(body);
  // layered drinks (foam cap, milk over syrup): bands that follow the surface's tilt
  for (const L of o.layers ?? []) {
    const lp = new Path2D();
    for (let i = 0; i <= N; i++) {
      const a = Math.PI + (i / N) * Math.PI, x = c.cx + Math.cos(a) * c.rt * 1.2, y = L.y + (s.tilt ?? 0) * (x - c.cx) + Math.sin(a) * ry * 0.3;
      i ? lp.lineTo(x, y) : lp.moveTo(x, y);
    }
    lp.lineTo(c.cx + c.rt + 40, c.bot + c.rt);
    lp.lineTo(c.cx - c.rt - 40, c.bot + c.rt);
    lp.closePath();
    g.save();
    g.clip(body);
    const lg = g.createLinearGradient(0, L.y - 10, 0, L.y + 22);
    lg.addColorStop(0, bbCss(L.col, 0));
    lg.addColorStop(0.4, bbCss(L.col, 0.92));
    lg.addColorStop(1, bbCss(L.col, 1));
    g.fillStyle = lg;
    g.fill(lp);
    g.restore();
  }
  // the cylinder: darker where the wall turns away, a lit band left of centre
  const hg = g.createLinearGradient(c.cx - c.rt, 0, c.cx + c.rt, 0);
  hg.addColorStop(0, 'rgb(0 0 0 / .26)');
  hg.addColorStop(0.2, 'rgb(0 0 0 / .04)');
  hg.addColorStop(0.36, 'rgb(255 255 255 / .1)');
  hg.addColorStop(0.62, 'rgb(0 0 0 / 0)');
  hg.addColorStop(1, 'rgb(0 0 0 / .32)');
  g.fillStyle = hg;
  g.fill(body);
  // the surface, brighter toward the back where it mirrors the light
  const sf = new Path2D();
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2, x = c.cx + Math.cos(a) * hw, y = bbSurfY(c, s, x) + Math.sin(a) * ry;
    i ? sf.lineTo(x, y) : sf.moveTo(x, y);
  }
  sf.closePath();
  const sg = g.createLinearGradient(0, s.level - ry, 0, s.level + ry);
  sg.addColorStop(0, bbCss(bbMix(col.top, [255, 255, 255], 0.3)));
  sg.addColorStop(1, bbCss(bbMix(col.top, col.body, 0.5)));
  g.fillStyle = sg;
  g.fill(sf);
  if (o.foam) {
    // micro-foam: fine bubbles on the surface
    const rnd = bbRng(91);
    g.fillStyle = `rgb(255 255 255 / ${0.5 * o.foam})`;
    for (let i = 0; i < 70; i++) {
      const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * 0.94, x = c.cx + Math.cos(a) * hw * d, y = bbSurfY(c, s, x) + Math.sin(a) * ry * d;
      g.beginPath();
      g.arc(x, y, (0.6 + rnd() * 1.6) * o.foam, 0, Math.PI * 2);
      g.fill();
    }
  }
  for (const r of s.ring ?? []) {
    g.strokeStyle = `rgb(255 255 255 / ${0.55 * (1 - r.a)})`;
    g.lineWidth = 1.4;
    g.beginPath();
    const rr = 4 + r.a * hw * 0.7;
    g.ellipse(r.x, bbSurfY(c, s, r.x), rr, Math.max(0.1, rr * c.e), 0, 0, Math.PI * 2);
    g.stroke();
  }
  // the meniscus: a bright line where the tea meets the far wall
  g.strokeStyle = `rgb(255 255 255 / ${light ? 0.75 : 0.55})`;
  g.lineWidth = 1.1;
  g.beginPath();
  for (let i = 0; i <= N; i++) {
    const a = Math.PI + (i / N) * Math.PI, x = c.cx + Math.cos(a) * (hw - 0.6), y = bbSurfY(c, s, x) + Math.sin(a) * (ry - 0.3);
    i ? g.lineTo(x, y) : g.moveTo(x, y);
  }
  g.stroke();
  g.restore();
}
const bbPearlCache = new Map<string, HTMLCanvasElement>();
/** A tapioca pearl: dark brown sugar gel, light glowing through its lower side, a sharp window highlight. */
export function bbPearl(g: CanvasRenderingContext2D, x: number, y: number, r: number, tint?: BbRgb, alpha = 1) {
  if (r < 0.5 || alpha <= 0) return;
  const q = Math.max(1, Math.round(r * 2)) / 2, key = `${q}|${tint ? tint.map((v) => v >> 4).join(',') : ''}`;
  let sp = bbPearlCache.get(key);
  if (!sp) {
    const S = 2, pad = 2, d = Math.ceil((q + pad) * 2 * S);
    sp = document.createElement('canvas');
    sp.width = sp.height = d;
    const p = sp.getContext('2d')!;
    p.scale(S, S);
    p.translate(q + pad, q + pad);
    const base = p.createRadialGradient(-q * 0.3, -q * 0.38, 0, 0, 0, q);
    base.addColorStop(0, '#6e3c22');
    base.addColorStop(0.32, '#35180c');
    base.addColorStop(0.8, '#140804');
    base.addColorStop(1, '#0a0402');
    p.fillStyle = base;
    p.beginPath();
    p.arc(0, 0, q, 0, Math.PI * 2);
    p.fill();
    // light passing through the gel collects at the far lower side
    const tr = p.createRadialGradient(q * 0.28, q * 0.5, 0, q * 0.28, q * 0.5, q * 0.62);
    tr.addColorStop(0, 'rgb(170 92 44 / .55)');
    tr.addColorStop(1, 'rgb(170 92 44 / 0)');
    p.fillStyle = tr;
    p.beginPath();
    p.arc(0, 0, q, 0, Math.PI * 2);
    p.fill();
    if (tint) {
      // the tea it sits in, reflected along the rim
      p.strokeStyle = bbCss(tint, 0.45);
      p.lineWidth = Math.max(0.8, q * 0.14);
      p.beginPath();
      p.arc(0, 0, q - p.lineWidth / 2, 0.15, Math.PI - 0.15);
      p.stroke();
    }
    p.fillStyle = 'rgb(255 255 255 / .22)';
    p.beginPath();
    p.ellipse(-q * 0.3, -q * 0.36, q * 0.5, q * 0.34, -0.5, 0, Math.PI * 2);
    p.fill();
    p.fillStyle = 'rgb(255 255 255 / .92)';
    p.beginPath();
    p.ellipse(-q * 0.34, -q * 0.44, q * 0.24, q * 0.14, -0.55, 0, Math.PI * 2);
    p.fill();
    p.fillStyle = 'rgb(255 255 255 / .5)';
    p.beginPath();
    p.arc(q * 0.42, q * 0.3, q * 0.07, 0, Math.PI * 2);
    p.fill();
    bbPearlCache.set(key, sp);
  }
  const w = (q + 2) * 2;
  if (alpha < 1) g.globalAlpha *= alpha;
  g.drawImage(sp, x - q - 2, y - q - 2, w, w);
  if (alpha < 1) g.globalAlpha /= alpha;
}
export type BbP = { x: number; y: number; vx: number; vy: number; r: number; free?: boolean };
export type BbPEnv = {
  c: BbCup;
  /** Inside floor of the cup. */
  floor: number;
  /** Tea surface: below it pearls sink slowly. */
  level: number;
  /** Gravity direction (unit-ish, in the cup's frame) and strength multiplier. */
  gx?: number;
  gy?: number;
  /** A lid: pearls stop here (shaker). */
  ceil?: number;
};
/** Steps the pearls: gravity, the tea's drag and lift, the tapered walls, the floor and pearl-on-pearl contacts. */
export function bbPStep(ps: BbP[], dt: number, env: BbPEnv) {
  const sub = 3, h = dt / sub, G = 1500, c = env.c;
  for (let s = 0; s < sub; s++) {
    for (const p of ps) {
      if (p.free) continue;
      const wet = p.y > env.level;
      const k = wet ? 0.34 : 1;
      p.vx += (env.gx ?? 0) * G * k * h;
      p.vy += (env.gy ?? 1) * G * k * h;
      const d = Math.exp(-(wet ? 5 : 0.15) * h);
      p.vx *= d;
      p.vy *= d;
      p.x += p.vx * h;
      p.y += p.vy * h;
      if (p.y > c.top - p.r) {
        const hw = bbHw(c, p.y) - p.r - 2.5;
        if (p.x < c.cx - hw) (p.x = c.cx - hw), p.vx < 0 && (p.vx *= -0.3);
        if (p.x > c.cx + hw) (p.x = c.cx + hw), p.vx > 0 && (p.vx *= -0.3);
      }
      if (p.y > env.floor - p.r) {
        p.y = env.floor - p.r;
        if (p.vy > 0) p.vy *= -0.22;
        p.vx *= 0.94;
      }
      if (env.ceil !== undefined && p.y < env.ceil + p.r) (p.y = env.ceil + p.r), p.vy < 0 && (p.vy *= -0.3);
    }
    for (let i = 0; i < ps.length; i++) {
      const a = ps[i]!;
      for (let j = i + 1; j < ps.length; j++) {
        const b = ps[j]!;
        if (a.free && b.free) continue;
        const dx = b.x - a.x, dy = b.y - a.y, m = a.r + b.r, d2 = dx * dx + dy * dy;
        if (d2 >= m * m || d2 < 1e-6) continue;
        const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = m - d;
        const wa = a.free ? 0 : b.free ? 1 : 0.5, wb = 1 - wa;
        a.x -= nx * ov * wa;
        a.y -= ny * ov * wa;
        b.x += nx * ov * wb;
        b.y += ny * ov * wb;
        const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (rv < 0) {
          const j2 = -rv * 1.15;
          a.vx -= nx * j2 * wa;
          a.vy -= ny * j2 * wa;
          b.vx += nx * j2 * wb;
          b.vy += ny * j2 * wb;
        }
      }
    }
  }
}
/** Mean squared speed of the pearls (rest below ~40). */
export function bbPEnergy(ps: BbP[]) {
  let e = 0, n = 0;
  for (const p of ps) if (!p.free) (e += p.vx * p.vx + p.vy * p.vy), n++;
  return n ? e / n : 0;
}
/** Settled pile of n pearls on the cup floor (seeded), for first paint. */
export function bbPile(c: BbCup, floor: number, n: number, r: number, seed = 5): BbP[] {
  const rnd = bbRng(seed), ps: BbP[] = [];
  for (let i = 0; i < n; i++) ps.push({ x: c.cx + (rnd() - 0.5) * bbHw(c, floor) * 1.2, y: floor - r - i * r * 0.5, vx: 0, vy: 0, r: r * (0.92 + rnd() * 0.14) });
  for (let k = 0; k < 160; k++) bbPStep(ps, 1 / 60, { c, floor, level: c.top });
  for (const p of ps) (p.vx = 0), (p.vy = 0);
  return ps;
}
/**
 * A wide straw from (x0, y0), the angled tip, to (x1, y1), the open end; radius r. Translucent plastic in `col`.
 * `fill` (0-1 from the tip) is tea drawn up inside; `pearls` are positions along it (px from the tip) shown through
 * the wall; `alpha` fades the whole straw (the part seen through tea).
 */
export function bbStraw(g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, r: number, col: BbRgb, o: { fill?: number; tea?: BbRgb; pearls?: { t: number; r: number }[]; alpha?: number; light?: boolean } = {}) {
  const L = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0), al = o.alpha ?? 1;
  g.save();
  g.translate(x0, y0);
  g.rotate(ang);
  g.globalAlpha *= al;
  const tip = r * 1.7;
  const body = new Path2D();
  body.moveTo(tip, -r);
  body.lineTo(L, -r);
  body.lineTo(L, r);
  body.lineTo(0, r);
  body.closePath();
  // the far wall
  g.fillStyle = bbCss(bbMix(col, [0, 0, 0], 0.35), 0.34);
  g.fill(body);
  if (o.fill && o.tea) {
    g.save();
    g.clip(body);
    g.fillStyle = bbCss(o.tea, 0.95);
    g.fillRect(0, -r, L * o.fill, r * 2);
    g.restore();
  }
  for (const p of o.pearls ?? []) {
    g.save();
    g.translate(p.t, 0);
    g.rotate(-ang);
    bbPearl(g, 0, 0, Math.min(p.r, r * 0.9));
    g.restore();
  }
  // the near wall: thick at the edges, thin and clear in the middle, a highlight along the lit side
  const pg = g.createLinearGradient(0, -r, 0, r);
  pg.addColorStop(0, bbCss(bbMix(col, [0, 0, 0], 0.25), 0.92));
  pg.addColorStop(0.14, bbCss(col, 0.62));
  pg.addColorStop(0.24, bbCss(bbMix(col, [255, 255, 255], 0.75), 0.75));
  pg.addColorStop(0.32, bbCss(col, 0.3));
  pg.addColorStop(0.7, bbCss(col, 0.24));
  pg.addColorStop(0.9, bbCss(col, 0.6));
  pg.addColorStop(1, bbCss(bbMix(col, [0, 0, 0], 0.35), 0.95));
  g.fillStyle = pg;
  g.fill(body);
  // the open end and the cut edge of the tip
  g.fillStyle = bbCss(bbMix(col, [0, 0, 0], 0.55), 0.95);
  g.beginPath();
  g.ellipse(L, 0, r * 0.32, r, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = bbCss(bbMix(col, [255, 255, 255], 0.55), 0.95);
  g.lineWidth = 1.6;
  g.beginPath();
  g.ellipse(L, 0, r * 0.32, r - 0.8, 0, 0, Math.PI * 2);
  g.stroke();
  g.strokeStyle = bbCss(bbMix(col, [255, 255, 255], 0.5), 0.9);
  g.lineWidth = 1.4;
  g.beginPath();
  g.moveTo(tip, -r + 0.7);
  g.lineTo(0.7, r - 0.7);
  g.stroke();
  g.restore();
}
/** Position along a straw from tip (x0, y0) to (x1, y1) at distance t from the tip. */
export const bbAlong = (x0: number, y0: number, x1: number, y1: number, t: number): [number, number] => {
  const L = Math.hypot(x1 - x0, y1 - y0) || 1;
  return [x0 + ((x1 - x0) * t) / L, y0 + ((y1 - y0) * t) / L];
};
/**
 * The cup's near wall: reflections of the light, rolled rim, base ring, and condensation on the cold part (below
 * `cold`): a light fog, beads of water acting as tiny lenses and a few runs that wiped the fog away.
 */
export function bbCupFront(g: CanvasRenderingContext2D, c: BbCup, light: boolean, o: { seed?: number; cold?: number; drops?: number; rim?: boolean } = {}) {
  const sil = bbCupPath(c);
  const xu = (u: number, y: number) => c.cx + u * bbHw(c, y);
  g.save();
  g.clip(sil);
  const cold = o.cold ?? c.bot;
  if (cold < c.bot - 4) {
    const fg = g.createLinearGradient(0, cold - 8, 0, cold + 14);
    fg.addColorStop(0, 'rgb(255 255 255 / 0)');
    fg.addColorStop(1, `rgb(255 255 255 / ${light ? 0.12 : 0.085})`);
    g.fillStyle = fg;
    g.fillRect(c.cx - c.rt - 2, cold - 8, c.rt * 2 + 4, c.bot - cold + 20);
    const rnd = bbRng(o.seed ?? 3);
    const n = o.drops ?? Math.round(((c.bot - cold) * c.rt) / 330);
    // runs first, then beads on top
    for (let i = 0; i < 3; i++) {
      const u = -0.55 + i * 0.5 + (rnd() - 0.5) * 0.2, y0 = cold + (c.bot - cold) * (0.05 + rnd() * 0.2), y1 = y0 + (c.bot - cold) * (0.25 + rnd() * 0.35);
      if (y1 > c.bot - 6) continue;
      const x0 = xu(u, y0), x1 = xu(u, y1);
      g.strokeStyle = 'rgb(255 255 255 / .1)';
      g.lineWidth = 2.6;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x0, y0);
      g.quadraticCurveTo((x0 + x1) / 2 + 1.5, (y0 + y1) / 2, x1, y1);
      g.stroke();
      bbBead(g, x1, y1 + 1.5, 3.2, 1);
    }
    for (let i = 0; i < n; i++) {
      const u = (rnd() * 2 - 1) * 0.94, y = bbLerp(cold + 4, c.bot - 6, rnd() ** 0.8), r = 1.1 + rnd() ** 1.6 * 3;
      bbBead(g, xu(u, y), y, r, 0.45 + 0.55 * Math.sqrt(1 - u * u));
    }
  }
  // the light reflected in the wall: a soft band on the left, a sharp line on the right
  const band = (u0: number, u1: number, a: number) => {
    const p = new Path2D();
    p.moveTo(xu(u0, c.top), c.top);
    p.lineTo(xu(u1, c.top), c.top);
    p.lineTo(xu(u1, c.bot), c.bot);
    p.lineTo(xu(u0, c.bot), c.bot);
    p.closePath();
    const bg = g.createLinearGradient(xu(u0, c.top), 0, xu(u1, c.top), 0);
    bg.addColorStop(0, 'rgb(255 255 255 / 0)');
    bg.addColorStop(0.5, `rgb(255 255 255 / ${a})`);
    bg.addColorStop(1, 'rgb(255 255 255 / 0)');
    g.fillStyle = bg;
    g.fill(p);
  };
  band(-0.8, -0.5, 0.3);
  band(-0.45, -0.38, 0.14);
  band(0.7, 0.8, 0.42);
  g.restore();
  g.save();
  // wall edges: plastic seen edge-on
  g.lineWidth = 1.2;
  g.strokeStyle = light ? 'rgb(20 24 32 / .32)' : 'rgb(255 255 255 / .3)';
  g.beginPath();
  g.moveTo(c.cx - c.rt, c.top);
  g.lineTo(c.cx - c.rb, c.bot);
  g.moveTo(c.cx + c.rt, c.top);
  g.lineTo(c.cx + c.rb, c.bot);
  g.stroke();
  // base: a moulded foot ring and a second ridge just above it
  const eb = Math.max(0.1, c.rb * c.e);
  g.strokeStyle = light ? 'rgb(20 24 32 / .28)' : 'rgb(255 255 255 / .3)';
  g.lineWidth = 1.4;
  g.beginPath();
  g.ellipse(c.cx, c.bot, c.rb, eb, 0, 0, Math.PI);
  g.stroke();
  g.strokeStyle = 'rgb(255 255 255 / .2)';
  g.lineWidth = 1;
  g.beginPath();
  g.ellipse(c.cx, c.bot - 7, bbHw(c, c.bot - 7), Math.max(0.1, bbHw(c, c.bot - 7) * c.e), 0, 0.2, Math.PI - 0.2);
  g.stroke();
  if (o.rim !== false) {
    // rolled rim
    const et = Math.max(0.1, c.rt * c.e);
    g.lineWidth = 3.4;
    g.strokeStyle = light ? 'rgb(255 255 255 / .9)' : 'rgb(255 255 255 / .5)';
    g.beginPath();
    g.ellipse(c.cx, c.top, c.rt, et, 0, 0, Math.PI);
    g.stroke();
    g.strokeStyle = light ? 'rgb(255 255 255 / .7)' : 'rgb(255 255 255 / .28)';
    g.beginPath();
    g.ellipse(c.cx, c.top, c.rt, et, 0, Math.PI, Math.PI * 2);
    g.stroke();
    g.lineWidth = 1;
    g.strokeStyle = light ? 'rgb(20 24 32 / .35)' : 'rgb(0 0 0 / .45)';
    g.beginPath();
    g.ellipse(c.cx, c.top + 2.4, c.rt - 0.5, et, 0, 0.15, Math.PI - 0.15);
    g.stroke();
  }
  g.restore();
}
/** One bead of condensation: a tiny lens, dark at its lower edge, a glint above, light focused below. */
export function bbBead(g: CanvasRenderingContext2D, x: number, y: number, r: number, sx = 1) {
  g.fillStyle = 'rgb(255 255 255 / .1)';
  g.beginPath();
  g.ellipse(x, y, r * sx, r, 0, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = 'rgb(0 0 0 / .32)';
  g.lineWidth = Math.max(0.6, r * 0.35);
  g.beginPath();
  g.ellipse(x, y, r * sx * 0.85, r * 0.85, 0, 0.35, Math.PI - 0.35);
  g.stroke();
  g.fillStyle = 'rgb(255 255 255 / .9)';
  g.beginPath();
  g.arc(x - r * sx * 0.3, y - r * 0.38, Math.max(0.35, r * 0.28), 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgb(255 255 255 / .35)';
  g.beginPath();
  g.arc(x + r * sx * 0.15, y + r * 0.45, Math.max(0.3, r * 0.22), 0, Math.PI * 2);
  g.fill();
}
/**
 * The heat-sealed film lid on the rim: printed with a ring of small pearls in the accent, a crimped seal ring, a
 * sheen. `dent` (0-1) presses it down at (dx, dy); `tear` (0-1) opens a hole there with flaps folded in.
 */
export function bbFilm(g: CanvasRenderingContext2D, c: BbCup, col: BbRgb, light: boolean, o: { dent?: number; dx?: number; dy?: number; tear?: number; seed?: number; tea?: BbRgb; sheen?: number } = {}) {
  const rx = c.rt + 1, ry = Math.max(0.1, rx * c.e);
  g.save();
  const film = new Path2D();
  film.ellipse(c.cx, c.top, rx, ry, 0, 0, Math.PI * 2);
  const fg = g.createLinearGradient(0, c.top - ry, 0, c.top + ry);
  fg.addColorStop(0, light ? 'rgb(252 251 253 / .96)' : 'rgb(236 232 242 / .94)');
  fg.addColorStop(1, light ? 'rgb(232 228 238 / .96)' : 'rgb(196 190 206 / .94)');
  g.fillStyle = fg;
  g.fill(film);
  g.clip(film);
  // print: in the film's own plane (a circle squashed by the view)
  g.save();
  g.translate(c.cx, c.top);
  g.scale(1, c.e);
  const R = rx;
  g.strokeStyle = bbCss(col, 0.75);
  g.lineWidth = R * 0.05;
  g.beginPath();
  g.arc(0, 0, R * 0.8, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = R * 0.016;
  g.beginPath();
  g.arc(0, 0, R * 0.68, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = bbCss(col, 0.8);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    g.beginPath();
    g.arc(Math.cos(a) * R * 0.58, Math.sin(a) * R * 0.58, R * 0.028, 0, Math.PI * 2);
    g.fill();
  }
  // crimped heat seal round the edge
  g.setLineDash([R * 0.02, R * 0.02]);
  g.strokeStyle = 'rgb(0 0 0 / .18)';
  g.lineWidth = R * 0.05;
  g.beginPath();
  g.arc(0, 0, R * 0.95, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([]);
  g.restore();
  const dx = o.dx ?? c.cx, dy = o.dy ?? c.top, dent = o.dent ?? 0;
  if (dent > 0) {
    // the film stretched into a cone toward the point
    const rr = rx * (0.35 + 0.35 * dent);
    g.save();
    g.translate(dx, dy);
    g.scale(1, c.e * 1.4);
    const dg = g.createRadialGradient(0, 0, 0, 0, 0, rr);
    dg.addColorStop(0, `rgb(30 10 40 / ${0.45 * dent})`);
    dg.addColorStop(0.5, `rgb(30 10 40 / ${0.16 * dent})`);
    dg.addColorStop(1, 'rgb(30 10 40 / 0)');
    g.fillStyle = dg;
    g.beginPath();
    g.arc(0, 0, rr, 0, Math.PI * 2);
    g.fill();
    // the stretched side facing the light
    g.strokeStyle = `rgb(255 255 255 / ${0.5 * dent})`;
    g.lineWidth = 3;
    g.beginPath();
    g.arc(0, 0, rr * 0.55, Math.PI * 0.95, Math.PI * 1.6);
    g.stroke();
    g.restore();
  }
  const tear = o.tear ?? 0;
  if (tear > 0) {
    const rnd = bbRng(o.seed ?? 17), n = 7, R0 = rx * 0.16 * tear;
    g.save();
    g.translate(dx, dy);
    g.scale(1, c.e * 1.5);
    // the hole, with the tea dark below
    g.fillStyle = o.tea ? bbCss(bbMix(o.tea, [0, 0, 0], 0.55)) : 'rgb(20 8 30)';
    g.beginPath();
    for (let i = 0; i <= n * 2; i++) {
      const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? R0 * (0.95 + rnd() * 0.25) : R0 * 0.55;
      i ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    g.closePath();
    g.fill();
    // flaps folded down into the hole, lit on their upper faces
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * Math.PI * 2, w = (Math.PI / n) * 0.8;
      g.fillStyle = Math.sin(a) < 0 ? 'rgb(255 255 255 / .55)' : 'rgb(200 192 210 / .5)';
      g.beginPath();
      g.moveTo(Math.cos(a - w) * R0 * 1.02, Math.sin(a - w) * R0 * 1.02);
      g.lineTo(Math.cos(a) * R0 * 0.42, Math.sin(a) * R0 * 0.42);
      g.lineTo(Math.cos(a + w) * R0 * 1.02, Math.sin(a + w) * R0 * 1.02);
      g.closePath();
      g.fill();
    }
    g.restore();
  }
  // sheen: the film is a little domed and catches the light along the back
  const sh = g.createLinearGradient(c.cx - rx, c.top - ry, c.cx + rx * 0.2, c.top + ry * 0.4);
  sh.addColorStop(0, `rgb(255 255 255 / ${0.0})`);
  sh.addColorStop(0.35, `rgb(255 255 255 / ${0.4 + (o.sheen ?? 0) * 0.5})`);
  sh.addColorStop(0.5, 'rgb(255 255 255 / 0)');
  g.fillStyle = sh;
  g.fill(film);
  g.restore();
  g.save();
  g.strokeStyle = light ? 'rgb(20 24 32 / .3)' : 'rgb(255 255 255 / .55)';
  g.lineWidth = 1.2;
  g.stroke(film);
  g.restore();
}
/** Accent and table, refreshed about once a second (theme and accent can change live). */
export function bbTheme(root: HTMLElement) {
  let at = -1e9, c: BbRgb = [144, 0, 255], light = false;
  return (now: number) => {
    if (now - at > 1000) {
      at = now;
      c = bbResolve(root, 'var(--boba-accent, #9000ff)');
      light = bbLum(bbResolve(root, 'var(--mmbb-table)')) > 0.3;
    }
    return { c, light };
  };
}
/** Damped spring step toward a target: returns [x, v]. Sub-stepped at 1/240 s so a stiff spring stays stable on a slow frame. */
export function bbSpring(x: number, v: number, to: number, dt: number, k = 220, d = 18): [number, number] {
  const n = Math.max(1, Math.ceil(dt * 240)), h = dt / n;
  for (let i = 0; i < n; i++) {
    v += ((to - x) * k - v * d) * h;
    x += v * h;
  }
  return Number.isFinite(x) && Number.isFinite(v) ? [x, v] : [to, 0];
}
/** Rounded rectangle path. */
export function bbRR(g: CanvasRenderingContext2D | Path2D, x: number, y: number, w: number, h: number, r: number) {
  r = Math.min(r, w / 2, h / 2);
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/** Whether the component sits on a light page. */
export function bbLight(root: HTMLElement) {
  return bbLum(bbResolve(root, 'var(--mmbb-table)')) > 0.3;
}
/**
 * Recolor: every Boba component reads --boba-accent / --boba-ink, so set them on the component or any parent
 * (even :root). accentStyle('#2450ff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--boba-accent': accent, '--boba-ink': bbInkFor(accent) };
}
export function bbInkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  return bbLum([(n >> 16) & 255, (n >> 8) & 255, n & 255]) > 0.3 ? '#111111' : '#ffffff';
}
// ---- end Boba kit ----
export function createShakerLoader(host: HTMLElement, opts: ShakerLoaderOptions = {}): ShakerLoader {
  bobaInjectCss();
  injectCss();
  const root = bbRoot('mmbbk', opts.dark);
  root.setAttribute('role', 'status');
  const box = bbEl('div', 'mmbbk-c');
  const cv = bbEl('canvas', '', { 'aria-hidden': 'true' });
  box.append(cv);
  const lab = bbEl('div', 'mmbbk-l', {}, opts.label ?? 'Shaking your order');
  root.append(box, lab);
  host.appendChild(root);
  const reduced = bbReduced();
  const theme = bbTheme(root);

  const W = 260, H = 360, CYC = Math.max(2, opts.cycle ?? 3.6), SHAKE = CYC * 0.48;
  // the shaker in its own frame; it turns about its middle
  const cup: BbCup = { cx: 130, top: 128, bot: 318, rt: 76, rb: 58, e: 0.13 };
  const PX = 130, PY = 230, L0 = cup.top + 50, floor = cup.bot - 3;
  const pearls = bbPile(cup, floor, 14, 10, 63);
  const rnd = bbRng(8);
  const bubbles: { x: number; y: number; r: number }[] = [];
  let ang = 0, ox = 0, oy = 0, pvx = 0, pvy = 0, pva = 0;
  let tilt = 0, tv = 0, froth = 0, foam = 1, t0 = performance.now(), last = 0;

  // the shaker's pose at time t (s) within the cycle
  const pose = (t: number) => {
    if (t > SHAKE) return [0, 0, 0] as const;
    const env = Math.min(1, t / 0.18) * Math.min(1, (SHAKE - t) / 0.22);
    const w = Math.PI * 2 * 4.6 * t;
    return [0.3 * env * Math.sin(w + 0.5), 7 * env * Math.sin(w), -30 * env * Math.abs(Math.sin(w / 2 + 0.3))] as const;
  };

  const drawCap = (g: CanvasRenderingContext2D, c: BbRgb, light: boolean) => {
    const cx = cup.cx, y0 = cup.top + 8, sk = cup.rt + 4;
    // the skirt: a clear plastic band over the rim, moulded with ribs
    const skirt = new Path2D();
    skirt.moveTo(cx - sk, y0);
    skirt.lineTo(cx - sk + 2, y0 - 26);
    skirt.ellipse(cx, y0 - 26, sk - 2, (sk - 2) * cup.e, 0, Math.PI, Math.PI * 2);
    skirt.lineTo(cx + sk, y0);
    skirt.ellipse(cx, y0, sk, sk * cup.e, 0, 0, Math.PI);
    skirt.closePath();
    const sg = g.createLinearGradient(cx - sk, 0, cx + sk, 0);
    sg.addColorStop(0, light ? 'rgb(150 156 170 / .4)' : 'rgb(255 255 255 / .1)');
    sg.addColorStop(0.24, light ? 'rgb(255 255 255 / .62)' : 'rgb(255 255 255 / .34)');
    sg.addColorStop(0.5, light ? 'rgb(225 228 236 / .32)' : 'rgb(255 255 255 / .12)');
    sg.addColorStop(0.82, light ? 'rgb(255 255 255 / .55)' : 'rgb(255 255 255 / .26)');
    sg.addColorStop(1, light ? 'rgb(140 146 160 / .45)' : 'rgb(255 255 255 / .08)');
    g.fillStyle = sg;
    g.fill(skirt);
    g.strokeStyle = light ? 'rgb(20 24 32 / .14)' : 'rgb(255 255 255 / .12)';
    g.lineWidth = 1;
    for (let i = -8; i <= 8; i++) {
      const u = i / 9, x = cx + u * sk;
      g.beginPath();
      g.moveTo(x, y0 + Math.sqrt(1 - u * u) * sk * cup.e - 2);
      g.lineTo(x, y0 - 24 + Math.sqrt(1 - u * u) * sk * cup.e);
      g.stroke();
    }
    g.strokeStyle = light ? 'rgb(20 24 32 / .3)' : 'rgb(255 255 255 / .4)';
    g.stroke(skirt);
    // the dome up to the spout
    const ny = y0 - 72, nw = 20;
    const dome = new Path2D();
    dome.moveTo(cx - sk + 2, y0 - 26);
    dome.bezierCurveTo(cx - sk + 6, y0 - 60, cx - nw - 10, ny + 8, cx - nw, ny);
    dome.lineTo(cx + nw, ny);
    dome.bezierCurveTo(cx + nw + 10, ny + 8, cx + sk - 6, y0 - 60, cx + sk - 2, y0 - 26);
    dome.closePath();
    const dg = g.createLinearGradient(cx - sk, 0, cx + sk, 0);
    dg.addColorStop(0, light ? 'rgb(160 166 180 / .32)' : 'rgb(255 255 255 / .035)');
    dg.addColorStop(0.3, light ? 'rgb(255 255 255 / .6)' : 'rgb(255 255 255 / .26)');
    dg.addColorStop(0.55, light ? 'rgb(230 232 240 / .25)' : 'rgb(255 255 255 / .03)');
    dg.addColorStop(1, light ? 'rgb(150 156 170 / .38)' : 'rgb(255 255 255 / .07)');
    g.fillStyle = dg;
    g.fill(dome);
    g.strokeStyle = light ? 'rgb(20 24 32 / .28)' : 'rgb(255 255 255 / .34)';
    g.stroke(dome);
    // the cap on the spout, in the accent: glossy moulded plastic
    const cw = 24, ch = 26, cy = ny - ch + 2;
    const cap = new Path2D();
    bbRR(cap, cx - cw, cy, cw * 2, ch, 7);
    const cg = g.createLinearGradient(cx - cw, 0, cx + cw, 0);
    cg.addColorStop(0, bbCss(bbMix(c, [0, 0, 0], 0.45)));
    cg.addColorStop(0.28, bbCss(bbMix(c, [255, 255, 255], 0.28)));
    cg.addColorStop(0.45, bbCss(c));
    cg.addColorStop(1, bbCss(bbMix(c, [0, 0, 0], 0.5)));
    g.fillStyle = cg;
    g.fill(cap);
    g.fillStyle = 'rgb(255 255 255 / .5)';
    g.fillRect(cx - cw * 0.55, cy + 4, 3, ch - 9);
    g.strokeStyle = bbCss(bbMix(c, [0, 0, 0], 0.55));
    g.lineWidth = 1;
    g.stroke(cap);
    g.fillStyle = 'rgb(0 0 0 / .25)';
    for (let i = 0; i < 6; i++) g.fillRect(cx - cw + 6 + i * 7.6, cy + ch - 5, 1.4, 4);
  };

  const draw = (now: number) => {
    const { c, light } = theme(now);
    const tea = bbTea(c, 0.34);
    const g = bbCanvas(cv, W, H);
    g.clearRect(0, 0, W, H);
    // the shadow stays on the table, smaller and fainter when the shaker is in the air
    const lift = bbClamp(-oy / 30, 0, 1);
    g.save();
    g.translate(ox * 0.5, 0);
    bbShadow(g, cup, light, tea.body, 1 - lift * 0.6);
    g.restore();
    g.save();
    g.translate(PX + ox, PY + oy);
    g.rotate(ang);
    g.translate(-PX, -PY);
    bbCupBack(g, cup, light);
    // froth whipped through the tea while it shakes; foam rising to the top as it settles
    const fH = 38 * foam * (1 - froth);
    const level = L0 - fH * 0.35;
    const foamCol = bbMix(tea.body, [255, 255, 255], 0.84);
    const mixed = bbMix(tea.body, [255, 255, 255], 0.3 * froth);
    bbLiquid(g, cup, { level, tilt, wave: froth * 3, t: now / 1000 }, { body: mixed, deep: bbMix(tea.deep, mixed, froth * 0.6), top: bbMix(foamCol, mixed, froth * 0.3) }, light, {
      foam: 1,
      layers: fH > 1 ? [{ y: level + fH, col: tea.body }, { y: cup.bot - 64, col: bbMix(tea.body, tea.deep, 0.8) }] : [],
    });
    if (fH > 1) {
      // the foam layer, drawn over the top band: milk froth with bubbles
      g.save();
      g.clip(bbCupPath(cup, 2.2));
      const fg = g.createLinearGradient(0, level, 0, level + fH + 6);
      fg.addColorStop(0, bbCss(foamCol, 0.98));
      fg.addColorStop(0.75, bbCss(bbMix(foamCol, tea.body, 0.3), 0.96));
      fg.addColorStop(1, bbCss(tea.body, 0));
      g.fillStyle = fg;
      g.beginPath();
      g.moveTo(0, level + tilt * (0 - cup.cx));
      g.lineTo(W, level + tilt * (W - cup.cx));
      g.lineTo(W, level + fH + 6 + tilt * (W - cup.cx));
      g.lineTo(0, level + fH + 6 + tilt * (0 - cup.cx));
      g.closePath();
      g.fill();
      const fr = bbRng(14);
      for (let i = 0; i < 46; i++) {
        const x = cup.cx + (fr() * 2 - 1) * (bbHw(cup, level) - 3), y = level + fr() * fH + tilt * (x - cup.cx), r = 0.8 + fr() * 2.6;
        g.strokeStyle = 'rgb(255 255 255 / .55)';
        g.lineWidth = 0.7;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.stroke();
      }
      g.restore();
    }
    // air beaten into the tea, rising
    g.save();
    g.clip(bbCupPath(cup, 2.2));
    for (const b of bubbles) {
      g.fillStyle = 'rgb(255 255 255 / .18)';
      g.strokeStyle = 'rgb(255 255 255 / .6)';
      g.lineWidth = 0.8;
      g.beginPath();
      g.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
    g.restore();
    for (const p of pearls) bbPearl(g, p.x, p.y, p.r, p.y > level ? tea.body : undefined);
    bbCupFront(g, cup, light, { seed: 30, cold: level + 8, rim: false });
    drawCap(g, c, light);
    g.restore();
  };

  const frame = (dt: number, now: number) => {
    const t = ((now - t0) / 1000) % CYC;
    const [a, x, y] = reduced ? [0, 0, 0] : pose(t);
    // the shaker's acceleration, felt in its own frame
    const vx = (x - ox) / Math.max(dt, 1e-3), vy = (y - oy) / Math.max(dt, 1e-3), va = (a - ang) / Math.max(dt, 1e-3);
    const axw = bbClamp((vx - pvx) / Math.max(dt, 1e-3), -9000, 9000), ayw = bbClamp((vy - pvy) / Math.max(dt, 1e-3), -9000, 9000);
    pvx = vx;
    pvy = vy;
    pva = va;
    ang = a;
    ox = x;
    oy = y;
    const G = 1500, gwx = -axw / G, gwy = 1 - ayw / G;
    const co = Math.cos(-ang), si = Math.sin(-ang);
    const gx = gwx * co - gwy * si, gy = gwx * si + gwy * co;
    const shaking = t < SHAKE && !reduced;
    // the surface leans against the felt gravity and sloshes back
    const tt = bbClamp(gy > 0.25 ? -gx / gy : -gx * 2, -0.6, 0.6) * 0.7;
    [tilt, tv] = bbSpring(tilt, tv, reduced ? 0 : tt, dt, 160, 7);
    froth += ((shaking ? 1 : 0) - froth) * Math.min(1, dt * (shaking ? 3 : 1.1));
    foam += ((shaking ? 0 : 1) - foam) * Math.min(1, dt * (shaking ? 2.5 : 0.9));
    if (!reduced) {
      bbPStep(pearls, dt, { c: cup, floor, level: L0, gx: bbClamp(gx, -3, 3), gy: bbClamp(gy, -3, 3), ceil: cup.top + 4 });
      if (shaking && now - last > 30) {
        last = now;
        for (let i = 0; i < 3; i++) bubbles.push({ x: cup.cx + (rnd() * 2 - 1) * 60, y: L0 + 10 + rnd() * (floor - L0 - 30), r: 1 + rnd() * 3.4 });
      }
      for (const b of bubbles) b.y -= (shaking ? 40 : 30 + b.r * 22) * dt;
      for (let i = bubbles.length - 1; i >= 0; i--) if (bubbles[i]!.y < L0 + 4 || bubbles.length > 140) bubbles.splice(i, 1);
    }
    draw(now);
    return !reduced;
  };
  const loop = bbLoop(cv, frame);
  void pva;

  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => draw(performance.now())) : null;
  ro?.observe(root);
  if (reduced) (froth = 0), (foam = 1);
  draw(performance.now());
  loop.kick();

  return {
    setLabel: (s) => void (lab.textContent = s),
    destroy() {
      loop.stop();
      ro?.disconnect();
      root.remove();
    },
  };
}
