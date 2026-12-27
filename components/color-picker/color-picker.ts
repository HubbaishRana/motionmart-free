/*!
 * Color Picker · Motionmart · Pigment pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A colour picker with two models. HSV: the familiar saturation and brightness square. OKLCH: lightness against
 * chroma for the current hue, drawn pixel by pixel, with the edge of the sRGB gamut as a line and everything past it
 * greyed out, so you can see how much colour each hue really has. Hue and alpha sliders, hex, rgb, hsl and oklch
 * fields that parse what you type, the EyeDropper where the browser has it, and copy. All values are computed.
 * Keyboard: the area and both sliders are sliders (arrow keys, Shift for bigger steps).
 * Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'oklch';
export interface ColorPickerOptions {
  /** Any CSS colour: hex, rgb(), hsl(), oklch() or a name. Default "#703b9b". */
  value?: string;
  /** Show the alpha slider. Default true. */
  alpha?: boolean;
  /** Picker model. Default "hsv". */
  mode?: 'hsv' | 'oklch';
  /** Format of the text field and of onChange. Default "hex". */
  format?: ColorFormat;
  /** Show the EyeDropper button where the browser supports it. Default true. */
  eyedropper?: boolean;
  dark?: boolean;
  /** Width in px. Default 300. */
  width?: number;
  onChange?: (value: string, rgba: { r: number; g: number; b: number; a: number }) => void;
  /** Showcase mode: glides to a new colour every N ms, switching model now and then, while visible. */
  autoplay?: number | false;
}
export interface ColorPicker {
  setValue(css: string): void;
  value(format?: ColorFormat): string;
  destroy(): void;
}

