/*!
 * Menu Icon · Motionmart · Fidget pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Menu ↔ close as three rigid bars on springs, not a path tween. The outer bars first slide together, and only
 * once they meet do they swing into a cross; the middle bar is knocked out sideways by them and slides back in on
 * the way home. Framework-free: the React, Vue and HTML exports all wrap this one file. No dependencies.
 */

export interface MenuIconOptions {
  /** Shows the close cross. Default false (menu). */
  open?: boolean;
  disabled?: boolean;
  /** Accessible names for both states. */
  labels?: { open: string; close: string };
  /** Scale factor. 1 = 56 px button. */
  size?: number;
  onChange?: (open: boolean) => void;
  /** Showcase mode: toggles itself every N ms while visible. */
  autoplay?: number | false;
}
export interface MenuIcon {
  readonly open: boolean;
  setOpen(open: boolean, silent?: boolean): void;
  destroy(): void;
}

// ---- Fidget kit (one small physics engine for icons: springs, pendulums, gravity; SVG drawing) ----
const FIDGET_CSS = `
.mmfx,.mmfx *,.mmfx *::before,.mmfx *::after{box-sizing:border-box}
.mmfx{--mmfx-a:var(--fidget-accent,#ece03c);--mmfx-ink:var(--fidget-ink,#262300);--mmfx-tx:#f1f1f3;--mmfx-bg:rgb(255 255 255/.06);--mmfx-bgh:rgb(255 255 255/.1);--mmfx-rim:rgb(255 255 255/.1);
position:relative;display:inline-block;vertical-align:middle;-webkit-tap-highlight-color:transparent;font:500 13px/1.2 var(--mm-font-body,system-ui,sans-serif);color:var(--mmfx-tx)}
:where([data-theme=light]) .mmfx,.mmfx.mmfx--light{--mmfx-tx:#17171c;--mmfx-bg:rgb(20 20 30/.05);--mmfx-bgh:rgb(20 20 30/.09);--mmfx-rim:rgb(20 20 30/.12)}
:where(.mmfx) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer}
.mmfx > .mmfx__b{position:relative;display:grid;place-items:center;border-radius:28%;background:var(--mmfx-bg);box-shadow:inset 0 0 0 1px var(--mmfx-rim);transition:background-color .2s,transform .18s cubic-bezier(.3,.7,.4,1);touch-action:manipulation}
@media (hover:hover){.mmfx > .mmfx__b:hover{background:var(--mmfx-bgh)}}
.mmfx > .mmfx__b:active{transform:scale(.93)}
.mmfx > .mmfx__b[aria-disabled=true]{opacity:.45;cursor:not-allowed}
.mmfx > .mmfx__b:focus-visible{outline:2px solid var(--mmfx-tx);outline-offset:3px}
.mmfx .mmfx__i{display:block;overflow:visible;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mmfx .mmfx__i .mmfx-fill{fill:var(--mmfx-a);stroke:none}
.mmfx .mmfx__i .mmfx-solid{fill:currentColor}
.mmfx .mmfx__i .mmfx-acc{stroke:var(--mmfx-a)}
:where([data-theme=light]) .mmfx .mmfx__i .mmfx-acc,.mmfx.mmfx--light .mmfx__i .mmfx-acc{stroke:color-mix(in srgb,var(--mmfx-a) 62%,#000)}
.mmfx-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
export function fidgetInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmfx-css')) return;
  const s = document.createElement('style');
  s.id = 'mmfx-css';
  s.textContent = FIDGET_CSS;
  document.head.appendChild(s);
}
export const fxReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** A damped spring: x moves toward `to` with stiffness k and damping c. */
export interface FxS {
  x: number;
  v: number;
  to: number;
  k: number;
  c: number;
}
export const fxS = (x: number, k = 170, c = 13): FxS => ({ x, v: 0, to: x, k, c });
export function fxStep(s: FxS, h: number) {
  s.v += (-(s.x - s.to) * s.k - s.v * s.c) * h;
  s.x += s.v * h;
}
export const fxBusy = (...ss: FxS[]) => ss.some((s) => Math.abs(s.x - s.to) > 1e-3 || Math.abs(s.v) > 1e-2);
export const fxSnap = (...ss: FxS[]) => ss.forEach((s) => ((s.x = s.to), (s.v = 0)));
/** A pendulum hanging from a pivot: angle a (rad), angular speed w, g = gravity / length, c = damping. */
export interface FxP {
  a: number;
  w: number;
  g: number;
  c: number;
}
export function fxPend(p: FxP, h: number, torque = 0) {
  p.w += (-p.g * Math.sin(p.a) - p.c * p.w + torque) * h;
  p.a += p.w * h;
}
/** Runs fixed 1/240 s physics steps across a frame of `dt` seconds, so fast motion never tunnels. */
export function fxSub(dt: number, f: (h: number) => void) {
  for (let t = 0; t < dt - 1e-6; t += 1 / 240) f(Math.min(1 / 240, dt - t));
}
export const fxClamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const r3 = (n: number) => Math.round(n * 1000) / 1000;
/** Creates an SVG element with attributes and appends it to `parent`. */
export function fxSvg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, parent?: Element): SVGElementTagNameMap[K] {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const k in attrs) el.setAttribute(k, String(attrs[k]));
  parent?.appendChild(el);
  return el;
}
/** Sets a part's transform: move by (x, y), then rotate (degrees) and scale about (ox, oy). */
export function fxT(el: Element, o: { x?: number; y?: number; r?: number; s?: number; sx?: number; sy?: number; ox?: number; oy?: number }) {
  const ox = o.ox ?? 12, oy = o.oy ?? 12;
  el.setAttribute('transform', `translate(${r3((o.x ?? 0) + ox)} ${r3((o.y ?? 0) + oy)}) rotate(${r3(o.r ?? 0)}) scale(${r3(o.sx ?? o.s ?? 1)} ${r3(o.sy ?? o.s ?? 1)}) translate(${-ox} ${-oy})`);
}
/** Builds the icon button: a 24-unit SVG inside a rounded button, plus a polite live region. */
export function fxMount(host: HTMLElement, cls: string, label: string, size = 1) {
  fidgetInjectCss();
  const wrap = document.createElement('span');
  wrap.className = `mmfx ${cls}`;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mmfx__b';
  btn.setAttribute('aria-label', label);
  btn.style.width = btn.style.height = `${56 * size}px`;
  const svg = fxSvg('svg', { class: 'mmfx__i', viewBox: '0 0 24 24', width: 28 * size, height: 28 * size, 'aria-hidden': 'true', focusable: 'false' }, btn);
  const live = document.createElement('span');
  live.className = 'mmfx-sr';
  live.setAttribute('aria-live', 'polite');
  wrap.append(btn, live);
  host.appendChild(wrap);
  return {
    wrap,
    btn,
    svg,
    say(msg: string) {
      live.textContent = '';
      window.setTimeout(() => (live.textContent = msg), 60);
    },
  };
}
/** A frame loop that sleeps: `frame` returns true while anything still moves; `kick()` wakes it. Pauses off-screen. */
export function fxLoop(el: Element, frame: (dt: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    raf = seen && frame(dt) ? requestAnimationFrame(tick) : 0;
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
/** Calls `fn` every `ms` while the icon is on screen (showcase mode). Never moves focus. */
export function fxAutoplay(el: Element, ms: number | false | undefined, fn: () => void) {
  if (!ms) return () => {};
  let seen = true;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const t = window.setInterval(() => seen && fn(), ms);
  return () => (clearInterval(t), io?.disconnect());
}
// ---- end Fidget kit ----
export function createMenuIcon(host: HTMLElement, opts: MenuIconOptions = {}): MenuIcon {
  const labels = opts.labels ?? { open: 'Open menu', close: 'Close menu' };
  let open = !!opts.open, disabled = !!opts.disabled;
  const { wrap, btn, svg } = fxMount(host, 'mmfxm', open ? labels.close : labels.open, opts.size);
  const bar = () => fxSvg('line', { x1: 4, y1: 12, x2: 20, y2: 12 }, svg);
  const top = bar(), mid = bar(), bot = bar();
  // outer bars: vertical offset, then rotation once they meet; the middle bar slides out to the right
  const ty = fxS(open ? 0 : -6, 260, 20), by = fxS(open ? 0 : 6, 230, 18);
  const tr = fxS(open ? 45 : 0, 210, 13), br = fxS(open ? -45 : 0, 190, 12);
  const mx = fxS(open ? 15 : 0, 170, 11);
  const draw = () => {
    fxT(top, { y: ty.x, r: tr.x });
    fxT(bot, { y: by.x, r: br.x });
    fxT(mid, { x: mx.x, sx: 1 - fxClamp(mx.x / 30, 0, 0.5) });
    mid.setAttribute('opacity', String(fxClamp(1 - (mx.x - 3) / 9)));
  };
  const all = [ty, by, tr, br, mx];
  const loop = fxLoop(wrap, (dt) => {
    fxSub(dt, (h) => {
      // sequencing comes from the physics state, so an interrupted toggle always reverses cleanly
      if (open) {
        ty.to = by.to = 0;
        mx.to = Math.abs(ty.x) < 3 ? 15 : 0;
        tr.to = Math.abs(ty.x) < 1.2 ? 45 : 0;
        br.to = Math.abs(by.x) < 1.2 ? -45 : 0;
      } else {
        tr.to = br.to = mx.to = 0;
        ty.to = Math.abs(tr.x) < 8 ? -6 : 0;
        by.to = Math.abs(br.x) < 8 ? 6 : 0;
      }
      all.forEach((s) => fxStep(s, h));
    });
    draw();
    return fxBusy(...all) || (open ? tr.to !== 45 || br.to !== -45 : ty.to !== -6 || by.to !== 6);
  });
  const sync = () => {
    btn.setAttribute('aria-label', open ? labels.close : labels.open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-disabled', String(disabled));
  };
  const apply = (v: boolean, silent: boolean) => {
    if (v === open) return;
    open = v;
    sync();
    if (fxReduced()) {
      ty.to = open ? 0 : -6;
      by.to = open ? 0 : 6;
      tr.to = open ? 45 : 0;
      br.to = open ? -45 : 0;
      mx.to = open ? 15 : 0;
      fxSnap(...all);
      draw();
    } else loop.kick();
    if (!silent) opts.onChange?.(open);
  };
  btn.addEventListener('click', () => !disabled && apply(!open, false));
  const stopAuto = fxAutoplay(wrap, opts.autoplay, () => !disabled && apply(!open, true));
  sync();
  draw();
  return {
    get open() {
      return open;
    },
    setOpen: (v, silent = true) => apply(v, silent),
    destroy() {
      stopAuto();
      loop.stop();
      wrap.remove();
    },
  };
}


/** Recolor: Fidget components read --fidget-accent / --fidget-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--fidget-accent': accent, '--fidget-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#262300';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#262300' : '#ffffff';
}
