/*!
 * Copy Button · Motionmart · Ditto pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A value with a copy button where you can see the copy happen: a slip with the text lifts off the field,
 * arcs over and drops into the clipboard, whose paper fills with lines and a check. Writes to the real
 * clipboard (with a fallback), announces "Copied" to screen readers and selects the text if copying is
 * blocked. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export interface CopyButtonOptions {
  /** The text to copy. */
  value?: string;
  /** Small label above the field. Default "Promo code". */
  label?: string;
  /** Monospace value. Default true. */
  mono?: boolean;
  onCopy?: (value: string, ok: boolean) => void;
  dark?: boolean;
  /** Showcase mode: copies itself every N ms. */
  autoplay?: number | false;
}
export interface CopyButton {
  copy(): Promise<boolean>;
  setValue(v: string): void;
  destroy(): void;
}

const CSS = `
.mmdicb{align-items:stretch;gap:6px;width:320px;max-width:100%}
.mmdicb__l{font-size:12.5px;color:var(--mmdi-soft)}
.mmdicb__row{display:flex;align-items:center;gap:6px;padding:5px 5px 5px 14px;border-radius:12px;background:var(--mmdi-surf);box-shadow:inset 0 0 0 1px var(--mmdi-line),var(--mmdi-sh)}
.mmdicb__v{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px;letter-spacing:.02em;user-select:all}
.mmdicb__row > .mmdi-btn{min-width:96px}
.mmdicb__st{min-height:16px;font-size:12px;color:var(--mmdi-soft)}
`;

