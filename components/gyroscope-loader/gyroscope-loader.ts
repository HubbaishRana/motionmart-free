/*!
 * Gyroscope Loader · Motionmart · Interlude pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A toy gyroscope balanced on the tip of a steel tower. The rotor spins inside its cage while the whole
 * gyroscope leans and precesses around the tower with a slight nod (nutation), its shadow sweeping round
 * the floor. Every ring is a true 3D circle, drawn back to front. complete() slows the rotor and stands
 * the gyroscope upright. Framework-free: the React, Vue and HTML exports all wrap this one file.
 */

export type GyroscopeLoaderOptions = ItLoaderOptions & {
  /** Lean while precessing, in degrees (0–35). Default 24. */
  lean?: number;
};
export type GyroscopeLoader = ItLoader;

// ---- Interlude kit (one loader engine: a lit canvas stage, a status caption, a done transition, showcase autoplay and a reduced-motion still) ----
const itKitCss = `
.mmit,.mmit *,.mmit *::before,.mmit *::after{box-sizing:border-box}
.mmit{--mmit-a:var(--interlude-accent,#e0c306);--mmit-ink:var(--interlude-ink,#241d00);--mmit-at:var(--mmit-a);--mmit-tx:#f1f1f3;--mmit-soft:rgb(241 241 243/.62);--mmit-line:rgb(255 255 255/.13);--mmit-surf:#1b1b1f;--mmit-surf2:#26262b;--mmit-sh:0 1px 2px rgb(0 0 0/.4),0 8px 24px -8px rgb(0 0 0/.6);
position:relative;display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmit-tx);text-wrap:pretty}
.mmit.mmit--light{--mmit-at:color-mix(in srgb,var(--mmit-a) 68%,#000);--mmit-tx:#1c1c21;--mmit-soft:rgb(28 28 33/.62);--mmit-line:rgb(20 20 30/.13);--mmit-surf:#ffffff;--mmit-surf2:#f1f1f4;--mmit-sh:0 1px 2px rgb(20 20 30/.08),0 8px 24px -10px rgb(20 20 30/.22)}
:where(.mmit) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmit) input,:where(.mmit) textarea,:where(.mmit) select{font:inherit;color:inherit}
.mmit canvas{display:block}
.mmit :focus-visible{outline:2px solid var(--mmit-at);outline-offset:3px}
.mmit [hidden]{display:none!important}
.mmit-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmit-num{font-family:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;font-variant-numeric:tabular-nums}
.mmit{gap:8px}
.mmit-cap{display:inline-flex;align-items:center;gap:6px;min-height:18px;font-size:13px;color:var(--mmit-soft);transition:color .3s}
.mmit-cap > svg{width:13px;height:13px;flex:none;stroke:var(--mmit-at);opacity:0;transform:scale(.5);transition:opacity .25s,transform .45s cubic-bezier(.3,1.7,.5,1)}
.mmit-cap.is-done{color:var(--mmit-tx)}
.mmit-cap.is-done > svg{opacity:1;transform:none}
`;
/** Injects the kit CSS once per page. */
export function itKit() {
  if (typeof document === 'undefined' || document.getElementById('mmit-css')) return;
  const s = document.createElement('style');
  s.id = 'mmit-css';
  s.textContent = itKitCss;
  document.head.appendChild(s);
}
/** Injects one item's CSS once per page. */
export function itCss(id: string, css: string) {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const s = document.createElement('style');
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
export const itReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Seeded random: the same control always starts the same way. */
export function itRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s = (s ^ (s >>> 16)) >>> 0) / 4294967296));
}
export function itEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}
export type itRGB = [number, number, number];
/** Light or dark: the `dark` option wins, then the nearest data-theme, then the page colour behind the component. */
export function itIsLight(el: Element, dark?: boolean): boolean {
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
export function itTheme(root: HTMLElement, dark: boolean | undefined, on: () => void) {
  const apply = () => {
    root.classList.toggle('mmit--light', itIsLight(root, dark));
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
export function itRgb(el: Element, css: string): itRGB {
  const probe = document.createElement('i');
  probe.style.cssText = `position:absolute;width:0;height:0;color:${css}`;
  el.appendChild(probe);
  const m = /(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(getComputedStyle(probe).color);
  probe.remove();
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [128, 128, 128];
}
/** rgb() string; k < 1 darkens, k > 1 mixes toward white. */
export function itCol(c: itRGB, a = 1, k = 1) {
  const f = (v: number) => Math.round(k <= 1 ? v * k : v + (255 - v) * Math.min(1, k - 1));
  return `rgb(${f(c[0])} ${f(c[1])} ${f(c[2])} / ${a})`;
}
export const itMix = (a: itRGB, b: itRGB, t: number): itRGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const itClamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const itEase = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
/** One spring step: moves s toward target. k stiffness, c damping. */
export function itSpring(s: { x: number; v: number }, target: number, dt: number, k = 170, c = 18) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-(s.x - target) * k - s.v * c) * h;
    s.x += s.v * h;
  }
  return Math.abs(s.x - target) > 0.001 || Math.abs(s.v) > 0.001;
}
/** A frame loop that sleeps: `frame` returns true while anything still moves; kick() wakes it. Pauses off-screen. */
export function itLoop(el: Element, frame: (dt: number, now: number) => boolean) {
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
export function itAuto(el: HTMLElement, ms: number | false | undefined, fn: (n: number) => void) {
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
export function itCanvas(w: number, h: number) {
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
export function itXY(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect(), k = r.width / ((el as HTMLElement).offsetWidth || r.width) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
/** Soft contact shadow on the surface below an object. */
export function itShadow(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, a: number) {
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
export function itBall(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c: itRGB, gloss = 1) {
  const g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02);
  g.addColorStop(0, itCol(c, 1, 1 + 0.75 * gloss));
  g.addColorStop(0.22, itCol(c, 1, 1.12));
  g.addColorStop(0.7, itCol(c, 1, 0.78));
  g.addColorStop(1, itCol(c, 1, 0.42));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}
/** A brushed-metal gradient across a bar from (x0, y0) to (x1, y1). */
export function itMetal(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, c: itRGB) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, itCol(c, 1, 0.62));
  g.addColorStop(0.3, itCol(c, 1, 1.35));
  g.addColorStop(0.5, itCol(c, 1, 1.05));
  g.addColorStop(1, itCol(c, 1, 0.5));
  return g;
}
/**
 * Recolor: every Interlude component reads --interlude-accent / --interlude-ink, so set them on the component or any parent
 * (even :root). accentStyle('#4a7dff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--interlude-accent': accent, '--interlude-ink': itInk(accent) };
}
export function itInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#241d00';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#241d00' : '#ffffff';
}
/** What a loader draws from: time, how far the done transition is, and the page's light. */
export interface ItScene {
  /** Motion time in seconds (scaled by `speed`). */
  t: number;
  dt: number;
  /** Done transition, eased 0 → 1 over about a second. */
  k: number;
  done: boolean;
  light: boolean;
  /** Pack accent as RGB. */
  A: itRGB;
  /** Text colour of the page as RGB (strings, ticks, outlines). */
  fg: itRGB;
  /** Contact-shadow strength for this theme. */
  shadow: number;
  /** True when drawing a single reduced-motion still. */
  still: boolean;
}
export interface ItLoaderOptions {
  /** Scale factor (1 = the design size). */
  size?: number;
  /** Caption and accessible text while loading. Default "Loading". */
  label?: string;
  /** Caption once complete() is called. Default "Done". */
  doneLabel?: string;
  /** Show the caption under the loader (it stays for screen readers when hidden). Default true. */
  caption?: boolean;
  /** Motion speed multiplier. Default 1. */
  speed?: number;
  /** Force dark (true) or light (false); by default it follows the page. */
  dark?: boolean;
  /** Showcase mode: alternates loading and done every N ms while visible. */
  autoplay?: number | false;
  onDone?: () => void;
}
export interface ItLoader {
  readonly isDone: boolean;
  /** Settle the mechanism and show the done caption. */
  complete(): void;
  /** Start loading again. */
  reset(): void;
  destroy(): void;
}
/** Builds a loader: `draw` paints one frame of the mechanism from the scene (w × h design px). */
export function itLoader(host: HTMLElement, opts: ItLoaderOptions, cls: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D, s: ItScene) => void, stillT = 1.3, onReset?: () => void): ItLoader {
  itKit();
  const size = opts.size ?? 1;
  const root = itEl('div', `mmit ${cls}`);
  root.setAttribute('role', 'status');
  root.setAttribute('aria-live', 'polite');
  const { c, ctx } = itCanvas(w * size, h * size);
  c.setAttribute('aria-hidden', 'true');
  const cap = itEl('span', 'mmit-cap', '<svg viewBox="0 0 16 16" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg><span></span>');
  const capText = cap.lastElementChild as HTMLElement;
  if (opts.caption === false) cap.classList.add('mmit-sr');
  root.append(c, cap);
  host.appendChild(root);
  const reduced = itReduced();
  const s: ItScene = { t: reduced ? stillT : 0, dt: 0, k: 0, done: false, light: false, A: [224, 195, 6], fg: [241, 241, 243], shadow: 0.5, still: reduced };
  let p = 0, idle = 0, acc = 0;
  const label = () => {
    capText.textContent = s.done ? (opts.doneLabel ?? 'Done') : (opts.label ?? 'Loading');
    cap.classList.toggle('is-done', s.done);
    root.setAttribute('aria-busy', String(!s.done));
  };
  const paint = () => {
    ctx.clearRect(0, 0, w * size, h * size);
    ctx.save();
    ctx.scale(size, size);
    draw(ctx, s);
    ctx.restore();
  };
  const readTheme = () => {
    s.light = root.classList.contains('mmit--light');
    s.A = itRgb(root, 'var(--mmit-a)');
    s.fg = s.light ? [28, 28, 33] : [236, 236, 240];
    s.shadow = s.light ? 0.24 : 0.55;
  };
  const stopTheme = itTheme(root, opts.dark, () => (readTheme(), reduced && paint()));
  const loop = itLoop(root, (dt) => {
    s.dt = dt * (opts.speed ?? 1);
    s.t += s.dt;
    p = itClamp(p + (s.done ? dt : -dt) / 1.1);
    s.k = itEase(p);
    if ((acc += dt) > 1) (acc = 0), (s.A = itRgb(root, 'var(--mmit-a)'));
    paint();
    idle = s.done && p >= 1 ? idle + dt : 0;
    return idle < 3;
  });
  const api: ItLoader = {
    get isDone() {
      return s.done;
    },
    complete() {
      if (s.done) return;
      s.done = true;
      label();
      if (reduced) (p = 1), (s.k = 1), paint();
      else loop.kick();
      opts.onDone?.();
    },
    reset() {
      if (!s.done) return;
      s.done = false;
      idle = 0;
      onReset?.();
      label();
      if (reduced) (p = 0), (s.k = 0), paint();
      else loop.kick();
    },
    destroy() {
      stopAuto();
      loop.stop();
      stopTheme();
      root.remove();
    },
  };
  const stopAuto = itAuto(root, opts.autoplay, () => (s.done ? api.reset() : api.complete()));
  label();
  readTheme();
  paint();
  if (!reduced) loop.kick();
  else loop.stop();
  return api;
}
/** 3D point: x right, y down, z away from the viewer. */
export type ItV = [number, number, number];
export const itRx = (p: ItV, a: number): ItV => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[1] * Math.sin(a) + p[2] * Math.cos(a)];
export const itRy = (p: ItV, a: number): ItV => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], -p[0] * Math.sin(a) + p[2] * Math.cos(a)];
export const itRz = (p: ItV, a: number): ItV => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a), p[2]];
/** Rotates p about a unit axis by angle a (Rodrigues). */
export function itRaxis(p: ItV, u: ItV, a: number): ItV {
  const c = Math.cos(a), s = Math.sin(a), d = (p[0] * u[0] + p[1] * u[1] + p[2] * u[2]) * (1 - c);
  return [p[0] * c + (u[1] * p[2] - u[2] * p[1]) * s + u[0] * d, p[1] * c + (u[2] * p[0] - u[0] * p[2]) * s + u[1] * d, p[2] * c + (u[0] * p[1] - u[1] * p[0]) * s + u[2] * d];
}
/** Perspective camera: yaw about y, then pitch about x, then project around (cx, cy). Returns [x, y, depth, scale]. */
export function itCam(cx: number, cy: number, yaw: number, pitch: number, dist = 420) {
  return (p: ItV): [number, number, number, number] => {
    const q = itRx(itRy(p, yaw), pitch), f = dist / (dist + q[2]);
    return [cx + q[0] * f, cy + q[1] * f, q[2], f];
  };
}
/** Steel and wood tones for this theme. */
export const itSteel = (s: ItScene): itRGB => (s.light ? [150, 154, 162] : [128, 132, 142]);
export const itWood = (): itRGB => [112, 66, 38];
// ---- end Interlude kit ----
export function createGyroscopeLoader(host: HTMLElement, opts: GyroscopeLoaderOptions = {}): GyroscopeLoader {
  const lean = (itClamp(opts.lean ?? 24, 0, 35) * Math.PI) / 180;
  const R = 32, RR = 25, FLOOR = 56;
  const cam = itCam(85, 98, 0, 0.3, 480);
  let spin = 0;
  return itLoader(host, opts, 'mmitgy', 170, 170, (ctx, s) => {
    spin += s.dt * 22 * (1 - 0.85 * s.k);
    const tilt = lean * (1 - s.k) + 0.035 * Math.sin(s.t * 7.5) * (1 - s.k);
    const phi = s.t * 1.5;
    const steel = itSteel(s);
    // local frame: tip at the origin, axis up (-y); lean about z, then precess about the vertical
    const W = (p: ItV): ItV => itRy(itRz(p, tilt), phi);
    const C = W([0, -R, 0]);
    // floor shadow follows the gyroscope round the tower
    const sh = cam([C[0], FLOOR, C[2]]);
    itShadow(ctx, sh[0], sh[1], R * 1.15 * sh[3], R * 0.34 * sh[3], s.shadow * 0.85);
    const base = cam([0, FLOOR, 0]);
    itShadow(ctx, base[0], base[1], 18, 5, s.shadow);
    // tower
    const top = cam([0, 0, 0]);
    ctx.fillStyle = itMetal(ctx, base[0] - 10, 0, base[0] + 10, 0, steel);
    ctx.beginPath();
    ctx.moveTo(top[0] - 2.2, top[1] + 2);
    ctx.lineTo(top[0] + 2.2, top[1] + 2);
    ctx.lineTo(base[0] + 7, base[1] - 7);
    ctx.lineTo(base[0] + 14, base[1] - 1);
    ctx.lineTo(base[0] - 14, base[1] - 1);
    ctx.lineTo(base[0] - 7, base[1] - 7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = itCol(steel, 1, 0.5);
    ctx.beginPath();
    ctx.ellipse(base[0], base[1] - 1, 14, 3, 0, 0, Math.PI);
    ctx.fill();
    // every ring split into segments with depth, then drawn far to near
    type Seg = { z: number; draw: () => void };
    const segs: Seg[] = [];
    const ring = (pt: (a: number) => ItV, wdt: number, col: (a: number, z: number) => string, N = 56) => {
      for (let i = 0; i < N; i++) {
        const a0 = (i / N) * Math.PI * 2, a1 = ((i + 1) / N) * Math.PI * 2;
        const p = cam(W(pt(a0))), q = cam(W(pt(a1)));
        const z = (p[2] + q[2]) / 2;
        segs.push({
          z,
          draw: () => {
            ctx.strokeStyle = col(a0, z);
            ctx.lineWidth = wdt * p[3];
            ctx.beginPath();
            ctx.moveTo(p[0], p[1]);
            ctx.lineTo(q[0], q[1]);
            ctx.stroke();
          },
        });
      }
    };
    const shade = (z: number) => 1.18 - itClamp((z + R) / (2 * R), 0, 1) * 0.55;
    const cage = (_a: number, z: number) => itCol(steel, 1, shade(z));
    ring((a) => [R * Math.cos(a), -R + R * Math.sin(a), 0], 2.4, cage);
    ring((a) => [0, -R + R * Math.sin(a), R * Math.cos(a)], 2.4, cage);
    ring((a) => [R * Math.cos(a), -R, R * Math.sin(a)], 3, cage);
    // rotor rim: the highlight stays with the light while the rotor turns under it
    ring((a) => [RR * Math.cos(a), -R, RR * Math.sin(a)], 4.2, (a, z) => itCol(s.A, 1, shade(z) * (0.85 + 0.35 * Math.max(0, Math.cos(a - 2.4)))));
    // spokes with a little motion blur
    for (let k = 0; k < 3; k++) {
      for (let b = 0; b < 3; b++) {
        const ang = spin + (k * Math.PI * 2) / 3 - b * 0.09;
        const p = cam(W([0, -R, 0])), q = cam(W([RR * Math.cos(ang), -R, RR * Math.sin(ang)]));
        segs.push({
          z: (p[2] + q[2]) / 2 + 0.01,
          draw: () => {
            ctx.strokeStyle = itCol(s.A, b ? 0.22 : 0.9, 0.7);
            ctx.lineWidth = 2.2 * p[3];
            ctx.beginPath();
            ctx.moveTo(p[0], p[1]);
            ctx.lineTo(q[0], q[1]);
            ctx.stroke();
          },
        });
      }
    }
    // rotor disc as one translucent face at its centre depth
    const disc = Array.from({ length: 40 }, (_, i) => cam(W([RR * Math.cos((i / 40) * Math.PI * 2), -R, RR * Math.sin((i / 40) * Math.PI * 2)])));
    segs.push({
      z: cam(C)[2] + 0.02,
      draw: () => {
        ctx.fillStyle = itCol(s.A, s.light ? 0.2 : 0.16, 0.8);
        ctx.beginPath();
        disc.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.fill();
      },
    });
    // axle from the tip to the top knob
    for (let i = 0; i < 8; i++) {
      const p = cam(W([0, (-i * (2 * R + 12)) / 8, 0])), q = cam(W([0, (-(i + 1) * (2 * R + 12)) / 8, 0]));
      segs.push({
        z: (p[2] + q[2]) / 2,
        draw: () => {
          ctx.strokeStyle = itCol(steel, 1, 1.15);
          ctx.lineWidth = 2.6 * p[3];
          ctx.beginPath();
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(q[0], q[1]);
          ctx.stroke();
        },
      });
    }
    ctx.lineCap = 'round';
    segs.sort((a, b) => b.z - a.z).forEach((g) => g.draw());
    const knob = cam(W([0, -2 * R - 12, 0]));
    itBall(ctx, knob[0], knob[1], 3.6 * knob[3], steel);
  });
}
