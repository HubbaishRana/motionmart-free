/*!
 * Odometer · Motionmart · Odo pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A mechanical odometer. Each digit is a wheel you can see curve away in its window, and the wheels carry like
 * gears: a wheel only turns while every wheel to its right rolls from 9 to 0. Small changes tick over; a big jump
 * spins the low wheels into a blur and the whole row settles with a little overshoot. The tenths wheel is the
 * pack colour.
 * Framework-free: the React, Vue and HTML exports all wrap this one file. No dependencies.
 */

export interface OdoMeterOptions extends OdBaseOptions {
  /** Distance. Default 48213.6. */
  value?: number;
  /** Unit after the wheels. Default "km". */
  unit?: string;
  /** Label over the window. Default "Total". */
  label?: string;
  /** Whole wheels (tenths wheel extra). Default 5. */
  digits?: number;
}
export interface OdoMeter {
  readonly value: number;
  setValue(value: number): void;
  destroy(): void;
}

const CSS = `
.mmodo__body{display:inline-flex;flex-direction:column;gap:8px;padding:14px 16px 12px;border-radius:16px;background:linear-gradient(180deg,#26272c,#17181b);box-shadow:inset 0 1px 0 rgb(255 255 255/.08),0 14px 30px -14px rgb(0 0 0/.7)}
.mmod--light .mmodo__body{background:linear-gradient(180deg,#f7f7f9,#e4e5e9);box-shadow:inset 0 1px 0 #fff,0 0 0 1px rgb(20 20 30/.08),0 14px 30px -16px rgb(30 30 50/.35)}
.mmodo__lb{display:flex;justify-content:space-between;font-size:11.5px;color:rgb(236 236 240/.55)}
.mmod--light .mmodo__lb{color:rgb(22 22 27/.55)}
.mmodo__row{display:flex;align-items:center;gap:10px}
.mmodo__win{position:relative;display:inline-flex;gap:2px;padding:4px;border-radius:8px;background:#0a0a0c;box-shadow:0 0 0 2px #8e939b,0 0 0 3px #3c3f45,inset 0 2px 6px rgb(0 0 0/.9);font:500 34px/1 "SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,sans-serif;font-variant-numeric:tabular-nums}
.mmodo__win::after{content:"";position:absolute;inset:4px;border-radius:5px;pointer-events:none;background:linear-gradient(170deg,rgb(255 255 255/.16),transparent 38%)}
.mmodo .mmod-w{width:.72em;height:1.3em;border-radius:3px;background:linear-gradient(90deg,#141416,#26272b 50%,#141416);color:#f1f1f3}
.mmodo .mmod-w.mmodo__t{background:linear-gradient(90deg,color-mix(in srgb,var(--mmod-a) 70%,#000),var(--mmod-a) 50%,color-mix(in srgb,var(--mmod-a) 70%,#000));color:var(--mmod-ink)}
.mmodo__u{font-size:15px;color:rgb(236 236 240/.7)}
.mmod--light .mmodo__u{color:rgb(22 22 27/.7)}
`;