// ---- Ditto kit (copy and share where the copied thing travels: a ghost lifts off the source and drops into a clipboard that fills; clipboard write with fallback; a real QR encoder) ----
const diKitCss = `
.mmdi,.mmdi *,.mmdi *::before,.mmdi *::after{box-sizing:border-box}
.mmdi{--mmdi-a:var(--ditto-accent,#e09403);--mmdi-ink:var(--ditto-ink,#2a1a00);--mmdi-at:var(--mmdi-a);--mmdi-tx:#f1f1f3;--mmdi-soft:rgb(241 241 243/.62);--mmdi-line:rgb(255 255 255/.13);--mmdi-surf:#1b1b1f;--mmdi-surf2:#26262b;--mmdi-sh:0 1px 2px rgb(0 0 0/.4),0 8px 24px -8px rgb(0 0 0/.6);
position:relative;display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmdi-tx);text-wrap:pretty}
.mmdi.mmdi--light{--mmdi-at:color-mix(in srgb,var(--mmdi-a) 68%,#000);--mmdi-tx:#1c1c21;--mmdi-soft:rgb(28 28 33/.62);--mmdi-line:rgb(20 20 30/.13);--mmdi-surf:#ffffff;--mmdi-surf2:#f1f1f4;--mmdi-sh:0 1px 2px rgb(20 20 30/.08),0 8px 24px -10px rgb(20 20 30/.22)}
:where(.mmdi) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmdi) input,:where(.mmdi) textarea,:where(.mmdi) select{font:inherit;color:inherit}
.mmdi canvas{display:block}
.mmdi :focus-visible{outline:2px solid var(--mmdi-at);outline-offset:3px}
.mmdi [hidden]{display:none!important}
.mmdi-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmdi-num{font-family:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;font-variant-numeric:tabular-nums}
.mmdi-ghost{position:absolute;left:0;top:0;z-index:20;pointer-events:none;white-space:nowrap;transform-origin:50% 50%;will-change:transform,opacity}
.mmdi-slip{padding:5px 10px;border-radius:7px;background:var(--mmdi-surf);color:var(--mmdi-tx);box-shadow:0 0 0 1px var(--mmdi-line),0 10px 22px -8px rgb(0 0 0/.55);font-size:13px}
.mmdi-clip{position:relative;display:inline-block;width:22px;height:22px;flex:none}
.mmdi-clip > svg{display:block;width:100%;height:100%;overflow:visible}
.mmdi-clip .mmdi-ln{transform-box:fill-box;transform-origin:0 50%;transform:scaleX(0);transition:transform .3s cubic-bezier(.3,1.3,.5,1)}
.mmdi-clip[data-full] .mmdi-ln{transform:none}
.mmdi-clip[data-full] .mmdi-ln:nth-of-type(2){transition-delay:.06s}
.mmdi-clip[data-full] .mmdi-ln:nth-of-type(3){transition-delay:.12s}
.mmdi-clip .mmdi-ok{opacity:0;transform:scale(.4);transform-box:fill-box;transform-origin:50% 50%;transition:opacity .2s,transform .4s cubic-bezier(.3,1.7,.5,1)}
.mmdi-clip[data-ok] .mmdi-ok{opacity:1;transform:none;transition-delay:.18s}
.mmdi-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:36px;padding:0 13px;border-radius:9px;background:var(--mmdi-surf2);color:var(--mmdi-tx);box-shadow:inset 0 0 0 1px var(--mmdi-line);font-size:13.5px;font-weight:500;transition:background-color .2s,transform .12s}
.mmdi-btn:hover{background:color-mix(in srgb,var(--mmdi-a) 14%,var(--mmdi-surf2))}
.mmdi-btn:active{transform:scale(.97)}
.mmdi-btn[data-done]{color:var(--mmdi-at)}
.mmdi-pri{background:var(--mmdi-a);color:var(--mmdi-ink);box-shadow:none}
.mmdi-pri:hover{background:color-mix(in srgb,var(--mmdi-a) 88%,#fff)}
.mmdi-mono{font-family:ui-monospace,"SF Mono","Cascadia Code",Consolas,monospace;font-size:13px}
`;
/** Injects the kit CSS once per page. */
export function diKit() {
  if (typeof document === 'undefined' || document.getElementById('mmdi-css')) return;
  const s = document.createElement('style');
  s.id = 'mmdi-css';
  s.textContent = diKitCss;
  document.head.appendChild(s);
}
/** Injects one item's CSS once per page. */
export function diCss(id: string, css: string) {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const s = document.createElement('style');
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
export const diReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Seeded random: the same control always starts the same way. */
export function diRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s = (s ^ (s >>> 16)) >>> 0) / 4294967296));
}
export function diEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}
export type diRGB = [number, number, number];
/** Light or dark: the `dark` option wins, then the nearest data-theme, then the page colour behind the component. */
export function diIsLight(el: Element, dark?: boolean): boolean {
  if (dark !== undefined) return !dark;
  const t = el.closest('[data-theme]')?.getAttribute('data-theme');
  if (t) return t === 'light';
  for (let n = el.parentElement; n; n = n.parentElement) {
    const m = /rgba?\(([\d.]+)\D+([\d.]+)\D+([\d.]+)(?:\D+([\d.]+))?/.exec(getComputedStyle(n).backgroundColor);
    if (m && (m[4] === undefined || Number(m[4]) > 0.5)) return 0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3]) > 140;
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches;
}
/** Keeps the light class in step with the page and calls `on` when the theme or the accent may have changed. */
export function diTheme(root: HTMLElement, dark: boolean | undefined, on: () => void) {
  const apply = () => {
    root.classList.toggle('mmdi--light', diIsLight(root, dark));
    on();
  };
  const mo = new MutationObserver(apply);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class', 'style'] });
  const near = root.parentElement?.closest('[data-theme]');
  if (near) mo.observe(near, { attributes: true, attributeFilter: ['data-theme', 'style', 'class'] });
  if (root.parentElement) mo.observe(root.parentElement, { attributes: true, attributeFilter: ['style', 'class'] });
  apply();
  return () => mo.disconnect();
}
/** Resolves any CSS colour (custom properties and color-mix included) to RGB through a hidden probe. */
export function diRgb(el: Element, css: string): diRGB {
  const probe = document.createElement('i');
  probe.style.cssText = `position:absolute;width:0;height:0;color:${css}`;
  el.appendChild(probe);
  const m = /(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(getComputedStyle(probe).color);
  probe.remove();
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [128, 128, 128];
}
/** rgb() string; k < 1 darkens, k > 1 mixes toward white. */
export function diCol(c: diRGB, a = 1, k = 1) {
  const f = (v: number) => Math.round(k <= 1 ? v * k : v + (255 - v) * Math.min(1, k - 1));
  return `rgb(${f(c[0])} ${f(c[1])} ${f(c[2])} / ${a})`;
}
export const diMix = (a: diRGB, b: diRGB, t: number): diRGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const diClamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const diEase = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
/** One spring step: moves s toward target. k stiffness, c damping. */
export function diSpring(s: { x: number; v: number }, target: number, dt: number, k = 170, c = 18) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - target) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - target) > 0.001 || Math.abs(s.v) > 0.001;
}
/** A frame loop that sleeps: `frame` returns true while anything still moves; kick() wakes it. Pauses off-screen. */
export function diLoop(el: Element, frame: (dt: number, now: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    raf = seen && frame(dt, now) ? requestAnimationFrame(tick) : 0;
  }
  function kick() {
    if (raf || !seen) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  return {
    kick,
    stop() {
      cancelAnimationFrame(raf);
      raf = 0;
      io?.disconnect();
    },
  };
}
/** Showcase mode: calls fn every `ms` while visible; stops for good at the visitor's first pointer or key. */
export function diAuto(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void) {
  if (!ms) return () => {};
  let seen = true, n = 0;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(n++), ms);
  const stop = () => (clearInterval(t), io?.disconnect(), el.removeEventListener('pointerdown', user, true), el.removeEventListener('keydown', user, true));
  const user = (e: Event) => e.isTrusted && stop();
  el.addEventListener('pointerdown', user, true);
  el.addEventListener('keydown', user, true);
  return stop;
}
/** A canvas w × h CSS px, drawn at the screen's density (max 2x). Call size() to change it. */
export function diCanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d')!;
  const size = (nw: number, nh: number) => {
    const d = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(nw * d);
    c.height = Math.round(nh * d);
    c.style.width = nw + 'px';
    c.style.height = nh + 'px';
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  size(w, h);
  return { c, ctx, size };
}
/** Pointer position inside an element, correct on scaled hosts (store stage, covers, reels). */
export function diXY(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect(), k = r.width / ((el as HTMLElement).offsetWidth || r.width) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
/** Soft contact shadow on the surface below an object. */
export function diShadow(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, a: number) {
  if (rx <= 0 || ry <= 0) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
  g.addColorStop(0, `rgb(0 0 0 / ${a})`);
  g.addColorStop(0.55, `rgb(0 0 0 / ${a * 0.45})`);
  g.addColorStop(1, 'rgb(0 0 0 / 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, rx, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
/** A lit sphere: key light from the top left, a rim of bounce light underneath. */
export function diBall(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: diRGB, gloss = 1) {
  const g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02);
  g.addColorStop(0, diCol(c, 1, 1 + 0.75 * gloss));
  g.addColorStop(0.22, diCol(c, 1, 1.12));
  g.addColorStop(0.7, diCol(c, 1, 0.78));
  g.addColorStop(1, diCol(c, 1, 0.42));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
/** A brushed-metal gradient across a bar from (x0, y0) to (x1, y1). */
export function diMetal(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, c: diRGB) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, diCol(c, 1, 0.62));
  g.addColorStop(0.3, diCol(c, 1, 1.35));
  g.addColorStop(0.5, diCol(c, 1, 1.05));
  g.addColorStop(1, diCol(c, 1, 0.5));
  return g;
}
/**
 * Recolor: every Ditto component reads --ditto-accent / --ditto-ink, so set them on the component or any parent
 * (even :root). accentStyle('#4a7dff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--ditto-accent': accent, '--ditto-ink': diInk(accent) };
}
export function diInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#2a1a00';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#2a1a00' : '#ffffff';
}
/** Writes text to the clipboard: the async API first, a hidden textarea as fallback. */
export async function diCopy(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to the textarea route */
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}
/** A clipboard icon: the paper fills with lines and a check when something lands in it. */
export function diClip(size = 22) {
  const el = diEl('span', 'mmdi-clip', `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4.5" y="4" width="15" height="17.5" rx="2.4" stroke="currentColor" stroke-width="1.6"/><rect x="8.5" y="2.4" width="7" height="3.6" rx="1.2" fill="var(--mmdi-surf)" stroke="currentColor" stroke-width="1.5"/>
<g stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path class="mmdi-ln" d="M8 10.5h8"/><path class="mmdi-ln" d="M8 13.6h8"/><path class="mmdi-ln" d="M8 16.7h5"/></g>
<g class="mmdi-ok"><circle cx="18" cy="18" r="4.6" fill="var(--mmdi-a)"/><path d="M15.9 18.1l1.4 1.4 2.8-3" stroke="var(--mmdi-ink)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`);
  el.style.width = el.style.height = `${size}px`;
  let t = 0;
  return {
    el,
    /** Paper fills and the check pops; empties again after `ms`. */
    fill(ms = 1800) {
      el.setAttribute('data-full', '');
      el.setAttribute('data-ok', '');
      clearTimeout(t);
      if (ms) t = window.setTimeout(() => this.empty(), ms);
    },
    empty() {
      el.removeAttribute('data-ok');
      el.removeAttribute('data-full');
    },
    stop: () => clearTimeout(t),
  };
}
/** A rectangle of `el` in `root`'s own px (divides out any scale on the way, like the store stage). */
export function diBox(root: HTMLElement, el: Element) {
  const rr = root.getBoundingClientRect(), r = el.getBoundingClientRect(), k = rr.width / (root.offsetWidth || rr.width) || 1;
  return { x: (r.left - rr.left) / k, y: (r.top - rr.top) / k, w: r.width / k, h: r.height / k };
}
/**
 * The ghost: a copy of the source lifts off it, arcs over and drops into the target, shrinking as it goes;
 * the target gives a small bump as it lands. `html` is what the ghost shows (defaults to the source's text).
 */
export async function diFly(root: HTMLElement, src: Element, target: Element, html?: string, o: { cls?: string; ms?: number; delay?: number; reverse?: boolean } = {}) {
  if (diReduced()) return;
  const g = diEl('div', `mmdi-ghost ${o.cls ?? 'mmdi-slip'}`);
  g.innerHTML = html ?? (src.textContent ?? '');
  g.setAttribute('aria-hidden', 'true');
  root.appendChild(g);
  const a = diBox(root, src), b = diBox(root, target);
  const gw = g.offsetWidth, gh = g.offsetHeight;
  const x0 = a.x + a.w / 2 - gw / 2, y0 = a.y + a.h / 2 - gh / 2, x1 = b.x + b.w / 2 - gw / 2, y1 = b.y + b.h / 2 - gh / 2;
  const lift = -14, peak = Math.min(y0, y1) - 34 - Math.abs(x1 - x0) * 0.12;
  const at = (u: number) => {
    // quadratic arc from the lifted spot over the peak into the target
    const sx = x0, sy = y0 + lift, cx = (x0 + x1) / 2, m = 1 - u;
    return [m * m * sx + 2 * m * u * cx + u * u * x1, m * m * sy + 2 * m * u * peak + u * u * y1];
  };
  const k: Keyframe[] = o.reverse
    ? [
        { transform: `translate(${x1}px,${y1}px) scale(.15)`, opacity: 0 },
        { transform: `translate(${x1}px,${y1 - 6}px) scale(.4)`, opacity: 1, offset: 0.12 },
        ...[0.75, 0.5, 0.25].map((u, i) => ({ transform: `translate(${at(u)[0]}px,${at(u)[1]}px) scale(${0.5 + i * 0.2}) rotate(${-4 + i * 2}deg)`, offset: 0.3 + i * 0.18 })),
        { transform: `translate(${x0}px,${y0 + lift}px) scale(1.04)`, offset: 0.86 },
        { transform: `translate(${x0}px,${y0}px) scale(1)`, opacity: 0.9 },
      ]
    : [
        { transform: `translate(${x0}px,${y0}px) scale(1)`, opacity: 0.92 },
        { transform: `translate(${x0}px,${y0 + lift}px) scale(1.06) rotate(-2deg)`, opacity: 1, offset: 0.2 },
        ...[0.25, 0.5, 0.75].map((u, i) => ({ transform: `translate(${at(u)[0]}px,${at(u)[1]}px) scale(${1 - (i + 1) * 0.22}) rotate(${i * 3}deg)`, offset: 0.36 + i * 0.16 })),
        { transform: `translate(${x1}px,${y1 - 6}px) scale(.2) rotate(8deg)`, opacity: 1, offset: 0.9 },
        { transform: `translate(${x1}px,${y1 + 3}px) scale(.06) rotate(8deg)`, opacity: 0 },
      ];
  await g.animate(k, { duration: o.ms ?? 760, delay: o.delay ?? 0, easing: 'cubic-bezier(.35,.05,.25,1)', fill: 'both' }).finished.catch(() => undefined);
  g.remove();
  const land = o.reverse ? src : target;
  (land as HTMLElement).animate?.([{ transform: 'none' }, { transform: 'scale(1.16,.9)' }, { transform: 'scale(.95,1.05)' }, { transform: 'none' }], { duration: 320, easing: 'ease-out' });
}
/** Escapes text for innerHTML. */
export const diEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** A real, scannable QR code (version 4, error correction L, byte mode), verified with jsQR in the Holdfast pack. */
/** Returns a 33x33 matrix of booleans (true = dark) for up to 78 bytes of text. */
export function diQr(text: string): boolean[][] {
  const N = 33, data: number[] = [];
  const bytes = Array.from(new TextEncoder().encode(text)).slice(0, 78);
  const bits: number[] = [];
  const put = (v: number, n: number) => { for (let i = n - 1; i >= 0; i--) bits.push((v >>> i) & 1); };
  put(4, 4);
  put(bytes.length, 8);
  bytes.forEach((b) => put(b, 8));
  put(0, Math.min(4, 640 - bits.length));
  while (bits.length % 8) bits.push(0);
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((a, b) => (a << 1) | b, 0));
  for (let p = 0; data.length < 80; p++) data.push(p % 2 ? 0x11 : 0xec);
  const mul = (x: number, y: number) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z & 255; };
  const deg = 20, div = Array(deg).fill(0);
  div[deg - 1] = 1;
  let root = 1;
  for (let i = 0; i < deg; i++) {
    for (let j = 0; j < deg; j++) { div[j] = mul(div[j], root); if (j + 1 < deg) div[j] ^= div[j + 1]; }
    root = mul(root, 2);
  }
  const ec = Array(deg).fill(0);
  data.forEach((b) => { const f = b ^ ec.shift()!; ec.push(0); for (let i = 0; i < deg; i++) ec[i] ^= mul(div[i], f); });
  const cw = [...data, ...ec];
  const m = Array.from({ length: N }, () => Array(N).fill(false) as boolean[]);
  const fn = Array.from({ length: N }, () => Array(N).fill(false) as boolean[]);
  const set = (x: number, y: number, v: boolean) => { m[y]![x] = v; fn[y]![x] = true; };
  for (let i = 0; i < N; i++) (set(6, i, i % 2 === 0), set(i, 6, i % 2 === 0));
  for (const [cx, cy] of [[3, 3], [N - 4, 3], [3, N - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const x = cx! + dx, y = cy! + dy; if (x < 0 || y < 0 || x >= N || y >= N) continue; const d = Math.max(Math.abs(dx), Math.abs(dy)); set(x, y, d !== 2 && d !== 4); }
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(26 + dx, 26 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  const format = (mask: number) => {
    const d = (1 << 3) | mask; // error correction L
    let r = d;
    for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const b = ((d << 10) | r) ^ 0x5412;
    const g = (i: number) => ((b >>> i) & 1) === 1;
    for (let i = 0; i <= 5; i++) set(8, i, g(i));
    set(8, 7, g(6));
    set(8, 8, g(7));
    set(7, 8, g(8));
    for (let i = 9; i < 15; i++) set(14 - i, 8, g(i));
    for (let i = 0; i < 8; i++) set(N - 1 - i, 8, g(i));
    for (let i = 8; i < 15; i++) set(8, N - 15 + i, g(i));
    set(8, N - 8, true);
  };
  format(0);
  let k = 0;
  for (let right = N - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let v = 0; v < N; v++)
      for (let j = 0; j < 2; j++) {
        const x = right - j, upw = ((right + 1) & 2) === 0, y = upw ? N - 1 - v : v;
        if (fn[y]![x] || k >= cw.length * 8) continue;
        m[y]![x] = ((cw[k >>> 3]! >>> (7 - (k & 7))) & 1) === 1;
        k++;
      }
  }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!fn[y]![x] && (x + y) % 2 === 0) m[y]![x] = !m[y]![x];
  format(0);
  return m;
}
/**
 * The QR as SVG, one rect per dark module, each with a --d delay so it can draw itself: the three finder
 * squares first, then the data spreading out from the top left.
 */