const CSS = `
.mmxjc{width:var(--mmxjc-w,300px);padding:14px;border-radius:16px;background:var(--mmxj-card);box-shadow:0 0 0 1px var(--mmxj-line),0 18px 40px -22px var(--mmxj-shadow)}
.mmxjc .mmxjc__top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px}
.mmxjc .mmxjc__top b{font-weight:500;font-size:14px}
.mmxjc .mmxjc__area{position:relative;aspect-ratio:1.35;border-radius:10px;overflow:hidden;touch-action:none;cursor:crosshair;background:var(--mmxjc-hue)}
.mmxjc .mmxjc__area::before,.mmxjc .mmxjc__area::after{content:"";position:absolute;inset:0;pointer-events:none}
.mmxjc .mmxjc__area::before{background:linear-gradient(90deg,#fff,rgb(255 255 255/0))}
.mmxjc .mmxjc__area::after{background:linear-gradient(0deg,#000,rgb(0 0 0/0))}
.mmxjc.is-ok .mmxjc__area::before,.mmxjc.is-ok .mmxjc__area::after{display:none}
.mmxjc .mmxjc__cv{position:absolute;inset:0;width:100%;height:100%;display:none;image-rendering:auto}
.mmxjc.is-ok .mmxjc__cv{display:block}
.mmxjc .mmxjc__edge{position:absolute;inset:0;width:100%;height:100%;display:none;pointer-events:none;overflow:visible}
.mmxjc.is-ok .mmxjc__edge{display:block}
.mmxjc .mmxjc__edge path{fill:none;stroke:#fff;stroke-width:1.5;stroke-dasharray:3 3;vector-effect:non-scaling-stroke;opacity:.85}
.mmxjc .mmxjc__th{position:absolute;left:0;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;box-shadow:0 0 0 2.5px #fff,0 0 0 3.5px rgb(0 0 0/.25),0 3px 8px rgb(0 0 0/.35);pointer-events:none;will-change:transform;z-index:2}
.mmxjc .mmxjc__ax{position:absolute;left:8px;bottom:6px;z-index:2;font:400 10.5px/1 var(--mmxj-num);color:rgb(255 255 255/.82);pointer-events:none;text-shadow:0 1px 2px rgb(0 0 0/.5)}
.mmxjc .mmxjc__ax b{font-weight:500}
.mmxjc .mmxjc__row{display:flex;align-items:center;gap:12px;margin-top:14px}
.mmxjc .mmxjc__sl{display:flex;flex-direction:column;gap:10px;flex:1;min-width:0}
.mmxjc .mmxjc__tr{position:relative;height:14px;border-radius:7px;touch-action:none;cursor:pointer;box-shadow:inset 0 0 0 1px rgb(0 0 0/.12)}
.mmxjc .mmxjc__tr.is-alpha{background:var(--mmxj-check)}
.mmxjc .mmxjc__tr i{position:absolute;inset:0;border-radius:inherit;background:var(--g)}
.mmxjc .mmxjc__tr .mmxjc__k{position:absolute;top:50%;left:0;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;background:var(--k,#fff);box-shadow:0 0 0 2.5px #fff,0 0 0 3.5px rgb(0 0 0/.22),0 2px 6px rgb(0 0 0/.3);will-change:transform}
.mmxjc .mmxjc__pv{position:relative;width:44px;height:44px;flex:none;border-radius:10px;overflow:hidden;background:var(--mmxj-check);box-shadow:inset 0 0 0 1px rgb(0 0 0/.12)}
.mmxjc .mmxjc__pv i{position:absolute;inset:0}
.mmxjc .mmxjc__pv i:first-child{clip-path:inset(0 50% 0 0)}
.mmxjc .mmxjc__f{display:flex;gap:6px;margin-top:14px}
.mmxjc .mmxjc__f .mmxj-in{flex:1}
.mmxjc .mmxjc__f .mmxj-btn{width:34px;padding:0;flex:none}
.mmxjc .mmxjc__fmt{display:flex;margin-top:10px}
.mmxjc .mmxjc__fmt .mmxj-seg{width:100%}
.mmxjc .mmxjc__fmt .mmxj-seg button{flex:1}
.mmxjc .mmxjc__note{margin:10px 0 0;min-height:16px;color:var(--mmxj-soft);font:400 12px/1.3 var(--mmxj-num);font-variant-numeric:tabular-nums}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmxjc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmxjc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const CMAX = 0.37; // chroma at the right edge of the OKLCH area (covers sRGB with room to spare)

// ---- Pigment kit (colour maths: sRGB, OKLab/OKLCH, HSV/HSL, gamut, WCAG contrast; drag, loops, theme) ----
const PIGMENT_CSS = `
.mmxj,.mmxj *,.mmxj *::before,.mmxj *::after{box-sizing:border-box}
.mmxj{--mmxj-a:var(--pigment-accent,#703b9b);--mmxj-ink:var(--pigment-ink,#ffffff);--mmxj-tx:#f1f1f3;--mmxj-soft:rgb(241 241 243/.64);--mmxj-faint:rgb(241 241 243/.4);--mmxj-line:rgb(255 255 255/.1);--mmxj-card:#1b1c20;--mmxj-raise:#25262b;--mmxj-shadow:rgb(0 0 0/.5);--mmxj-l:0;
--mmxj-num:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;--mmxj-mono:ui-monospace,"SF Mono","Cascadia Mono",Consolas,monospace;
--mmxj-check:repeating-conic-gradient(#c9ccd1 0 25%,#f4f5f7 0 50%) 0 0/10px 10px;
position:relative;display:block;max-width:100%;-webkit-tap-highlight-color:transparent;font:400 14px/1.3 var(--mm-font-body,system-ui,sans-serif);color:var(--mmxj-tx);text-wrap:pretty}
:where([data-theme=light]) .mmxj:not(.mmxj--dark):not(:where([data-theme=dark]) .mmxj),.mmxj.mmxj--light{--mmxj-tx:#16171b;--mmxj-soft:rgb(22 23 27/.64);--mmxj-faint:rgb(22 23 27/.42);--mmxj-line:rgb(20 22 30/.12);--mmxj-card:#ffffff;--mmxj-raise:#f3f4f6;--mmxj-shadow:rgb(30 35 45/.22);--mmxj-l:1}
:where(.mmxj) button,:where(.mmxj) input,:where(.mmxj) select{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0}
:where(.mmxj) button{cursor:pointer}
.mmxj [hidden]{display:none!important}
.mmxj :focus-visible{outline:2px solid var(--mmxj-a);outline-offset:2px}
.mmxj .mmxj-in{height:34px;padding:0 10px;border-radius:8px;background:var(--mmxj-raise);box-shadow:inset 0 0 0 1px var(--mmxj-line);font:400 13px/1 var(--mmxj-mono);color:var(--mmxj-tx);min-width:0}
.mmxj .mmxj-in:focus-visible{outline:2px solid var(--mmxj-a);outline-offset:0}
.mmxj .mmxj-in[aria-invalid=true]{box-shadow:inset 0 0 0 1.5px #d4483b}
.mmxj .mmxj-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 12px;border-radius:8px;background:var(--mmxj-raise);box-shadow:inset 0 0 0 1px var(--mmxj-line);font-size:13px;transition:background .15s}
.mmxj .mmxj-btn:hover{background:color-mix(in oklab,var(--mmxj-raise) 80%,var(--mmxj-tx))}
.mmxj .mmxj-btn svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.mmxj .mmxj-seg{display:inline-flex;padding:2px;border-radius:9px;background:var(--mmxj-raise);box-shadow:inset 0 0 0 1px var(--mmxj-line)}
.mmxj .mmxj-seg button{height:28px;padding:0 10px;border-radius:7px;font-size:12.5px;color:var(--mmxj-soft)}
.mmxj .mmxj-seg button[aria-pressed=true],.mmxj .mmxj-seg button[aria-checked=true]{background:var(--mmxj-card);color:var(--mmxj-tx);box-shadow:0 1px 2px rgb(0 0 0/.2),inset 0 0 0 1px var(--mmxj-line)}
.mmxj-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
export function pigmentInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmxj-css')) return;
  const s = document.createElement('style');
  s.id = 'mmxj-css';
  s.textContent = PIGMENT_CSS;
  document.head.appendChild(s);
}
export const pxReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const pxClamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export function pxRoot(cls: string, dark?: boolean) {
  const r = document.createElement('div');
  r.className = `mmxj ${cls}${dark === true ? ' mmxj--dark' : dark === false ? ' mmxj--light' : ''}`;
  return r;
}
export function pxEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}
export interface PxSpring {
  x: number;
  v: number;
}
export function pxSpring(s: PxSpring, to: number, dt: number, k = 220, c = 26) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - to) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - to) > 1e-3 || Math.abs(s.v) > 1e-2;
}
/** rAF loop that runs only while `frame` returns true and the element is on screen; kick() restarts it. */
export function pxLoop(el: Element, frame: (dt: number, now: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = pxClamp((now - last) / 1000, 0, 1 / 30);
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
/** Showcase timer: calls fn every `ms` while visible; the first real pointer or key press stops it for good. */
export function pxAutoplay(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void) {
  if (!ms) return () => {};
  let seen = true, n = 0;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(n++), ms);
  const stop = () => {
    clearInterval(t);
    io?.disconnect();
    el.removeEventListener('pointerdown', stop, true);
    el.removeEventListener('keydown', stop, true);
  };
  el.addEventListener('pointerdown', stop, true);
  el.addEventListener('keydown', stop, true);
  return stop;
}
/** Pointer drag inside `el`: fn gets x and y as 0–1 of its box (scale-safe), from press to release. */
export function pxDrag(el: HTMLElement, fn: (x: number, y: number, e: PointerEvent) => void, end?: () => void) {
  let id = -1;
  const at = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    fn(pxClamp((e.clientX - r.left) / (r.width || 1), 0, 1), pxClamp((e.clientY - r.top) / (r.height || 1), 0, 1), e);
  };
  const down = (e: PointerEvent) => {
    if (e.button > 0) return;
    id = e.pointerId;
    el.setPointerCapture(id);
    e.preventDefault();
    at(e);
  };
  const move = (e: PointerEvent) => e.pointerId === id && at(e);
  const up = (e: PointerEvent) => {
    if (e.pointerId !== id) return;
    id = -1;
    end?.();
  };
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  return () => {
    el.removeEventListener('pointerdown', down);
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerup', up);
    el.removeEventListener('pointercancel', up);
  };
}