// ---- Odo kit (base: page theme, springs, sleeping frame loop, autoplay that yields to people, recolour) ----
const Od_CSS = `
.mmod,.mmod *,.mmod *::before,.mmod *::after{box-sizing:border-box}
.mmod{--mmod-a:var(--odo-accent,#a21c8e);--mmod-ink:var(--odo-ink,#22041d);
--mmod-bg:#1b1c20;--mmod-bg2:#24252b;--mmod-line:rgb(255 255 255/.1);--mmod-tx:#f1f1f3;--mmod-soft:rgb(241 241 243/.6);
--mmod-sh:rgb(0 0 0/.5);--mmod-hi:rgb(255 255 255/.07);
position:relative;display:inline-block;vertical-align:middle;-webkit-tap-highlight-color:transparent;
font:500 14px/1.25 var(--mm-font-body,system-ui,sans-serif);color:var(--mmod-tx);text-wrap:pretty}
.mmod.mmod--light{--mmod-bg:#f4f4f6;--mmod-bg2:#ffffff;--mmod-line:rgb(20 20 30/.12);--mmod-tx:#16161b;--mmod-soft:rgb(22 22 27/.6);
--mmod-sh:rgb(30 30 50/.2);--mmod-hi:rgb(255 255 255/.85)}
:where(.mmod) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;-webkit-user-select:none;user-select:none;touch-action:manipulation}
:where(.mmod) button:disabled,:where(.mmod) [aria-disabled="true"]{cursor:not-allowed}
.mmod :focus-visible{outline:2px solid var(--mmod-a);outline-offset:3px}
.mmod [hidden]{display:none!important}
.mmod-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmod-num{font-family:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;font-variant-numeric:tabular-nums}
`;
/** Injects the kit CSS once per page (item CSS is injected after it, so items win at equal specificity). */
export function odKit() {
  if (typeof document === 'undefined' || document.getElementById('mmod-css')) return;
  const s = document.createElement('style');
  s.id = 'mmod-css';
  s.textContent = Od_CSS;
  document.head.appendChild(s);
}
/** Injects an item's own CSS once, under its own id. */
export function odStyle(id: string, css: string) {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const s = document.createElement('style');
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
export const odReduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
export const odClamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const odLerp = (a: number, b: number, t: number) => a + (b - a) * t;
export function odEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}
/** Unique ids for SVG gradients and clip paths (the store mounts the same item several times). */
export const odUid = (p = 'od') => p + Math.random().toString(36).slice(2, 9);
export const odEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export type OdTheme = 'auto' | 'dark' | 'light';
/** True when the page behind `el` is light: the nearest data-theme wins, else the first opaque background. */
export function odPageLight(el: Element): boolean {
  for (let n = el.parentElement; n; n = n.parentElement) {
    const t = n.getAttribute('data-theme');
    if (t === 'light') return true;
    if (t === 'dark') return false;
    const m = /rgba?\(([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?/.exec(getComputedStyle(n).backgroundColor);
    if (m && (m[4] === undefined || Number(m[4]) > 0.5)) return (0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3])) / 255 > 0.5;
  }
  return !window.matchMedia?.('(prefers-color-scheme: dark)').matches;
}
/**
 * Dark or light look. 'auto' (default) follows the page behind the component and re-checks when the page's
 * data-theme or class changes. Calls `onChange` after a switch (canvas items repaint there).
 */
export function odTheme(root: HTMLElement, mode: OdTheme | undefined, onChange?: (light: boolean) => void) {
  // onChange also runs when the page's style changes (a colour swatch), so canvases can re-read the accent
  const apply = (force = false) => {
    const light = mode === 'light' ? true : mode === 'dark' ? false : odPageLight(root);
    const flip = root.classList.contains('mmod--light') !== light;
    if (flip) root.classList.toggle('mmod--light', light);
    if (flip || force) onChange?.(light);
  };
  apply();
  const raf = requestAnimationFrame(() => apply());
  const mo = new MutationObserver(() => apply(true));
  const near = root.parentElement?.closest('[data-theme]');
  for (const t of new Set([document.documentElement, document.body, near].filter(Boolean) as Element[])) mo.observe(t, { attributes: true, attributeFilter: ['data-theme', 'class', 'style'] });
  return () => (cancelAnimationFrame(raf), mo.disconnect());
}
/** A damped spring: set `t` (target) and call step(dt) each frame; it returns false once settled. */
export interface OdSpring {
  x: number;
  v: number;
  t: number;
  k: number;
  c: number;
  step(dt: number): boolean;
}
export function odSpring(x = 0, k = 180, c = 16, eps = 1e-3): OdSpring {
  return {
    x,
    v: 0,
    t: x,
    k,
    c,
    step(dt: number) {
      for (let s = 0; s < dt; s += 1 / 240) {
        const h = Math.min(1 / 240, dt - s);
        this.v += (-(this.x - this.t) * this.k - this.v * this.c) * h;
        this.x += this.v * h;
      }
      const moving = Math.abs(this.x - this.t) > eps || Math.abs(this.v) > eps;
      if (!moving) (this.x = this.t), (this.v = 0);
      return moving;
    },
  };
}
/** A frame loop that sleeps: `frame(dt)` returns true while anything moves; kick() wakes it. Pauses off-screen. */
export function odLoop(el: Element, frame: (dt: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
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
/** Showcase mode: calls `fn` every `ms` while visible, and stays out of the way for a while after a person touches it. */
export function odAuto(el: HTMLElement, ms: number | false | undefined, fn: () => void) {
  if (!ms) return () => {};
  let seen = true, quiet = 0;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const hush = (e: Event) => e.isTrusted && (quiet = performance.now() + (e.type === 'pointermove' ? 2500 : 9000));
  const evs = ['pointerdown', 'keydown', 'pointermove'];
  for (const t of evs) el.addEventListener(t, hush, true);
  const id = window.setInterval(() => seen && performance.now() > quiet && fn(), ms);
  return () => {
    clearInterval(id);
    io?.disconnect();
    for (const t of evs) el.removeEventListener(t, hush, true);
  };
}
/** Pointer position in the element's own CSS px, correct inside scaled hosts (store stage, covers, reels). */
export function odPt(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect();
  const k = r.width / ((el as HTMLElement).offsetWidth || r.width || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, k };
}
/** Resolves any CSS colour (e.g. 'var(--mmod-a)') to [r, g, b] through a probe, so canvases follow swatches and themes. */
export function odRgb(el: Element, css = 'var(--mmod-a)'): [number, number, number] {
  const probe = document.createElement('i');
  probe.style.cssText = `position:absolute;width:0;height:0;color:${css}`;
  el.appendChild(probe);
  const m = /(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(getComputedStyle(probe).color);
  probe.remove();
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [128, 128, 128];
}
export const odCss = (c: [number, number, number], a = 1, k = 1) => `rgb(${Math.min(255, c[0] * k) | 0} ${Math.min(255, c[1] * k) | 0} ${Math.min(255, c[2] * k) | 0} / ${a})`;
/** A crisp canvas: size(w, h) in CSS px sets the backing store for the screen density (at least 2x). */
export function odCanvas(cls: string) {
  const c = document.createElement('canvas');
  c.className = cls;
  const ctx = c.getContext('2d')!;
  let w = 0, h = 0;
  return {
    c,
    ctx,
    get w() {
      return w;
    },
    get h() {
      return h;
    },
    size(W: number, H: number) {
      const d = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
      if (W === w && H === h && c.width === Math.round(W * d)) return;
      (w = W), (h = H);
      c.width = Math.round(W * d);
      c.height = Math.round(H * d);
      c.style.width = W + 'px';
      c.style.height = H + 'px';
      ctx.setTransform(d, 0, 0, d, 0, 0);
    },
    clear() {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.restore();
    },
  };
}
/**
 * Recolor: every Odo component reads --odo-accent / --odo-ink, so set them on the component or any parent
 * (even :root). accentStyle('#4a7dff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--odo-accent': accent, '--odo-ink': odInk(accent) };
}
export function odInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#22041d';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#22041d' : '#ffffff';
}
// -- Odo: digits on physical wheels (a drum you see curve away), odometer carry, split-flap cells --
const OD_HW = `
.mmod-w{position:relative;display:inline-block;overflow:hidden;vertical-align:top;flex:none;transition:opacity .3s}
.mmod-sep{transition:opacity .3s}
.mmod-w > i{position:absolute;left:0;right:0;top:50%;height:1em;margin-top:-.5em;line-height:1em;text-align:center;font-style:normal;will-change:transform,opacity}
.mmod-w::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgb(0 0 0/.62),rgb(0 0 0/.12) 28%,rgb(255 255 255/.04) 50%,rgb(0 0 0/.12) 72%,rgb(0 0 0/.62))}
.mmod-flap{position:relative;display:inline-block;flex:none;perspective:220px}
.mmod-flap > b{position:absolute;left:0;right:0;height:50%;overflow:hidden;font-weight:inherit;backface-visibility:hidden}
.mmod-flap > b > span{position:absolute;left:0;right:0;text-align:center}
.mmod-flap > .t,.mmod-flap > .ft{top:0;border-radius:inherit;border-bottom-left-radius:0;border-bottom-right-radius:0}
.mmod-flap > .b,.mmod-flap > .fb{bottom:0;border-radius:inherit;border-top-left-radius:0;border-top-right-radius:0}
.mmod-flap > .t > span,.mmod-flap > .ft > span{top:0}
.mmod-flap > .b > span,.mmod-flap > .fb > span{bottom:0}
.mmod-flap > .ft{transform-origin:50% 100%;z-index:2}
.mmod-flap > .fb{transform-origin:50% 0;z-index:2}
`;
export function odBase() {
  odKit();
  odStyle('mmod-hw-css', OD_HW);
}
export interface OdBaseOptions {
  /** Showcase mode: plays itself every N ms while visible (pauses after a person touches it). */
  autoplay?: number | false;
  /** 'auto' follows the page behind it; 'dark' or 'light' forces a look. */
  theme?: OdTheme;
}
export function odMount(host: HTMLElement, o: OdBaseOptions, cls: string, html: string) {
  odBase();
  const root = odEl('div', `mmod ${cls}`, html);
  host.appendChild(root);
  const untheme = odTheme(root, o.theme);
  return { root, untheme };
}
/** Groups a whole number with commas. */
export const odFmt = (n: number) => Math.round(n).toLocaleString('en-GB');
/**
 * One digit wheel. set(theta) shows the drum turned to theta (in digits, continuous): the digit at theta sits in the
 * window and its neighbours curve away above and below, squashed by the drum's angle. Speed blurs it.
 */
export function odWheel(cls = '') {
  const el = odEl('span', `mmod-w ${cls}`, '<i></i><i></i><i></i><i></i>');
  el.setAttribute('aria-hidden', 'true');
  const ds = [...el.children] as HTMLElement[];
  let last = NaN;
  return {
    el,
    set(theta: number, speed = 0) {
      if (theta === last && !speed) return;
      last = theta;
      const base = Math.floor(theta);
      ds.forEach((s, k) => {
        const d = base - 1 + k, off = d - theta, ang = off * 36;
        const vis = Math.abs(ang) < 88;
        s.style.visibility = vis ? 'visible' : 'hidden';
        if (!vis) return;
        s.textContent = String(((d % 10) + 10) % 10);
        // on a drum of radius r, a digit at angle a sits at r*sin(a) and is squashed by cos(a)
        const rad = (ang * Math.PI) / 180;
        s.style.transform = `translateY(${(Math.sin(rad) * 1.55).toFixed(4)}em) scaleY(${Math.cos(rad).toFixed(4)})`;
        s.style.opacity = (1 - Math.abs(ang) / 105).toFixed(3);
      });
      el.style.filter = speed > 6 ? `blur(${Math.min(2.2, (speed - 6) * 0.06).toFixed(2)}px)` : '';
    },
  };
}
/** Wheel angles for a value shown on n wheels, the way gears carry: a wheel moves only while every wheel below it rolls from 9 to 0. */
export function odCarry(v: number, n: number) {
  const out: number[] = [];
  for (let k = 0; k < n; k++) {
    const p = 10 ** k, whole = Math.floor(v / p), rest = v - whole * p;
    // the last unit of the lower wheels drives this one round
    const frac = k === 0 ? v - Math.floor(v) : odClamp(rest - (p - 1));
    out.push(whole + frac);
  }
  return out.reverse();
}
/** A value that moves with momentum toward its target (critically damped spring with a small overshoot). */
export function odMover(x = 0, k = 60, c = 13) {
  return odSpring(x, k, c, 0.0005);
}
/**
 * A split-flap cell (like a station board). show(ch) flips through the characters between the current one and ch
 * in `seq`, one flap at a time: the top half falls over the hinge to reveal the next character.
 */
export function odFlap(seq: string, cls = '') {
  const el = odEl('span', `mmod-flap ${cls}`, '<b class="t"><span></span></b><b class="b"><span></span></b><b class="ft"><span></span></b><b class="fb"><span></span></b>');
  el.setAttribute('aria-hidden', 'true');
  const [t, b, ft, fb] = [...el.children].map((x) => x.firstElementChild as HTMLElement) as [HTMLElement, HTMLElement, HTMLElement, HTMLElement];
  const ftEl = ft.parentElement!, fbEl = fb.parentElement!;
  let cur = seq[0]!, queue: string[] = [], busy = false;
  const paint = (c: string) => {
    t.textContent = b.textContent = ft.textContent = fb.textContent = c;
    ftEl.style.transform = fbEl.style.transform = '';
    fbEl.style.visibility = 'hidden';
  };
  paint(cur);
  const next = () => {
    const c = queue.shift();
    if (c === undefined) return void (busy = false);
    busy = true;
    // the new character waits behind the top flap and on the lower half's back
    t.textContent = c;
    ft.textContent = cur;
    fb.textContent = c;
    b.textContent = cur;
    fbEl.style.visibility = 'visible';
    fbEl.style.transform = 'rotateX(90deg)';
    const fast = queue.length > 2 ? 32 : 58;
    const a = ftEl.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-90deg)' }], { duration: fast, easing: 'cubic-bezier(.5,0,1,.6)', fill: 'forwards' });
    a.onfinish = () => {
      a.cancel();
      ftEl.style.transform = 'rotateX(-90deg)';
      const d = fbEl.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0deg)', offset: 0.85 }, { transform: 'rotateX(8deg)', offset: 0.93 }, { transform: 'rotateX(0deg)' }], { duration: fast * 1.3, easing: 'cubic-bezier(0,.4,.5,1)', fill: 'forwards' });
      d.onfinish = () => {
        d.cancel();
        cur = c;
        paint(c);
        next();
      };
    };
  };
  return {
    el,
    get value() {
      return cur;
    },
    show(ch: string) {
      if (odReduced()) {
        queue = [];
        cur = ch;
        paint(ch);
        return;
      }
      const from = queue.length ? queue[queue.length - 1]! : cur;
      let i = seq.indexOf(from), j = seq.indexOf(ch);
      if (i < 0) i = 0;
      if (j < 0) j = 0;
      while (i !== j) {
        i = (i + 1) % seq.length;
        queue.push(seq[i]!);
      }
      if (!busy) next();
    },
  };
}
/**
 * A row of n digit wheels with a comma every three (optional), driven as one number: set(v) turns each wheel the
 * way gears carry. Leading zero wheels fade out so 0042 reads 42.
 */
export function odDial(n: number, o: { commas?: boolean; cls?: string; lead?: boolean; keep?: boolean } = {}) {
  const el = odEl('span', 'mmod-dial');
  el.style.cssText = 'display:inline-flex;align-items:stretch';
  const wheels: ReturnType<typeof odWheel>[] = [];
  const seps: HTMLElement[] = [];
  for (let i = 0; i < n; i++) {
    const w = odWheel(o.cls ?? '');
    wheels.push(w);
    el.appendChild(w.el);
    const left = n - 1 - i;
    if (o.commas && left > 0 && left % 3 === 0) {
      const s = odEl('span', 'mmod-sep', ',');
      s.setAttribute('aria-hidden', 'true');
      seps.push(s);
      el.appendChild(s);
    }
  }
  let last = 0, lastT = 0;
  return {
    el,
    set(v: number) {
      const now = performance.now(), dt = Math.max(1, now - lastT) / 1000;
      const sp = lastT && now - lastT < 100 ? Math.abs(v - last) / dt : 0;
      last = v;
      lastT = now;
      const th = odCarry(Math.max(0, v), n);
      const lead = Math.max(1, String(Math.floor(Math.max(0, v))).length);
      th.forEach((t, i) => {
        const place = n - 1 - i;
        wheels[i]!.set(t, sp / 10 ** place);
        const on = o.lead || place < lead;
        wheels[i]!.el.style.opacity = on ? '1' : '0';
        wheels[i]!.el.style.display = on || o.keep ? '' : 'none';
      });
      seps.forEach((s, k) => {
        // a separator belongs to the wheel on its left
        const place = 3 * (seps.length - k);
        s.style.opacity = o.lead || place < lead ? '1' : '0';
        s.style.display = o.lead || o.keep || place < lead ? '' : 'none';
      });
    },
  };
}
// ---- end Odo kit ----
export function createOdoMeter(host: HTMLElement, opts: OdoMeterOptions = {}): OdoMeter {
  odBase();
  if (!document.getElementById('mmodo-css')) odStyle('mmodo-css', CSS);
  const n = (opts.digits ?? 5) + 1;
  let value = Math.max(0, opts.value ?? 48213.6);
  const html = `<div class="mmodo__body"><div class="mmodo__lb"><span>${odEsc(opts.label ?? 'Total')}</span></div><div class="mmodo__row"><span class="mmodo__win" role="img"></span><span class="mmodo__u">${odEsc(opts.unit ?? 'km')}</span></div></div>`;
  const { root, untheme } = odMount(host, opts, 'mmodo', html);
  const win = root.querySelector<HTMLElement>('.mmodo__win')!;
  const dial = odDial(n, { lead: true });
  win.appendChild(dial.el);
  dial.el.lastElementChild!.classList.add('mmodo__t');
  // the dial counts tenths, so the last wheel is the tenths wheel
  const V = odMover(value * 10, 26, 9.5);
  const label = () => win.setAttribute('aria-label', `${(Math.round(value * 10) / 10).toLocaleString('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ${opts.unit ?? 'km'}`);
  const loop = odLoop(root, (dt) => {
    const m = V.step(dt);
    dial.set(V.x);
    return m;
  });
  const setValue = (v: number) => {
    value = Math.max(0, Math.min(v, 10 ** (n - 1) - 0.1));
    label();
    V.t = Math.round(value * 10);
    if (odReduced()) (V.x = V.t), dial.set(V.x);
    else loop.kick();
  };
  label();
  dial.set(V.x);
  let step = 0;
  const stopAuto = odAuto(root, opts.autoplay, () => setValue(value + (step++ % 3 === 2 ? 180 + Math.random() * 400 : 0.3 + Math.random() * 1.2)));
  return {
    get value() {
      return value;
    },
    setValue,
    destroy() {
      stopAuto();
      loop.stop();
      untheme();
      root.remove();
    },
  };
}
