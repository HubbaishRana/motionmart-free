/*!
 * Cookie Consent · Motionmart · Crumb pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A cookie consent banner with a real iced cookie on it. Accept and the cookie is eaten in three bites, each one
 * throwing crumbs that fall, bounce and settle; reject and it is put away. The banner then confirms the choice in
 * words and can be reopened. The cookie is drawn on canvas; the banner is a labelled region with real buttons.
 * Reduced motion: the cookie changes without bites in the air or falling crumbs.
 * Framework-free: the React, Vue and HTML exports all wrap this file.
 */
export type CookieChoice = 'all' | 'necessary';
export interface CookieConsentOptions {
  /** Heading. Default "We use cookies". */
  title?: string;
  /** Body text. */
  text?: string;
  /** Link for the policy, shown after the body. */
  policyHref?: string;
  dark?: boolean;
  /** Showcase: accepts and rejects on its own every `autoplay` ms until someone touches it. */
  autoplay?: number | false;
  onChoice?: (choice: CookieChoice) => void;
  /** Called by the "Preferences" button (open your own settings, or the Cookie Jar). */
  onPreferences?: () => void;
}
export interface CookieConsent {
  readonly choice: CookieChoice | null;
  accept(): void;
  reject(): void;
  /** Shows the question again with a whole cookie. */
  reset(): void;
  destroy(): void;
}