// ---- colour maths. Rgb: sRGB (gamma-encoded) 0–1 and alpha 0–1. OKLab/OKLCH by Björn Ottosson (2020).
export interface Rgb {
  r: number;
  g: number;
  b: number;
  a: number;
}
export interface Oklch {
  l: number;
  c: number;
  h: number;
}
export const pxToLin = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export const pxFromLin = (v: number) => (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.sign(v) * Math.abs(v) ** (1 / 2.4) - 0.055);
export function pxToOklab(c: Rgb) {
  const r = pxToLin(c.r), g = pxToLin(c.g), b = pxToLin(c.b);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return { L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, A: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, B: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s };
}
/** OKLab -> sRGB without clipping (values outside 0–1 mean out of gamut). */
export function pxFromOklab(L: number, A: number, B: number, a = 1): Rgb {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return {
    r: pxFromLin(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    g: pxFromLin(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    b: pxFromLin(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    a,
  };
}
export function pxToOklch(c: Rgb): Oklch {
  const { L, A, B } = pxToOklab(c);
  const C = Math.hypot(A, B);
  let h = (Math.atan2(B, A) * 180) / Math.PI;
  if (h < 0) h += 360;
  return { l: L, c: C, h: C < 1e-4 ? 0 : h };
}
export const pxFromOklch = (o: Oklch, a = 1) => pxFromOklab(o.l, o.c * Math.cos((o.h * Math.PI) / 180), o.c * Math.sin((o.h * Math.PI) / 180), a);
export const pxInGamut = (c: Rgb, eps = 1e-4) => c.r >= -eps && c.r <= 1 + eps && c.g >= -eps && c.g <= 1 + eps && c.b >= -eps && c.b <= 1 + eps;
export const pxClip = (c: Rgb): Rgb => ({ r: pxClamp(c.r, 0, 1), g: pxClamp(c.g, 0, 1), b: pxClamp(c.b, 0, 1), a: pxClamp(c.a, 0, 1) });
/** Into sRGB by lowering chroma at the same lightness and hue (bisection), the CSS Color 4 way in spirit. */
export function pxGamut(o: Oklch, a = 1): Rgb {
  let c = pxFromOklch(o, a);
  if (pxInGamut(c)) return pxClip(c);
  let lo = 0, hi = o.c;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (pxInGamut(pxFromOklch({ ...o, c: mid }, a))) lo = mid;
    else hi = mid;
  }
  c = pxFromOklch({ ...o, c: lo }, a);
  return pxClip(c);
}
/** The largest in-gamut chroma at this lightness and hue. */
export function pxMaxChroma(l: number, h: number) {
  let lo = 0, hi = 0.4;
  for (let i = 0; i < 20; i++) {
    const mid = (lo + hi) / 2;
    if (pxInGamut(pxFromOklch({ l, c: mid, h }))) lo = mid;
    else hi = mid;
  }
  return lo;
}
export function pxToHsv(c: Rgb) {
  const max = Math.max(c.r, c.g, c.b), min = Math.min(c.r, c.g, c.b), d = max - min;
  let h = 0;
  if (d) h = max === c.r ? ((c.g - c.b) / d) % 6 : max === c.g ? (c.b - c.r) / d + 2 : (c.r - c.g) / d + 4;
  h = (h * 60 + 360) % 360;
  return { h, s: max ? d / max : 0, v: max };
}
export function pxFromHsv(h: number, s: number, v: number, a = 1): Rgb {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return { r: f(5), g: f(3), b: f(1), a };
}
export function pxToHsl(c: Rgb) {
  const max = Math.max(c.r, c.g, c.b), min = Math.min(c.r, c.g, c.b), l = (max + min) / 2, d = max - min;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  return { h: pxToHsv(c).h, s, l };
}
export function pxFromHsl(h: number, s: number, l: number, a = 1): Rgb {
  const k = (n: number) => (n + h / 30) % 12, q = s * Math.min(l, 1 - l);
  const f = (n: number) => l - q * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
  return { r: f(0), g: f(8), b: f(4), a };
}
const pxH2 = (v: number) => Math.round(pxClamp(v, 0, 1) * 255).toString(16).padStart(2, '0');
const pxR = (v: number, d = 0) => {
  const k = 10 ** d;
  return String(Math.round(v * k) / k);
};
export const pxHex = (c: Rgb, alpha = true) => `#${pxH2(c.r)}${pxH2(c.g)}${pxH2(c.b)}${alpha && c.a < 0.9995 ? pxH2(c.a) : ''}`;
export const pxRgbStr = (c: Rgb) => `rgb(${pxR(c.r * 255)} ${pxR(c.g * 255)} ${pxR(c.b * 255)}${c.a < 0.9995 ? ` / ${pxR(c.a * 100)}%` : ''})`;
export function pxHslStr(c: Rgb) {
  const h = pxToHsl(c);
  return `hsl(${pxR(h.h)} ${pxR(h.s * 100)}% ${pxR(h.l * 100)}%${c.a < 0.9995 ? ` / ${pxR(c.a * 100)}%` : ''})`;
}
export function pxOklchStr(c: Rgb | Oklch, a = 1) {
  const o = 'r' in c ? pxToOklch(c) : c, al = 'r' in c ? c.a : a;
  return `oklch(${pxR(o.l * 100, 1)}% ${pxR(o.c, 3)} ${pxR(o.h, 1)}${al < 0.9995 ? ` / ${pxR(al * 100)}%` : ''})`;
}
/** Parses #rgb, #rgba, #rrggbb, #rrggbbaa, rgb(), hsl(), oklch(), and (in a browser) any CSS colour name. */
export function pxParse(input: string): Rgb | null {
  const s = input.trim().toLowerCase();
  let m = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.exec(s);
  if (m) {
    let h = m[1]!;
    if (h.length < 6) h = [...h].map((x) => x + x).join('');
    const n = (i: number) => parseInt(h.slice(i, i + 2), 16) / 255;
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) : 1 };
  }
  const num = (v: string | undefined, scale: number, pctScale = 100) => (v === undefined ? NaN : v.endsWith('%') ? (parseFloat(v) / pctScale) * scale : parseFloat(v));
  const alpha = (v: string | undefined) => (v === undefined ? 1 : v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v));
  m = /^(rgba?|hsla?|oklch)\(\s*([^)]*)\)$/.exec(s);
  if (m) {
    const parts = m[2]!.replace(/,/g, ' ').replace(/\//g, ' / ').split(/\s+/).filter(Boolean);
    const slash = parts.indexOf('/');
    const v = slash >= 0 ? parts.slice(0, slash) : parts.slice(0, 3);
    const a = pxClamp(alpha(slash >= 0 ? parts[slash + 1] : parts[3]), 0, 1);
    if (v.length !== 3 || Number.isNaN(a)) return null;
    let c: Rgb | null = null;
    if (m[1]!.startsWith('rgb')) c = { r: num(v[0], 255) / 255, g: num(v[1], 255) / 255, b: num(v[2], 255) / 255, a };
    else if (m[1]!.startsWith('hsl')) c = pxFromHsl(parseFloat(v[0]!), num(v[1], 1), num(v[2], 1), a);
    else c = pxGamut({ l: num(v[0], 1), c: v[1]!.endsWith('%') ? (parseFloat(v[1]!) / 100) * 0.4 : parseFloat(v[1]!), h: parseFloat(v[2]!) || 0 }, a);
    return c && [c.r, c.g, c.b].every(Number.isFinite) ? pxClip(c) : null;
  }
  if (/^[a-z]+$/.test(s) && typeof document !== 'undefined') {
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#010203';
    ctx.fillStyle = s;
    const out = String(ctx.fillStyle);
    if (out === '#010203' && s !== '#010203') return null;
    return pxParse(out);
  }
  return null;
}
/** WCAG 2 relative luminance (sRGB). */
export const pxLum = (c: Rgb) => 0.2126 * pxToLin(c.r) + 0.7152 * pxToLin(c.g) + 0.0722 * pxToLin(c.b);
/** Paint a translucent colour over an opaque background (in sRGB, as browsers blend by default). */
export const pxOver = (fg: Rgb, bg: Rgb): Rgb => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
/** WCAG 2 contrast ratio, 1–21 (a translucent foreground is first painted over the background). */
export function pxContrast(fg: Rgb, bg: Rgb) {
  const a = pxLum(pxOver(fg, bg)), b = pxLum(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
/** WCAG 2 level for normal text (AA 4.5, AAA 7) or large text (AA 3, AAA 4.5). */
export const pxLevel = (ratio: number, large = false) => (ratio >= (large ? 4.5 : 7) ? 'AAA' : ratio >= (large ? 3 : 4.5) ? 'AA' : 'Fail');
/** Ratios are truncated, not rounded, so 4.499 never shows as a passing 4.5. */
export const pxRatioStr = (r: number) => `${(Math.floor(r * 100) / 100).toFixed(2)}:1`;
export const pxDeltaE = (p: Rgb, q: Rgb) => {
  const a = pxToOklab(p), b = pxToOklab(q);
  return Math.hypot(a.L - b.L, a.A - b.A, a.B - b.B) * 100;
};
/** Copy text, with a fallback for pages without the async clipboard. */
export async function pxCopy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = text;
    t.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
}
// ---- end Pigment kit ----
export function createColorPicker(host: HTMLElement, opts: ColorPickerOptions = {}): ColorPicker {
  pigmentInjectCss();
  injectCss();
  const reduced = pxReduced();
  const showA = opts.alpha !== false;
  let fmt: ColorFormat = opts.format ?? 'hex';
  let mode: 'hsv' | 'oklch' = opts.mode ?? 'hsv';
  const root = pxRoot('mmxjc', opts.dark);
  if (opts.width) root.style.setProperty('--mmxjc-w', `${opts.width}px`);
  const top = pxEl('div', 'mmxjc__top');
  top.appendChild(pxEl('b', '', 'Colour'));
  const seg = pxEl('div', 'mmxj-seg');
  seg.setAttribute('role', 'group');
  seg.setAttribute('aria-label', 'Colour model');
  const bHsv = pxEl('button', '', 'HSV'), bOk = pxEl('button', '', 'OKLCH');
  bHsv.type = bOk.type = 'button';
  seg.append(bHsv, bOk);
  top.appendChild(seg);
  const area = pxEl('div', 'mmxjc__area');
  area.tabIndex = 0;
  area.setAttribute('role', 'slider');
  const cv = pxEl('canvas', 'mmxjc__cv');
  cv.setAttribute('aria-hidden', 'true');
  const NS = 'http://www.w3.org/2000/svg';
  const edge = document.createElementNS(NS, 'svg');
  edge.setAttribute('class', 'mmxjc__edge');
  edge.setAttribute('viewBox', '0 0 100 100');
  edge.setAttribute('preserveAspectRatio', 'none');
  edge.setAttribute('aria-hidden', 'true');
  const edgeP = document.createElementNS(NS, 'path');
  edge.appendChild(edgeP);
  const th = pxEl('span', 'mmxjc__th');
  const ax = pxEl('span', 'mmxjc__ax');
  ax.setAttribute('aria-hidden', 'true');
  area.append(cv, edge, th, ax);
  const row = pxEl('div', 'mmxjc__row');
  const sls = pxEl('div', 'mmxjc__sl');
  const track = (label: string, alpha = false) => {
    const t = pxEl('div', `mmxjc__tr${alpha ? ' is-alpha' : ''}`);
    t.tabIndex = 0;
    t.setAttribute('role', 'slider');
    t.setAttribute('aria-label', label);
    t.setAttribute('aria-valuemin', '0');
    const k = pxEl('span', 'mmxjc__k');
    t.append(pxEl('i'), k);
    return { t, k };
  };
  const hue = track('Hue'), alp = track('Alpha', true);
  hue.t.setAttribute('aria-valuemax', '360');
  alp.t.setAttribute('aria-valuemax', '100');
  sls.appendChild(hue.t);
  if (showA) sls.appendChild(alp.t);
  const pv = pxEl('div', 'mmxjc__pv');
  pv.setAttribute('aria-hidden', 'true');
  const pvOld = pxEl('i'), pvNew = pxEl('i');
  pv.append(pvOld, pvNew);
  row.append(sls, pv);
  const fr = pxEl('div', 'mmxjc__f');
  const inp = pxEl('input', 'mmxj-in');
  inp.type = 'text';
  inp.spellcheck = false;
  inp.autocomplete = 'off';
  inp.setAttribute('aria-label', 'Colour value');
  const icon = (d: string) => `<svg viewBox="0 0 16 16" aria-hidden="true">${d}</svg>`;
  const bDrop = pxEl('button', 'mmxj-btn'), bCopy = pxEl('button', 'mmxj-btn');
  bDrop.type = bCopy.type = 'button';
  bDrop.innerHTML = icon('<path d="M10.5 2.5l3 3-7.5 7.5H3v-3z"/><path d="M9 4l3 3"/>');
  bDrop.setAttribute('aria-label', 'Pick a colour from the screen');
  bCopy.innerHTML = icon('<rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"/>');
  bCopy.setAttribute('aria-label', 'Copy colour');
  fr.append(inp, bCopy);
  const canDrop = opts.eyedropper !== false && typeof window !== 'undefined' && 'EyeDropper' in window;
  if (canDrop) fr.appendChild(bDrop);
  const fw = pxEl('div', 'mmxjc__fmt');
  const fseg = pxEl('div', 'mmxj-seg');
  fseg.setAttribute('role', 'group');
  fseg.setAttribute('aria-label', 'Format');
  const fbs = (['hex', 'rgb', 'hsl', 'oklch'] as ColorFormat[]).map((f) => {
    const b = pxEl('button', '', f.toUpperCase());
    b.type = 'button';
    b.addEventListener('click', () => ((fmt = f), paint(false)));
    fseg.appendChild(b);
    return [f, b] as const;
  });
  fw.appendChild(fseg);
  const note = pxEl('p', 'mmxjc__note');
  note.setAttribute('aria-live', 'polite');
  root.append(top, area, row, fr, fw, note);
  host.appendChild(root);

  // ---- state: HSV (h, s, v) or OKLCH (l, c, h), plus alpha. The other model is derived.
  let hsv = { h: 0, s: 0, v: 0 }, lch: Oklch = { l: 0.5, c: 0.1, h: 0 }, a = 1;
  let rgb: Rgb = { r: 0, g: 0, b: 0, a: 1 };
  const syncFrom = (c: Rgb) => {
    rgb = { ...c };
    a = c.a;
    const h0 = pxToHsv(c);
    hsv = { h: h0.s > 0.001 && h0.v > 0.001 ? h0.h : hsv.h, s: h0.s, v: h0.v };
    const o = pxToOklch(c);
    lch = { l: o.l, c: o.c, h: o.c > 0.002 ? o.h : lch.h };
  };
  const fromModel = () => {
    rgb = mode === 'hsv' ? pxFromHsv(hsv.h, hsv.s, hsv.v, a) : pxGamut(lch, a);
  };
  const out = (f: ColorFormat = fmt) => (f === 'hex' ? pxHex(rgb) : f === 'rgb' ? pxRgbStr(rgb) : f === 'hsl' ? pxHslStr(rgb) : pxOklchStr(rgb));

  // ---- the OKLCH plane for one hue: lightness (top = 1) against chroma, with the gamut edge
  const ctx = cv.getContext('2d');
  let planeKey = '';
  // mid-tween (a colour gliding to the next) the plane is drawn at half size, a quarter of the work, and sharp again on
  // the last frame: it is a soft gradient under a separate SVG edge, so the difference does not show while it moves
  let quick = false;
  const drawPlane = () => {
    const cardCss = getComputedStyle(root).getPropertyValue('--mmxj-card').trim();
    const W = quick ? 56 : 112, H = quick ? 42 : 84;
    const key = `${Math.round(lch.h * 4)}|${cardCss}|${W}`;
    if (!ctx || key === planeKey) return;
    planeKey = key;
    if (cv.width !== W) (cv.width = W), (cv.height = H);
    const img = ctx.createImageData(W, H), d = img.data;
    const card = pxParse(cardCss) ?? { r: 0.1, g: 0.1, b: 0.12, a: 1 };
    let path = '';
    for (let y = 0; y < H; y++) {
      const L = 1 - (y + 0.5) / H, maxC = pxMaxChroma(L, lch.h);
      const ex = (maxC / CMAX) * 100;
      path += `${y ? 'L' : 'M'}${ex.toFixed(2)} ${(((y + 0.5) / H) * 100).toFixed(2)}`;
      // past the gamut every pixel of a row maps to the same colour (chroma lowered to the edge at this lightness and
      // hue, what pxGamut finds by bisection), so it is worked out once per row, not once per pixel: the plane redraws
      // on every frame of a hue change, and per pixel it cost ~90 ms a frame (2026-12-10, store covers)
      let edge: Rgb | null = null;
      for (let x = 0; x < W; x++) {
        const C = ((x + 0.5) / W) * CMAX;
        let c = pxFromOklch({ l: L, c: C, h: lch.h });
        let k = 0;
        if (!pxInGamut(c)) {
          // past the gamut: the nearest real colour, washed into the card so the edge reads
          c = edge ??= pxClip(pxFromOklch({ l: L, c: maxC, h: lch.h }));
          k = 0.72;
        }
        const i = (y * W + x) * 4;
        d[i] = Math.round((c.r * (1 - k) + card.r * k) * 255);
        d[i + 1] = Math.round((c.g * (1 - k) + card.g * k) * 255);
        d[i + 2] = Math.round((c.b * (1 - k) + card.b * k) * 255);
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    edgeP.setAttribute('d', path);
  };

  // ---- painting everything from the state
  let prevHex = '';
  const paint = (fromInput = false) => {
    root.classList.toggle('is-ok', mode === 'oklch');
    bHsv.setAttribute('aria-pressed', String(mode === 'hsv'));
    bOk.setAttribute('aria-pressed', String(mode === 'oklch'));
    fbs.forEach(([f, b]) => b.setAttribute('aria-pressed', String(f === fmt)));
    const solid = pxHex({ ...rgb, a: 1 });
    let x: number, y: number;
    if (mode === 'hsv') {
      root.style.setProperty('--mmxjc-hue', pxHex(pxFromHsv(hsv.h, 1, 1)));
      (x = hsv.s), (y = 1 - hsv.v);
      area.setAttribute('aria-label', 'Saturation and brightness');
      area.setAttribute('aria-valuetext', `Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`);
      hue.t.querySelector('i')!.style.setProperty('--g', 'linear-gradient(90deg,#f00,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00)');
      hue.k.style.setProperty('--k', pxHex(pxFromHsv(hsv.h, 1, 1)));
      ax.innerHTML = '';
    } else {
      drawPlane();
      const maxC = pxMaxChroma(lch.l, lch.h);
      (x = Math.min(lch.c, maxC) / CMAX), (y = 1 - lch.l);
      area.setAttribute('aria-label', 'Lightness and chroma');
      area.setAttribute('aria-valuetext', `Lightness ${Math.round(lch.l * 100)}%, chroma ${lch.c.toFixed(3)}`);
      // the hue track at this lightness, each stop at the most chroma the gamut allows (capped at the current chroma)
      const stops = Array.from({ length: 13 }, (_, i) => {
        const h = i * 30;
        return pxHex(pxGamut({ l: lch.l, c: Math.max(0.06, lch.c), h }));
      });
      hue.t.querySelector('i')!.style.setProperty('--g', `linear-gradient(90deg,${stops.join(',')})`);
      hue.k.style.setProperty('--k', pxHex(pxGamut({ l: lch.l, c: Math.max(0.06, lch.c), h: lch.h })));
      ax.innerHTML = `chroma <b>${lch.c.toFixed(3)}</b> of ${maxC.toFixed(3)} at L ${Math.round(lch.l * 100)}%`;
    }
    const W = area.clientWidth, H = area.clientHeight;
    th.style.transform = `translate3d(${(x * W).toFixed(1)}px,${(y * H).toFixed(1)}px,0)`;
    th.style.background = solid;
    const hh = mode === 'hsv' ? hsv.h : lch.h;
    hue.k.style.transform = `translate3d(${((hh / 360) * hue.t.clientWidth).toFixed(1)}px,-50%,0)`;
    hue.k.style.top = '50%';
    hue.k.style.marginTop = '0';
    hue.t.setAttribute('aria-valuenow', String(Math.round(hh)));
    alp.t.querySelector('i')!.style.setProperty('--g', `linear-gradient(90deg,${pxHex({ ...rgb, a: 0 })},${solid})`);
    alp.k.style.setProperty('--k', pxHex(rgb));
    alp.k.style.transform = `translate3d(${(a * alp.t.clientWidth).toFixed(1)}px,-50%,0)`;
    alp.k.style.top = '50%';
    alp.k.style.marginTop = '0';
    alp.t.setAttribute('aria-valuenow', String(Math.round(a * 100)));
    alp.t.setAttribute('aria-valuetext', `${Math.round(a * 100)}%`);
    pvNew.style.background = pxHex(rgb);
    pvOld.style.background = prevHex || pxHex(rgb);
    if (!fromInput) {
      inp.value = out();
      inp.removeAttribute('aria-invalid');
    }
    // in OKLCH, say when the asked-for chroma was more than this hue can show
    note.textContent = mode === 'oklch' && lch.c > pxMaxChroma(lch.l, lch.h) + 0.0005 ? `Past the sRGB gamut: shown at chroma ${pxMaxChroma(lch.l, lch.h).toFixed(3)}` : `WCAG contrast on white ${pxRatioStr(pxContrast(rgb, { r: 1, g: 1, b: 1, a: 1 }))}, on black ${pxRatioStr(pxContrast(rgb, { r: 0, g: 0, b: 0, a: 1 }))}`;
  };
  let emitT = 0;
  const emit = () => {
    clearTimeout(emitT);
    emitT = window.setTimeout(() => opts.onChange?.(out(), { ...rgb }), 0);
  };
  const changed = () => {
    fromModel();
    paint();
    emit();
  };

  // ---- pointer
  const stops: (() => void)[] = [];
  stops.push(
    pxDrag(area, (x, y) => {
      if (mode === 'hsv') (hsv.s = x), (hsv.v = 1 - y);
      else {
        lch.l = pxClamp(1 - y, 0, 1);
        // the thumb stops at the gamut edge, so what you see is what you get
        lch.c = Math.min(x * CMAX, pxMaxChroma(lch.l, lch.h));
      }
      changed();
    }),
  );
  stops.push(pxDrag(hue.t, (x) => (mode === 'hsv' ? (hsv.h = x * 360) : (lch.h = x * 360), changed())));
  stops.push(pxDrag(alp.t, (x) => ((a = Math.round(x * 100) / 100), changed())));
  const press = (fn: (e: KeyboardEvent, step: number) => boolean) => (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 1;
    if (fn(e, step)) (e.preventDefault(), changed());
  };
  area.addEventListener(
    'keydown',
    press((e, s) => {
      const dx = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, dy = e.key === 'ArrowUp' ? 1 : e.key === 'ArrowDown' ? -1 : 0;
      if (!dx && !dy) return false;
      if (mode === 'hsv') (hsv.s = pxClamp(hsv.s + (dx * s) / 100, 0, 1)), (hsv.v = pxClamp(hsv.v + (dy * s) / 100, 0, 1));
      else (lch.l = pxClamp(lch.l + (dy * s) / 100, 0, 1)), (lch.c = pxClamp(lch.c + dx * s * 0.002, 0, pxMaxChroma(lch.l, lch.h)));
      return true;
    }),
  );
  const keys1 = (set: (d: number) => void, big: number) =>
    press((e, s) => {
      const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : e.key === 'PageUp' ? big : e.key === 'PageDown' ? -big : 0;
      if (!d) return false;
      set(d * s);
      return true;
    });
  hue.t.addEventListener('keydown', keys1((d) => (mode === 'hsv' ? (hsv.h = (hsv.h + d + 360) % 360) : (lch.h = (lch.h + d + 360) % 360)), 10));
  alp.t.addEventListener('keydown', keys1((d) => (a = pxClamp(Math.round((a + d / 100) * 100) / 100, 0, 1)), 10));
  bHsv.addEventListener('click', () => ((mode = 'hsv'), syncFrom(rgb), paint()));
  bOk.addEventListener('click', () => ((mode = 'oklch'), syncFrom(rgb), (planeKey = ''), paint()));
  // typed values are parsed as you type; a value that does not parse is marked, never guessed
  inp.addEventListener('input', () => {
    const c = pxParse(inp.value);
    inp.setAttribute('aria-invalid', String(!c));
    if (!c) return;
    syncFrom(c);
    paint(true);
    emit();
  });
  inp.addEventListener('blur', () => paint());
  inp.addEventListener('keydown', (e) => e.key === 'Enter' && paint());
  bCopy.addEventListener('click', async () => {
    const ok = await pxCopy(out());
    note.textContent = ok ? `Copied ${out()}` : 'Copy failed';
  });
  bDrop.addEventListener('click', async () => {
    try {
      const ed = new (window as unknown as { EyeDropper: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper();
      const r = await ed.open();
      const c = pxParse(r.sRGBHex);
      if (c) (prevHex = pxHex(rgb)), syncFrom({ ...c, a }), paint(), emit();
    } catch {
      /* cancelled */
    }
  });
  // the "before" half of the preview keeps the colour from when you started dragging
  const markPrev = () => (prevHex = pxHex(rgb));
  [area, hue.t, alp.t].forEach((el) => el.addEventListener('pointerdown', markPrev));
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => paint(document.activeElement === inp)) : null;
  ro?.observe(area);

  // ---- showcase: glide between colours in OKLCH, switching the model now and then
  const tour = ['#2f7fd8', '#e0567a', '#18a36b', '#f2b134', '#703b9b', '#0f8f93'];
  let tw: { from: Oklch; to: Oklch; fa: number; ta: number; t: number } | null = null;
  const loop = pxLoop(root, (dt) => {
    if (!tw) return false;
    tw.t = Math.min(1, tw.t + dt / 0.9);
    const e = 1 - (1 - tw.t) ** 3;
    let dh = tw.to.h - tw.from.h;
    if (dh > 180) dh -= 360;
    if (dh < -180) dh += 360;
    const o = { l: tw.from.l + (tw.to.l - tw.from.l) * e, c: tw.from.c + (tw.to.c - tw.from.c) * e, h: (tw.from.h + dh * e + 360) % 360 };
    const c = pxGamut(o, tw.fa + (tw.ta - tw.fa) * e);
    syncFrom(c);
    if (mode === 'oklch') lch = { ...o };
    quick = tw.t < 1;
    paint();
    quick = false;
    if (tw.t >= 1) tw = null;
    return !!tw;
  });
  const stopAuto = pxAutoplay(root, opts.autoplay, (n) => {
    if (n % 3 === 2) {
      mode = mode === 'hsv' ? 'oklch' : 'hsv';
      syncFrom(rgb);
      planeKey = '';
    }
    const to = pxParse(tour[n % tour.length]!)!;
    if (reduced) return syncFrom(to), paint();
    prevHex = pxHex(rgb);
    tw = { from: pxToOklch(rgb), to: pxToOklch(to), fa: a, ta: 1, t: 0 };
    loop.kick();
  });

  syncFrom(pxParse(opts.value ?? '#703b9b') ?? { r: 0.44, g: 0.23, b: 0.61, a: 1 });
  prevHex = pxHex(rgb);
  paint();

  return {
    setValue(css) {
      const c = pxParse(css);
      if (c) (syncFrom(c), paint());
    },
    value: (f) => out(f ?? fmt),
    destroy() {
      stopAuto();
      loop.stop();
      ro?.disconnect();
      stops.forEach((s) => s());
      clearTimeout(emitT);
      root.remove();
    },
  };
}


/** Recolor: Pigment components read --pigment-accent / --pigment-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--pigment-accent': accent, '--pigment-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#ffffff' : '#ffffff';
}
