/*!
 * Spring Select · Motionmart · Unfurl pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A select whose list unrolls both ways from the option you already have: that option stays right over the
 * button, and the sheet rolls out above and below it at once, each option arriving on one spring by its distance
 * from yours. Arrow keys, typeahead, Enter and Escape work as in a native select.
 * Framework-free: the React, Vue and HTML exports all wrap this one file. No dependencies.
 */

export interface SpringSelectOptions extends UnBaseOptions {
  options?: string[];
  value?: number;
  /** Accessible name. Default "Time zone". */
  label?: string;
  onChange?: (index: number, option: string) => void;
}
export interface SpringSelect {
  readonly value: number;
  readonly open: boolean;
  setOpen(open: boolean): void;
  select(index: number, silent?: boolean): void;
  destroy(): void;
}

const CSS = `
.mmuns{width:250px;min-height:330px;padding-top:140px}
.mmuns > .mmun-trig{width:250px;justify-content:space-between}
.mmuns > .mmun-pan{left:-6px;width:262px;min-width:0}
.mmuns .mmun-it{justify-content:space-between}
.mmuns .mmun-it > .mmun-tick{visibility:hidden}
.mmuns .mmun-it[aria-selected="true"] > .mmun-tick{visibility:visible}
.mmuns__roll{position:absolute;z-index:21;height:12px;border-radius:6px;pointer-events:none;visibility:hidden}
`;