const CSS = `
.mmcxc{display:block;width:100%;max-width:620px;margin:0 auto}
.mmcxc .mmcxc-card{display:grid;grid-template-columns:auto 1fr;gap:6px 22px;align-items:center;padding:18px 24px 18px 14px;border-radius:26px;background:var(--mmcxc-bg);box-shadow:inset 0 1px 0 rgb(255 255 255/.07),var(--mmcx-lift)}
:where([data-theme=light]) .mmcx:not(.mmcx--dark):not(:where([data-theme=dark]) .mmcx) .mmcxc-card,.mmcx--light .mmcxc-card{--mmcxc-bg:#ffffff}
.mmcxc .mmcxc-card{--mmcxc-bg:#17181c}
.mmcxc canvas{display:block;width:170px;height:170px}
.mmcxc h3{margin:0 0 6px;font-size:23px;font-weight:500;letter-spacing:-.015em;line-height:1.2}
.mmcxc p{margin:0;font-size:15.5px;line-height:1.5;color:var(--mmcx-soft)}
.mmcxc p a{color:var(--mmcx-tx);text-underline-offset:3px}
.mmcxc .mmcxc-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.mmcxc .mmcxc-link{height:46px;padding:0 6px;font-size:15px;color:var(--mmcx-soft);text-decoration:underline;text-underline-offset:3px}
.mmcxc .mmcxc-link:hover{color:var(--mmcx-tx)}
@container (max-width:480px){.mmcxc .mmcxc-card{grid-template-columns:1fr;justify-items:center;text-align:center;padding:16px 18px 20px}.mmcxc .mmcxc-row{justify-content:center}}
.mmcxc{container-type:inline-size}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmcxc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmcxc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

// ---- Crumb kit (bakery: baked cookies with icing and scalloped bites, crumbs under gravity, ruby chocolate squares) ----
const CRUMB_CSS = `
.mmcx,.mmcx *,.mmcx *::before,.mmcx *::after{box-sizing:border-box}
.mmcx{--mmcx-a:var(--crumb-accent,#ff00bf);--mmcx-ink:var(--crumb-ink,#ffffff);
--mmcx-tx:#eef0f4;--mmcx-soft:rgb(238 240 244/.62);--mmcx-line:rgb(255 255 255/.14);--mmcx-table:#101114;
--mmcx-at:color-mix(in srgb,var(--mmcx-a) 55%,#fff);--mmcx-lift:0 1px 2px rgb(0 0 0/.45),0 16px 26px -12px rgb(0 0 0/.75);
--mmcx-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 15px/1.4 var(--mm-font-body,system-ui,sans-serif);color:var(--mmcx-tx);text-wrap:pretty}
:where([data-theme=light]) .mmcx:not(.mmcx--dark):not(:where([data-theme=dark]) .mmcx),.mmcx.mmcx--light{
--mmcx-tx:#15171c;--mmcx-soft:rgb(21 23 28/.6);--mmcx-line:rgb(10 20 30/.14);--mmcx-table:#e4e6ea;
--mmcx-at:color-mix(in srgb,var(--mmcx-a) 80%,#000);--mmcx-lift:0 1px 2px rgb(10 20 30/.14),0 16px 26px -12px rgb(10 20 30/.35)}
:where(.mmcx) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmcx [hidden]{display:none!important}
.mmcx :focus-visible{outline:2px solid var(--mmcx-at);outline-offset:3px}
.mmcx canvas{display:block}
.mmcx-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmcx .mmcx-num{font-family:var(--mmcx-num);font-weight:300;font-variant-numeric:tabular-nums;letter-spacing:-.02em;line-height:1}
.mmcx .mmcx-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 22px;border-radius:999px;font-size:15.5px;font-weight:500;color:var(--mmcx-ink);
background:linear-gradient(180deg,color-mix(in srgb,var(--mmcx-a) 70%,#fff),var(--mmcx-a) 50%,color-mix(in srgb,var(--mmcx-a) 82%,#000));
box-shadow:inset 0 1px 0 rgb(255 255 255/.42),inset 0 -2px 0 rgb(0 0 0/.2),var(--mmcx-lift);transition:transform .15s,filter .2s}
.mmcx .mmcx-btn:hover{filter:brightness(1.07)}
.mmcx .mmcx-btn:active{transform:scale(.97)}
.mmcx .mmcx-btn--q{color:var(--mmcx-tx);background:linear-gradient(180deg,color-mix(in srgb,var(--mmcx-tx) 15%,transparent),color-mix(in srgb,var(--mmcx-tx) 6%,transparent));box-shadow:inset 0 1px 0 rgb(255 255 255/.14),var(--mmcx-lift)}
@media (prefers-reduced-motion:reduce){.mmcx .mmcx-btn{transition:none}}
`;
export function crumbInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmcx-css')) return;
  const s = document.createElement('style');
  s.id = 'mmcx-css';
  s.textContent = CRUMB_CSS;
  document.head.appendChild(s);
}
export const cxReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const cxClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const cxLerp = (a: number, b: number, t: number) => a + (b - a) * t;
let cxN = 0;
/** A page-unique id for ARIA wiring. */
export const cxId = (p: string) => `${p}-${(++cxN).toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export function cxRoot(cls: string, dark?: boolean) {
  const r = document.createElement('div');
  r.className = `mmcx ${cls}${dark === true ? ' mmcx--dark' : dark === false ? ' mmcx--light' : ''}`;
  return r;
}
/** Builds an element: cxEl('button', 'cls', { type: 'button' }, 'text'). */
export function cxEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', attrs: Record<string, string> = {}, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text !== undefined) e.textContent = text;
  return e;
}
/** A polite live region: say() announces a sentence to screen readers. */
export function cxAnnouncer(root: HTMLElement) {
  const r = cxEl('div', 'mmcx-sr', { 'aria-live': 'polite', 'aria-atomic': 'true' });
  root.appendChild(r);
  let t = 0;
  return (msg: string) => {
    r.textContent = '';
    clearTimeout(t);
    t = window.setTimeout(() => (r.textContent = msg), 40);
  };
}
/** rAF loop that sleeps off screen; frame(dt, now) returns false to stop until kick(). */
export function cxLoop(el: Element, frame: (dt: number, now: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick() {
    const now = performance.now();
    const dt = cxClamp((now - last) / 1000, 0, 1 / 24);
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
export function cxAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void, onStop?: () => void) {
  if (!ms || cxReduced()) return () => {};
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
export function cxRng(seed: number) {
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
export function cxHash(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return h >>> 0;
}
const cxDpr = () => Math.min(2, (typeof devicePixelRatio === 'number' ? devicePixelRatio : 1) || 1);
/** Canvas sized to its laid-out box at device pixel ratio; returns the 2D context already scaled. */
export function cxCanvas(cv: HTMLCanvasElement, w: number, h: number) {
  const dpr = cxDpr();
  const pw = Math.max(1, Math.round(w * dpr)), ph = Math.max(1, Math.round(h * dpr));
  if (cv.width !== pw || cv.height !== ph) (cv.width = pw), (cv.height = ph);
  cv.style.width = `${w}px`;
  cv.style.height = `${h}px`;
  const g = cv.getContext('2d')!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return g;
}
export type CxRgb = [number, number, number];
/** Resolves any CSS colour (var(), color-mix()) inside `root` to rgb 0-255. */
export function cxResolve(root: HTMLElement, css: string): CxRgb {
  const p = cxEl('i', '', { 'aria-hidden': 'true' });
  p.style.cssText = `position:absolute;width:0;height:0;visibility:hidden;color:${css}`;
  root.appendChild(p);
  const c = getComputedStyle(p).color;
  p.remove();
  const n = (c.match(/[\d.]+/g) ?? []).map(Number);
  if (c.startsWith('color(')) return [Math.round(n[0]! * 255), Math.round(n[1]! * 255), Math.round(n[2]! * 255)];
  return [n[0] ?? 0, n[1] ?? 0, n[2] ?? 0];
}
export const cxCss = (c: CxRgb, al = 1) => `rgb(${c[0] | 0} ${c[1] | 0} ${c[2] | 0}${al < 1 ? ` / ${al.toFixed(3)}` : ''})`;
const cxLum = (c: CxRgb) => {
  const l = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * l(c[0]) + 0.7152 * l(c[1]) + 0.0722 * l(c[2]);
};

// ---- bakery ----
// Everything is drawn on canvas under one light from the top left. A cookie is a baked disc with a lumpy, seeded
// edge, a darker baked rim, cracks and chocolate chips, under a glossy icing in the accent. Bites are scalloped
// (teeth marks) and cut through every layer. Crumbs are small irregular chunks under gravity that bounce once, slide
// and settle. Ruby chocolate (the accent, deepened) is moulded in scored squares with bevelled edges.
export const cxMix = (a: CxRgb, b: CxRgb, t: number): CxRgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const CX_W: CxRgb = [255, 255, 255], CX_K: CxRgb = [0, 0, 0];
export const CX_DOUGH: CxRgb = [214, 160, 96];
export const CX_BAKED: CxRgb = [150, 92, 44];
export const CX_CHIP: CxRgb = [62, 34, 22];
/** Accent and table colour, refreshed about once a second (theme and accent can change live). */
export function cxTheme(root: HTMLElement) {
  let at = -1e9, c: CxRgb = [255, 0, 191], light = false;
  return (now: number) => {
    if (now - at > 1000) {
      at = now;
      c = cxResolve(root, 'var(--crumb-accent, #ff00bf)');
      light = cxLum(cxResolve(root, 'var(--mmcx-table)')) > 0.3;
    }
    return { c, light };
  };
}
export type CxBite = { a: number; d: number; r: number };
/** The lumpy outline of a cookie of radius r (seeded), as radius multipliers at n angles. */
export function cxEdge(seed: number, n = 48) {
  const rnd = cxRng(seed), out: number[] = [];
  const ph = [rnd() * 6.3, rnd() * 6.3, rnd() * 6.3];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    out.push(1 + 0.025 * Math.sin(a * 3 + ph[0]!) + 0.018 * Math.sin(a * 7 + ph[1]!) + 0.012 * Math.sin(a * 13 + ph[2]!) + (rnd() - 0.5) * 0.018);
  }
  return out;
}
function cxBlob(g: CanvasRenderingContext2D | Path2D, x: number, y: number, r: number, edge: number[], rot = 0) {
  const n = edge.length;
  const pt = (i: number) => {
    const a = (i / n) * Math.PI * 2 + rot, k = edge[((i % n) + n) % n]!;
    return [x + Math.cos(a) * r * k, y + Math.sin(a) * r * k] as const;
  };
  const m = (i: number) => {
    const p = pt(i), q = pt(i + 1);
    return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] as const;
  };
  const s = m(-1);
  g.moveTo(s[0], s[1]);
  for (let i = 0; i < n; i++) {
    const p = pt(i), q = m(i);
    g.quadraticCurveTo(p[0], p[1], q[0], q[1]);
  }
  g.closePath();
}
/** Cuts a scalloped bite (teeth marks round its edge) out of whatever is drawn. */
function cxBitePath(g: CanvasRenderingContext2D, bx: number, by: number, br: number) {
  g.beginPath();
  g.arc(bx, by, br, 0, Math.PI * 2);
  g.fill();
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    g.beginPath();
    g.arc(bx + Math.cos(a) * br, by + Math.sin(a) * br, br * 0.2, 0, Math.PI * 2);
    g.fill();
  }
}
let cxLayer: HTMLCanvasElement | null = null;
/**
 * A cookie of radius r centred at (x, y): baked disc, rim, cracks and chips, icing in `icing` (null for plain), and
 * bites. `shadowY` draws a contact shadow on the table at that height (omit when the cookie is in the air).
 */
export function cxCookie(g: CanvasRenderingContext2D, x: number, y: number, r: number, o: { seed: number; icing?: CxRgb | null; bites?: CxBite[]; light: boolean; rot?: number; shadowY?: number; sprinkles?: boolean }) {
  const pad = 8, S = Math.ceil(r * 2 + pad * 2);
  const dpr = Math.min(2, (typeof devicePixelRatio === 'number' ? devicePixelRatio : 1) || 1);
  cxLayer = cxLayer || document.createElement('canvas');
  const L = cxLayer;
  if (L.width < S * dpr || L.height < S * dpr) (L.width = Math.ceil(S * dpr)), (L.height = Math.ceil(S * dpr));
  const c = L.getContext('2d')!;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, S, S);
  const cx = S / 2, cy = S / 2, rot = o.rot ?? 0, rnd = cxRng(o.seed);
  const edge = cxEdge(o.seed);
  // baked disc: pale in the middle, darker and redder toward the rim
  const p = new Path2D();
  cxBlob(p, cx, cy, r, edge, rot);
  const bg = c.createRadialGradient(cx - r * 0.25, cy - r * 0.3, r * 0.1, cx, cy, r * 1.02);
  bg.addColorStop(0, cxCss(cxMix(CX_DOUGH, CX_W, 0.12)));
  bg.addColorStop(0.62, cxCss(CX_DOUGH));
  bg.addColorStop(1, cxCss(CX_BAKED));
  c.fillStyle = bg;
  c.fill(p);
  c.save();
  c.clip(p);
  // baked speckle and surface cracks
  for (let i = 0; i < 70; i++) {
    const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * 0.95;
    c.fillStyle = `rgb(110 64 30 / ${0.12 + rnd() * 0.18})`;
    c.beginPath();
    c.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 0.6 + rnd() * 1.4, 0, 6.283);
    c.fill();
  }
  c.strokeStyle = 'rgb(120 70 32 / .45)';
  c.lineWidth = 1.1;
  c.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    let a = rnd() * 6.283, d = r * (0.3 + rnd() * 0.5), px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d;
    c.beginPath();
    c.moveTo(px, py);
    for (let k = 0; k < 4; k++) {
      a += (rnd() - 0.5) * 1.2;
      px += Math.cos(a) * r * 0.08;
      py += Math.sin(a) * r * 0.08;
      c.lineTo(px, py);
    }
    c.stroke();
  }
  // chocolate chips, lit from the top left
  for (let i = 0; i < 7; i++) {
    const a = rnd() * 6.283, d = r * (0.2 + rnd() * 0.68), hx = cx + Math.cos(a + rot) * d, hy = cy + Math.sin(a + rot) * d, s = r * (0.07 + rnd() * 0.05);
    c.fillStyle = cxCss(CX_CHIP);
    c.beginPath();
    c.ellipse(hx, hy, s, s * 0.8, rnd() * 3, 0, 6.283);
    c.fill();
    c.fillStyle = 'rgb(255 230 210 / .35)';
    c.beginPath();
    c.ellipse(hx - s * 0.3, hy - s * 0.35, s * 0.35, s * 0.2, -0.6, 0, 6.283);
    c.fill();
  }
  // baked rim shading
  c.strokeStyle = cxCss(cxMix(CX_BAKED, CX_K, 0.25), 0.5);
  c.lineWidth = r * 0.12;
  c.stroke(p);
  c.restore();
  // icing: a glossy pour that stops short of the rim
  if (o.icing) {
    const ie = cxEdge(o.seed * 7 + 3, 40).map((k) => k * (0.96 + 0.06 * Math.sin(k * 40)));
    const ip = new Path2D();
    cxBlob(ip, cx - r * 0.02, cy - r * 0.03, r * 0.8, ie, rot + 0.4);
    c.save();
    c.shadowColor = 'rgb(60 20 10 / .35)';
    c.shadowBlur = 3;
    c.shadowOffsetY = 1.5;
    const ig = c.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    ig.addColorStop(0, cxCss(cxMix(o.icing, CX_W, 0.22)));
    ig.addColorStop(0.55, cxCss(o.icing));
    ig.addColorStop(1, cxCss(cxMix(o.icing, CX_K, 0.22)));
    c.fillStyle = ig;
    c.fill(ip);
    c.restore();
    c.save();
    c.clip(ip);
    // the window highlight on wet icing
    c.fillStyle = 'rgb(255 255 255 / .5)';
    c.beginPath();
    c.ellipse(cx - r * 0.32, cy - r * 0.38, r * 0.3, r * 0.1, -0.7, 0, 6.283);
    c.fill();
    c.fillStyle = 'rgb(255 255 255 / .85)';
    c.beginPath();
    c.ellipse(cx - r * 0.5, cy - r * 0.2, r * 0.05, r * 0.03, -0.7, 0, 6.283);
    c.fill();
    if (o.sprinkles !== false) {
      const sc: CxRgb[] = [[255, 255, 255], cxMix(o.icing, CX_K, 0.45), [255, 214, 90]];
      for (let i = 0; i < 26; i++) {
        const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r * 0.7, hx = cx + Math.cos(a) * d, hy = cy + Math.sin(a) * d, ang = rnd() * 3.14;
        c.strokeStyle = cxCss(sc[i % 3]!);
        c.lineWidth = Math.max(1.6, r * 0.035);
        c.lineCap = 'round';
        c.beginPath();
        c.moveTo(hx - Math.cos(ang) * r * 0.04, hy - Math.sin(ang) * r * 0.04);
        c.lineTo(hx + Math.cos(ang) * r * 0.04, hy + Math.sin(ang) * r * 0.04);
        c.stroke();
      }
    }
    c.restore();
  }
  // bites cut through every layer
  if (o.bites?.length) {
    c.save();
    c.globalCompositeOperation = 'destination-out';
    c.fillStyle = '#000';
    for (const b of o.bites) cxBitePath(c, cx + Math.cos(b.a) * b.d * r, cy + Math.sin(b.a) * b.d * r, b.r * r);
    c.restore();
  }
  // contact shadow, then the cookie
  if (o.shadowY !== undefined) {
    g.save();
    g.translate(x + r * 0.06, o.shadowY);
    g.scale(1, 0.22);
    const sg = g.createRadialGradient(0, 0, 0, 0, 0, r * 1.05);
    sg.addColorStop(0, `rgb(0 0 0 / ${o.light ? 0.28 : 0.6})`);
    sg.addColorStop(1, 'rgb(0 0 0 / 0)');
    g.fillStyle = sg;
    g.beginPath();
    g.arc(0, 0, r * 1.05, 0, 6.283);
    g.fill();
    g.restore();
  }
  g.drawImage(L, 0, 0, S * dpr, S * dpr, x - S / 2, y - S / 2, S, S);
}
export type CxCrumb = { x: number; y: number; vx: number; vy: number; r: number; rot: number; vr: number; c: CxRgb; k: number; rest: number };
/** A pile of crumbs under gravity: they bounce once, slide and settle on `floor` (a number or a function of x). */
export function cxCrumbs() {
  const list: CxCrumb[] = [];
  return {
    list,
    /** Throws n crumbs from (x, y), spreading by `spread` px/s, upward bias `up`. */
    burst(x: number, y: number, n: number, spread: number, up: number, colors: CxRgb[], rnd: () => number, size = 1) {
      for (let i = 0; i < n; i++) {
        const a = rnd() * 6.283;
        list.push({ x: x + (rnd() - 0.5) * 6, y: y + (rnd() - 0.5) * 6, vx: Math.cos(a) * spread * rnd(), vy: Math.sin(a) * spread * rnd() - up, r: (1.2 + rnd() * 3.2) * size, rot: rnd() * 6.3, vr: (rnd() - 0.5) * 14, c: colors[Math.floor(rnd() * colors.length)]!, k: Math.floor(rnd() * 1e6), rest: 0 });
      }
    },
    /** Steps the crumbs; returns true while any is moving. */
    step(dt: number, floor: number | ((x: number) => number), left = -1e9, right = 1e9) {
      let moving = false;
      for (const q of list) {
        if (q.rest > 0.6) continue;
        q.vy += 1900 * dt;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
        q.rot += q.vr * dt;
        const f = (typeof floor === 'number' ? floor : floor(q.x)) - q.r * 0.6;
        if (q.y > f) {
          q.y = f;
          q.vy = Math.abs(q.vy) > 120 ? -q.vy * 0.28 : 0;
          q.vx *= 0.6;
          q.vr *= 0.5;
        }
        if (q.x < left) (q.x = left), (q.vx = -q.vx * 0.4);
        if (q.x > right) (q.x = right), (q.vx = -q.vx * 0.4);
        if (Math.abs(q.vx) + Math.abs(q.vy) < 8 && q.y >= f - 0.5) q.rest += dt;
        else (q.rest = 0), (moving = true);
      }
      return moving;
    },
    draw(g: CanvasRenderingContext2D, light: boolean, alpha = 1) {
      for (const q of list) {
        const rnd = cxRng(q.k);
        g.save();
        g.translate(q.x, q.y);
        g.rotate(q.rot);
        g.globalAlpha = alpha;
        g.fillStyle = `rgb(0 0 0 / ${light ? 0.14 : 0.3})`;
        g.beginPath();
        g.ellipse(0.6, q.r * 0.55, q.r * 0.9, q.r * 0.3, 0, 0, 6.283);
        g.fill();
        g.beginPath();
        const n = 5 + (q.k % 3);
        for (let i = 0; i < n; i++) {
          const a = (i / n) * 6.283, d = q.r * (0.65 + rnd() * 0.45);
          i ? g.lineTo(Math.cos(a) * d, Math.sin(a) * d) : g.moveTo(Math.cos(a) * d, Math.sin(a) * d);
        }
        g.closePath();
        const cg = g.createLinearGradient(-q.r, -q.r, q.r, q.r);
        cg.addColorStop(0, cxCss(cxMix(q.c, CX_W, 0.18)));
        cg.addColorStop(1, cxCss(cxMix(q.c, CX_K, 0.25)));
        g.fillStyle = cg;
        g.fill();
        g.restore();
      }
    },
    clear() {
      list.length = 0;
    },
  };
}
/** Ruby chocolate: the accent deepened toward a cocoa red, so any accent reads as a chocolate. */
export const cxRuby = (c: CxRgb): CxRgb => cxMix(c, [92, 26, 40], 0.42);
/**
 * One moulded square of chocolate at (x, y), w × h: a bevelled block lit from the top left, its face slightly domed.
 * `lift` raises it off the bar (0-1): a bigger, softer shadow.
 */
export function cxSquare(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, c: CxRgb, lift = 0, light = false) {
  const b = Math.min(w, h) * 0.16, r = Math.min(w, h) * 0.12;
  if (lift > 0) {
    g.save();
    g.shadowColor = `rgb(0 0 0 / ${(light ? 0.25 : 0.55) * lift})`;
    g.shadowBlur = 6 + lift * 14;
    g.shadowOffsetY = 3 + lift * 10;
    g.fillStyle = cxCss(c);
    g.beginPath();
    cxRR(g, x, y, w, h, r);
    g.fill();
    g.restore();
  }
  const base = new Path2D();
  cxRR(base, x, y, w, h, r);
  g.fillStyle = cxCss(cxMix(c, CX_K, 0.3));
  g.fill(base);
  // bevels: lit top and left, shaded bottom and right
  g.save();
  g.clip(base);
  const tg = g.createLinearGradient(x, y, x + w, y + h);
  tg.addColorStop(0, cxCss(cxMix(c, CX_W, 0.3)));
  tg.addColorStop(0.5, cxCss(c));
  tg.addColorStop(1, cxCss(cxMix(c, CX_K, 0.45)));
  g.fillStyle = tg;
  g.fillRect(x, y, w, h);
  g.restore();
  const face = new Path2D();
  cxRR(face, x + b, y + b, w - b * 2, h - b * 2, r * 0.6);
  const fg = g.createRadialGradient(x + w * 0.35, y + h * 0.3, 0, x + w * 0.5, y + h * 0.5, Math.max(w, h) * 0.75);
  fg.addColorStop(0, cxCss(cxMix(c, CX_W, 0.16)));
  fg.addColorStop(1, cxCss(cxMix(c, CX_K, 0.08)));
  g.fillStyle = fg;
  g.fill(face);
  g.fillStyle = 'rgb(255 255 255 / .22)';
  g.fillRect(x + b + 2, y + b + 1.5, (w - b * 2) * 0.55, 1.4);
}
/** Rounded rectangle path. */
export function cxRR(g: CanvasRenderingContext2D | Path2D, x: number, y: number, w: number, h: number, r: number) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
/** A spring toward a target (critically damped by default). */
export function cxSpring(k = 260, d = 2 * Math.sqrt(260)) {
  const s = { x: 0, v: 0, to: 0, step(dt: number) {
    const a = (s.to - s.x) * k - s.v * d;
    s.v += a * dt;
    s.x += s.v * dt;
    return Math.abs(s.to - s.x) > 0.002 || Math.abs(s.v) > 0.002;
  }, set(v: number) {
    s.x = s.to = v;
    s.v = 0;
  } };
  return s;
}
export const cxCrumbColors = (icing: CxRgb): CxRgb[] => [CX_DOUGH, CX_BAKED, cxMix(CX_DOUGH, CX_BAKED, 0.5), CX_CHIP, icing];

/** Whether the component sits on a light page. */
export function cxLight(root: HTMLElement) {
  return cxLum(cxResolve(root, 'var(--mmcx-table)')) > 0.3;
}
/**
 * Recolor: every Crumb component reads --crumb-accent / --crumb-ink, so set them on the component or any parent
 * (even :root). accentStyle('#2450ff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--crumb-accent': accent, '--crumb-ink': cxInkFor(accent) };
}
export function cxInkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  return cxLum([(n >> 16) & 255, (n >> 8) & 255, n & 255]) > 0.3 ? '#2a0a1c' : '#ffffff';
}
// ---- end Crumb kit ----
export function createCookieConsent(host: HTMLElement, opts: CookieConsentOptions = {}): CookieConsent {
  crumbInjectCss();
  injectCss();
  const root = cxRoot('mmcxc', opts.dark);
  const card = cxEl('section', 'mmcxc-card', { 'aria-label': 'Cookie consent' });
  const cv = cxEl('canvas', '', { 'aria-hidden': 'true' });
  const body = cxEl('div');
  const h = cxEl('h3', '', {}, opts.title ?? 'We use cookies');
  const p = cxEl('p');
  const text = opts.text ?? 'Some keep the site working. Others help us see which pages are useful, so we can make them better.';
  const row = cxEl('div', 'mmcxc-row');
  const yes = cxEl('button', 'mmcx-btn', { type: 'button' }, 'Accept all');
  const no = cxEl('button', 'mmcx-btn mmcx-btn--q', { type: 'button' }, 'Necessary only');
  const pref = cxEl('button', 'mmcxc-link', { type: 'button' }, 'Preferences');
  body.append(h, p, row);
  card.append(cv, body);
  root.append(card);
  host.appendChild(root);
  const say = cxAnnouncer(root);
  const reduced = cxReduced();
  const theme = cxTheme(root);

  const S = 170, R = 62, CY = 78, FLOOR = 150;
  let choice: CookieChoice | null = null;
  let bites: CxBite[] = [], away = 0, awayV = 0, drop = 0, t = 0;
  const crumbs = cxCrumbs();
  const timers: number[] = [];
  let seed = 4;

  const fill = () => {
    // the answer keeps the question's height, so the banner never jumps under the page
    body.style.minHeight = choice === null ? '' : body.style.minHeight || `${body.offsetHeight}px`;
    row.textContent = '';
    if (choice === null) {
      h.textContent = opts.title ?? 'We use cookies';
      p.textContent = text + (opts.policyHref ? ' ' : '');
      if (opts.policyHref) p.append(cxEl('a', '', { href: opts.policyHref }, 'Cookie policy'));
      row.append(yes, no, pref);
    } else {
      h.textContent = choice === 'all' ? 'Thanks, all cookies are on' : 'Only necessary cookies are on';
      p.textContent = 'You can change this any time.';
      const again = cxEl('button', 'mmcx-btn mmcx-btn--q', { type: 'button' }, 'Change choice');
      again.addEventListener('click', () => {
        reset();
        yes.focus();
      });
      row.append(again);
    }
  };
  const draw = (now: number) => {
    const { c, light } = theme(now);
    const g = cxCanvas(cv, S, S);
    g.clearRect(0, 0, S, S);
    // a little plate under the cookie
    g.save();
    g.translate(S / 2, FLOOR - 4);
    g.scale(1, 0.24);
    const pg = g.createRadialGradient(0, -10, 10, 0, 0, R * 1.25);
    pg.addColorStop(0, light ? '#ffffff' : '#3a3b40');
    pg.addColorStop(0.8, light ? '#eceef2' : '#2a2b30');
    pg.addColorStop(1, light ? '#d9dce2' : '#1f2024');
    g.fillStyle = pg;
    g.beginPath();
    g.arc(0, 0, R * 1.25, 0, 6.283);
    g.fill();
    g.restore();
    crumbs.draw(g, light);
    if (away < 1) {
      g.save();
      g.globalAlpha = 1 - away;
      cxCookie(g, S / 2, CY - drop + away * 30, R, { seed, icing: c, bites, light, rot: t * 0, shadowY: FLOOR - 6 });
      g.restore();
    }
  };
  const loop = cxLoop(cv, (dt, now) => {
    t += dt;
    if (awayV) away = Math.min(1, away + dt * awayV);
    drop = Math.max(0, drop - dt * 200);
    const moving = crumbs.step(dt, FLOOR - 4, 10, S - 10);
    draw(now);
    return moving || (awayV > 0 && away < 1) || drop > 0;
  });
  const bite = (k: number) => {
    const spots: CxBite[] = [
      { a: -0.5, d: 1.02, r: 0.36 },
      { a: 0.35, d: 1.0, r: 0.38 },
      { a: -1.25, d: 0.98, r: 0.34 },
    ];
    const b = spots[k]!;
    bites = bites.concat(b);
    if (!reduced) {
      const rnd = cxRng(seed * 31 + k);
      const bx = S / 2 + Math.cos(b.a) * R * 0.8, by = CY + Math.sin(b.a) * R * 0.8;
      crumbs.burst(bx, by, 16, 260, 180, cxCrumbColors(theme(performance.now()).c), rnd, 1);
      loop.kick();
    } else draw(performance.now());
  };
  const later = (ms: number, f: () => void) => timers.push(window.setTimeout(f, reduced ? 0 : ms));
  const accept = () => {
    if (choice) return;
    choice = 'all';
    bite(0);
    later(260, () => bite(1));
    later(520, () => bite(2));
    later(reduced ? 0 : 820, () => {
      fill();
      say('All cookies accepted.');
    });
    opts.onChoice?.('all');
  };
  const reject = () => {
    if (choice) return;
    choice = 'necessary';
    if (reduced) away = 1;
    else (awayV = 2.2), loop.kick();
    later(420, () => {
      fill();
      say('Only necessary cookies are on.');
    });
    opts.onChoice?.('necessary');
  };
  const reset = () => {
    timers.forEach(clearTimeout);
    timers.length = 0;
    choice = null;
    bites = [];
    away = 0;
    awayV = 0;
    crumbs.clear();
    seed++;
    drop = reduced ? 0 : 36;
    fill();
    loop.kick();
    draw(performance.now());
  };
  yes.addEventListener('click', accept);
  no.addEventListener('click', reject);
  pref.addEventListener('click', () => opts.onPreferences?.());

  fill();
  draw(performance.now());
  const stopAuto = cxAutoplay(root, opts.autoplay, (n) => {
    const k = n % 4;
    if (k === 0) accept();
    else if (k === 2) reject();
    else reset();
  });

  return {
    get choice() {
      return choice;
    },
    accept,
    reject,
    reset,
    destroy() {
      stopAuto();
      timers.forEach(clearTimeout);
      loop.stop();
      root.remove();
    },
  };
}