export function diQrSvg(text: string, size = 160, label = 'QR code of the link') {
  const m = diQr(text), n = m.length, q = 3, t = n + q * 2;
  let r = '';
  m.forEach((row, y) =>
    row.forEach((v, x) => {
      if (!v) return;
      const finder = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      const d = finder ? (Math.max(Math.abs(x % (n - 7) - 3), Math.abs(y % (n - 7) - 3)) * 0.03).toFixed(3) : (0.25 + Math.hypot(x, y) / (n * 1.414) * 0.9).toFixed(3);
      r += `<rect x="${x + q}" y="${y + q}" width="1.02" height="1.02" style="--d:${d}s"/>`;
    }),
  );
  return `<svg class="mmdi-qr" viewBox="0 0 ${t} ${t}" width="${size}" height="${size}" role="img" aria-label="${label}" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="#fff"/><g fill="#14151a">${r}</g></svg>`;
}
// ---- end Ditto kit ----
export function createCopyButton(host: HTMLElement, opts: CopyButtonOptions = {}): CopyButton {
  diKit();
  diCss('mmdicb-css', CSS);
  let value = opts.value ?? 'SPRING-2731-OAK';
  const root = diEl('div', 'mmdi mmdicb');
  root.innerHTML = `<span class="mmdicb__l">${diEsc(opts.label ?? 'Promo code')}</span><div class="mmdicb__row"><span class="mmdicb__v${opts.mono === false ? '' : ' mmdi-mono'}"></span><button class="mmdi-btn" type="button"><span>Copy</span></button></div><span class="mmdicb__st" role="status" aria-live="polite"></span>`;
  host.appendChild(root);
  const v = root.querySelector('.mmdicb__v') as HTMLElement;
  const btn = root.querySelector('.mmdi-btn') as HTMLButtonElement;
  const word = btn.firstElementChild as HTMLElement;
  const st = root.querySelector('.mmdicb__st') as HTMLElement;
  const clip = diClip(18);
  btn.prepend(clip.el);
  btn.setAttribute('aria-label', `Copy ${opts.label ?? 'promo code'}`);
  v.textContent = value;
  let busy = false, t = 0;
  const copy = async (real = true) => {
    if (busy) return false;
    busy = true;
    const ok = real ? await diCopy(value) : true;
    if (!ok) {
      const r = document.createRange();
      r.selectNodeContents(v);
      getSelection()?.removeAllRanges();
      getSelection()?.addRange(r);
      st.textContent = 'Copying is blocked here. Press Ctrl+C or ⌘C.';
      busy = false;
      opts.onCopy?.(value, false);
      return false;
    }
    await diFly(root, v, clip.el, `<span class="mmdi-mono">${diEsc(value)}</span>`);
    clip.fill(2200);
    word.textContent = 'Copied';
    btn.setAttribute('data-done', '');
    st.textContent = `Copied ${value}`;
    clearTimeout(t);
    t = window.setTimeout(() => ((word.textContent = 'Copy'), btn.removeAttribute('data-done'), (st.textContent = '')), 2200);
    busy = false;
    opts.onCopy?.(value, true);
    return true;
  };
  btn.addEventListener('click', () => void copy());
  const stopTheme = diTheme(root, opts.dark, () => {});
  // showcase copies play the animation without touching the visitor's clipboard
  const stopAuto = diAuto(root, opts.autoplay, () => void copy(false));
  return {
    copy: () => copy(),
    setValue(nv) {
      value = nv;
      v.textContent = nv;
    },
    destroy() {
      clearTimeout(t);
      clip.stop();
      stopAuto();
      stopTheme();
      root.remove();
    },
  };
}