// ---- Unfurl kit (base: page theme, springs, sleeping frame loop, autoplay that yields to people, recolour) ----
const Un_CSS = `
.mmun,.mmun *,.mmun *::before,.mmun *::after{box-sizing:border-box}
.mmun{--mmun-a:var(--unfurl-accent,#b34d75);--mmun-ink:var(--unfurl-ink,#2a0a17);
--mmun-bg:#1b1c20;--mmun-bg2:#24252b;--mmun-line:rgb(255 255 255/.1);--mmun-tx:#f1f1f3;--mmun-soft:rgb(241 241 243/.6);
--mmun-sh:rgb(0 0 0/.5);--mmun-hi:rgb(255 255 255/.07);
position:relative;display:inline-block;vertical-align:middle;-webkit-tap-highlight-color:transparent;
font:500 14px/1.25 var(--mm-font-body,system-ui,sans-serif);color:var(--mmun-tx);text-wrap:pretty}
.mmun.mmun--light{--mmun-bg:#f4f4f6;--mmun-bg2:#ffffff;--mmun-line:rgb(20 20 30/.12);--mmun-tx:#16161b;--mmun-soft:rgb(22 22 27/.6);
--mmun-sh:rgb(30 30 50/.2);--mmun-hi:rgb(255 255 255/.85)}
:where(.mmun) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;-webkit-user-select:none;user-select:none;touch-action:manipulation}
:where(.mmun) button:disabled,:where(.mmun) [aria-disabled="true"]{cursor:not-allowed}
.mmun :focus-visible{outline:2px solid var(--mmun-a);outline-offset:3px}
.mmun [hidden]{display:none!important}
.mmun-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmun-num{font-family:"SF Pro Display","Segoe UI Variable Display","Segoe UI",Roboto,system-ui,sans-serif;font-variant-numeric:tabular-nums}
`;
/** Injects the kit CSS once per page (item CSS is injected after it, so items win at equal specificity). */
export function unKit() {
  if (typeof document === 'undefined' || document.getElementById('mmun-css')) return;
  const s = document.createElement('style');
  s.id = 'mmun-css';
  s.textContent = Un_CSS;
  document.head.appendChild(s);
}
/** Injects an item's own CSS once, under its own id. */
export function unStyle(id: string, css: string) {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const s = document.createElement('style');
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
export const unReduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
export const unClamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const unLerp = (a: number, b: number, t: number) => a + (b - a) * t;
export function unEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}
/** Unique ids for SVG gradients and clip paths (the store mounts the same item several times). */
export const unUid = (p = 'un') => p + Math.random().toString(36).slice(2, 9);
export const unEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export type UnTheme = 'auto' | 'dark' | 'light';
/** True when the page behind `el` is light: the nearest data-theme wins, else the first opaque background. */
export function unPageLight(el: Element): boolean {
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
export function unTheme(root: HTMLElement, mode: UnTheme | undefined, onChange?: (light: boolean) => void) {
  // onChange also runs when the page's style changes (a colour swatch), so canvases can re-read the accent
  const apply = (force = false) => {
    const light = mode === 'light' ? true : mode === 'dark' ? false : unPageLight(root);
    const flip = root.classList.contains('mmun--light') !== light;
    if (flip) root.classList.toggle('mmun--light', light);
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
export interface UnSpring {
  x: number;
  v: number;
  t: number;
  k: number;
  c: number;
  step(dt: number): boolean;
}
export function unSpring(x = 0, k = 180, c = 16, eps = 1e-3): UnSpring {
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
export function unLoop(el: Element, frame: (dt: number) => boolean) {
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
export function unAuto(el: HTMLElement, ms: number | false | undefined, fn: () => void) {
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
export function unPt(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect();
  const k = r.width / ((el as HTMLElement).offsetWidth || r.width || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, k };
}
/** Resolves any CSS colour (e.g. 'var(--mmun-a)') to [r, g, b] through a probe, so canvases follow swatches and themes. */
export function unRgb(el: Element, css = 'var(--mmun-a)'): [number, number, number] {
  const probe = document.createElement('i');
  probe.style.cssText = `position:absolute;width:0;height:0;color:${css}`;
  el.appendChild(probe);
  const m = /(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(getComputedStyle(probe).color);
  probe.remove();
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [128, 128, 128];
}
export const unCss = (c: [number, number, number], a = 1, k = 1) => `rgb(${Math.min(255, c[0] * k) | 0} ${Math.min(255, c[1] * k) | 0} ${Math.min(255, c[2] * k) | 0} / ${a})`;
/** A crisp canvas: size(w, h) in CSS px sets the backing store for the screen density (at least 2x). */
export function unCanvas(cls: string) {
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
 * Recolor: every Unfurl component reads --unfurl-accent / --unfurl-ink, so set them on the component or any parent
 * (even :root). accentStyle('#4a7dff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--unfurl-accent': accent, '--unfurl-ink': unInk(accent) };
}
export function unInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#2a0a17';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#2a0a17' : '#ffffff';
}
// -- Unfurl: surfaces that grow from their origin and unroll like paper; one spring drives the sheet, the roll and every item --
const UN_HW = `
.mmun-pan{position:absolute;z-index:20;min-width:184px;margin:0;padding:6px;list-style:none;border-radius:12px;background:var(--mmun-bg2);color:var(--mmun-tx);
box-shadow:0 0 0 1px var(--mmun-line),0 18px 36px -16px rgb(0 0 0/.6),0 4px 10px -6px rgb(0 0 0/.3);visibility:hidden}
.mmun.mmun--light .mmun-pan{box-shadow:0 0 0 1px var(--mmun-line),0 18px 36px -18px rgb(30 30 50/.32),0 3px 8px -5px rgb(30 30 50/.16)}
.mmun-roll{position:absolute;z-index:21;height:14px;border-radius:7px;pointer-events:none;visibility:hidden;
background:linear-gradient(180deg,color-mix(in srgb,var(--mmun-bg2) 80%,#000) 0%,color-mix(in srgb,var(--mmun-bg2) 70%,#fff) 34%,var(--mmun-bg2) 58%,color-mix(in srgb,var(--mmun-bg2) 62%,#000) 100%);
box-shadow:0 0 0 1px var(--mmun-line),0 6px 10px -4px rgb(0 0 0/.45)}
.mmun-it{display:flex;align-items:center;gap:10px;width:100%;padding:8px 10px;border-radius:8px;text-align:left;font-size:13.5px;line-height:1.2;white-space:nowrap}
.mmun-it:hover,.mmun-it:focus-visible,.mmun-it.is-hl{background:color-mix(in srgb,var(--mmun-a) 16%,transparent);outline:none}
.mmun-it[aria-checked="true"],.mmun-it[aria-selected="true"]{color:color-mix(in srgb,var(--mmun-a) 55%,var(--mmun-tx))}
.mmun-it > svg{width:16px;height:16px;flex:none}
.mmun-kb{margin-left:auto;padding-left:16px;font-size:12px;color:var(--mmun-soft)}
.mmun-sep{height:1px;margin:5px 8px;background:var(--mmun-line)}
.mmun-tick{width:14px;height:14px;flex:none;color:var(--mmun-a)}
.mmun-trig{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px;border-radius:10px;background:var(--mmun-bg2);box-shadow:0 0 0 1px var(--mmun-line),0 1px 2px rgb(0 0 0/.2);font-size:14px}
.mmun-trig > svg{width:12px;height:12px;transition:transform .25s}
.mmun-trig[aria-expanded="true"] > svg{transform:rotate(180deg)}
`;
export function unBase() {
  unKit();
  unStyle('mmun-hw-css', UN_HW);
}
export interface UnBaseOptions {
  /** Showcase mode: plays itself every N ms while visible (pauses after a person touches it). */
  autoplay?: number | false;
  /** 'auto' follows the page behind it; 'dark' or 'light' forces a look. */
  theme?: UnTheme;
}
/** A small chevron and tick, drawn here (no icon font). */
export const UN_CHEV = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const UN_TICK = '<svg class="mmun-tick" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.4 5.8 10 11 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export interface UnRoll {
  readonly open: boolean;
  readonly p: number;
  set(open: boolean): void;
  /** Where the sheet grows from, in the panel's own px (it scales up from there as it unrolls). */
  origin(x: number, y: number): void;
  stop(): void;
}
/**
 * Unrolls `pan` like a sheet of paper toward `dir`. One spring p (0–1) drives everything: the clip that reveals the
 * sheet, the still-rolled paper at its edge (thinner as it runs out), a slight scale from the origin, and each
 * `[data-un]` child, which arrives as the edge passes it.
 */
export function unUnroll(pan: HTMLElement, dir: 'down' | 'up' = 'down', done?: (open: boolean) => void): UnRoll {
  const roll = unEl('i', 'mmun-roll');
  pan.insertAdjacentElement('afterend', roll);
  const P = unSpring(0, 210, 25, 0.002);
  let open = false;
  const draw = () => {
    const p = P.x;
    if (p <= 0.002 && !open) {
      pan.style.visibility = roll.style.visibility = 'hidden';
      return;
    }
    const h = pan.offsetHeight, w = pan.offsetWidth, edge = h * p, cut = Math.max(0, h - edge);
    pan.style.visibility = 'visible';
    pan.style.clipPath = p > 0.995 ? 'none' : dir === 'down' ? `inset(-2px -2px ${cut}px -2px round 12px)` : `inset(${cut}px -2px -2px -2px round 12px)`;
    pan.style.scale = (0.94 + 0.06 * Math.min(1, p)).toFixed(4);
    // the paper not yet unrolled sits in a roll at the edge, thinner as it runs out
    const th = 5 + 11 * Math.max(0, 1 - p);
    roll.style.visibility = p > 0.985 ? 'hidden' : 'visible';
    roll.style.width = `${w * (0.94 + 0.06 * p)}px`;
    roll.style.left = `${pan.offsetLeft + (w - w * (0.94 + 0.06 * p)) * oxF}px`;
    roll.style.height = `${th}px`;
    roll.style.top = `${pan.offsetTop + (dir === 'down' ? edge : cut) - th / 2}px`;
    for (const it of pan.querySelectorAll<HTMLElement>('[data-un]')) {
      const top = it.offsetTop, ih = it.offsetHeight || 30;
      const local = unClamp(dir === 'down' ? (edge - top) / (ih + 14) : (h - cut - (h - top - ih)) / (ih + 14));
      it.style.opacity = local.toFixed(3);
      it.style.translate = `0 ${((1 - local) * (dir === 'down' ? -7 : 7)).toFixed(2)}px`;
    }
  };
  let oxF = 0.5;
  const loop = unLoop(pan.parentElement ?? pan, (dt) => {
    const m = P.step(dt);
    draw();
    if (!m) done?.(open);
    return m;
  });
  return {
    get open() {
      return open;
    },
    get p() {
      return P.x;
    },
    set(v: boolean) {
      if (v === open && P.t === (v ? 1 : 0)) return;
      open = v;
      P.t = v ? 1 : 0;
      if (unReduced()) {
        P.x = P.t;
        P.v = 0;
        draw();
        done?.(open);
      } else loop.kick();
    },
    origin(x: number, y: number) {
      pan.style.transformOrigin = `${x}px ${y}px`;
      oxF = unClamp(x / (pan.offsetWidth || 1));
    },
    stop: () => loop.stop(),
  };
}
/**
 * Keyboard for a menu or listbox: arrows, Home, End, first-letter typeahead, Escape (close and return focus),
 * Tab (close). Returns a function that focuses an item by index.
 */
export function unKeys(pan: HTMLElement, items: () => HTMLElement[], close: (refocus: boolean) => void) {
  const focusAt = (i: number) => {
    const list = items();
    list[(i + list.length) % list.length]?.focus();
  };
  pan.addEventListener('keydown', (e) => {
    const list = items(), i = list.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') focusAt(i + 1);
    else if (e.key === 'ArrowUp') focusAt(i < 0 ? -1 : i - 1);
    else if (e.key === 'Home') focusAt(0);
    else if (e.key === 'End') focusAt(-1);
    else if (e.key === 'Escape') close(true);
    else if (e.key === 'Tab') return close(false);
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      const k = e.key.toLowerCase(), n = list.length;
      for (let s = 1; s <= n; s++) {
        const it = list[(i + s) % n]!;
        if ((it.textContent ?? '').trim().toLowerCase().startsWith(k)) return it.focus();
      }
      return;
    } else return;
    e.preventDefault();
  });
  return focusAt;
}
/** Calls `fn` on a pointer press anywhere outside `root` (click away to close). */
export function unAway(root: HTMLElement, fn: () => void) {
  const h = (e: PointerEvent) => !root.contains(e.target as Node) && fn();
  document.addEventListener('pointerdown', h);
  return () => document.removeEventListener('pointerdown', h);
}
/** Root with kit, theme and cleanup wired up. */
export function unMount(host: HTMLElement, o: UnBaseOptions, cls: string, html: string) {
  unBase();
  const root = unEl('div', `mmun ${cls}`, html);
  host.appendChild(root);
  const untheme = unTheme(root, o.theme);
  return { root, untheme };
}
// ---- end Unfurl kit ----
export function createSpringSelect(host: HTMLElement, opts: SpringSelectOptions = {}): SpringSelect {
  unBase();
  if (!document.getElementById('mmuns-css')) unStyle('mmuns-css', CSS);
  const list = opts.options?.length ? opts.options : ['London (GMT)', 'Lisbon (WET)', 'Berlin (CET)', 'Dubai (GST)', 'Karachi (PKT)', 'Singapore (SGT)', 'New York (EST)'];
  let cur = unClamp(Math.round(opts.value ?? 2), 0, list.length - 1), open = false;
  const id = unUid('mmuns');
  const html = `<button type="button" class="mmun-trig" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}" aria-label="${unEsc(opts.label ?? 'Time zone')}"><span class="mmuns__v"></span>${UN_CHEV}</button>
<ul class="mmun-pan" role="listbox" id="${id}" aria-label="${unEsc(opts.label ?? 'Time zone')}">${list.map((t) => `<li class="mmun-it" role="option" tabindex="-1"><span>${unEsc(t)}</span>${UN_TICK}</li>`).join('')}</ul>
<i class="mmun-roll mmuns__roll"></i><i class="mmun-roll mmuns__roll"></i>`;
  const { root, untheme } = unMount(host, opts, 'mmuns', html);
  const trig = root.querySelector<HTMLButtonElement>('.mmun-trig')!, pan = root.querySelector<HTMLElement>('.mmun-pan')!;
  const opt = () => [...pan.querySelectorAll<HTMLElement>('.mmun-it')];
  const [rTop, rBot] = [...root.querySelectorAll<HTMLElement>('.mmuns__roll')] as [HTMLElement, HTMLElement];
  const P = unSpring(0, 220, 25, 0.002);
  let anchor = 0;
  // place the list so the chosen option sits exactly over the button
  const place = () => {
    const sel = opt()[cur]!;
    anchor = sel.offsetTop;
    pan.style.top = `${trig.offsetTop - anchor + (trig.offsetHeight - sel.offsetHeight) / 2}px`;
  };
  const draw = () => {
    const p = P.x;
    if (p <= 0.002 && !open) {
      pan.style.visibility = rTop.style.visibility = rBot.style.visibility = 'hidden';
      return;
    }
    const h = pan.offsetHeight, sel = opt()[cur]!, a = sel.offsetTop - 2, b = sel.offsetTop + sel.offsetHeight + 2;
    const top = a * (1 - p), bot = (h - b) * (1 - p);
    pan.style.visibility = 'visible';
    pan.style.clipPath = p > 0.995 ? 'none' : `inset(${top.toFixed(1)}px -2px ${bot.toFixed(1)}px -2px round 12px)`;
    // a roll at each edge, thinning as the paper runs out
    const th = 4 + 9 * Math.max(0, 1 - p), vis = p > 0.985 ? 'hidden' : 'visible';
    for (const [r, y] of [[rTop, pan.offsetTop + top], [rBot, pan.offsetTop + h - bot]] as [HTMLElement, number][]) {
      r.style.visibility = vis;
      r.style.left = `${pan.offsetLeft}px`;
      r.style.width = `${pan.offsetWidth}px`;
      r.style.height = `${th}px`;
      r.style.top = `${y - th / 2}px`;
    }
    opt().forEach((el, i) => {
      const d = Math.abs(i - cur), l = unClamp(p * (list.length * 0.9) - d * 0.9 + 0.6);
      el.style.opacity = (i === cur ? 1 : l).toFixed(3);
      el.style.translate = `0 ${((1 - l) * 6 * Math.sign(cur - i)).toFixed(2)}px`;
    });
  };
  const loop = unLoop(root, (dt) => {
    const m = P.step(dt);
    draw();
    return m;
  });
  const sync = () => {
    root.querySelector('.mmuns__v')!.textContent = list[cur]!;
    opt().forEach((el, i) => el.setAttribute('aria-selected', String(i === cur)));
  };
  const setOpen = (v: boolean, focus = false) => {
    if (v === open) return;
    open = v;
    trig.setAttribute('aria-expanded', String(open));
    if (open) place();
    P.t = open ? 1 : 0;
    if (unReduced()) (P.x = P.t), draw();
    else loop.kick();
    if (focus) {
      if (open) opt()[cur]!.focus();
      else trig.focus();
    }
  };
  const select = (i: number, silent: boolean) => {
    cur = unClamp(i, 0, list.length - 1);
    sync();
    if (!silent) opts.onChange?.(cur, list[cur]!);
  };
  unKeys(pan, opt, (re) => setOpen(false, re));
  trig.addEventListener('click', () => setOpen(!open, true));
  trig.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') (e.preventDefault(), setOpen(true, true));
  });
  opt().forEach((el, i) => {
    el.addEventListener('click', () => (select(i, false), setOpen(false, true)));
    el.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), select(i, false), setOpen(false, true)));
  });
  const off = unAway(root, () => setOpen(false));
  sync();
  const stopAuto = unAuto(root, opts.autoplay, () => {
    if (!open) return setOpen(true);
    select((cur + 2) % list.length, true);
    window.setTimeout(() => setOpen(false), 380);
  });
  return {
    get value() {
      return cur;
    },
    get open() {
      return open;
    },
    setOpen: (v) => setOpen(!!v),
    select: (i, silent = true) => select(i, silent),
    destroy() {
      stopAuto();
      off();
      loop.stop();
      untheme();
      root.remove();
    },
  };
}
