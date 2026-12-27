/*!
 * Slash Menu · Motionmart · Toolbelt pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Type "/" in the editor line and a block menu opens under it; keep typing to filter, and the highlight springs
 * from row to row as you arrow through, squeezing past rows that drop out of the filter. Enter adds the block to the
 * page above. A full combobox for screen readers. Framework-free: the React, Vue and HTML exports all wrap it.
 */

export interface SlashBlock {
  name: string;
  hint: string;
}
export interface SlashMenuOptions {
  blocks?: SlashBlock[];
  /** Force the dark (true) or light (false) look. Default: follows the page. */
  dark?: boolean;
  onInsert?: (block: string) => void;
  /** Showcase mode: opens the menu and inserts a block every N ms while visible. */
  autoplay?: number | false;
}
export interface SlashMenu {
  destroy(): void;
}

const CSS = `
.mmzim{position:relative;display:block;width:380px;max-width:100%}
.mmzim__page{display:grid;gap:8px;min-height:40px;margin-bottom:10px;font-size:14.5px;color:var(--mmzi-tx)}
.mmzim__page h4{margin:0;font-size:19px;font-weight:500}
.mmzim__page blockquote{margin:0;font-size:16px;color:var(--mmzi-soft)}
.mmzim__page blockquote::before{content:"“";margin-right:2px;color:var(--mmzi-at)}
.mmzim__page blockquote::after{content:"”";color:var(--mmzi-at)}
.mmzim__page code{display:block;padding:8px 10px;border-radius:8px;background:var(--mmzi-surf2);font:12.5px/1.5 ui-monospace,Menlo,monospace}
.mmzim__page hr{width:100%;border:0;border-top:1px solid var(--mmzi-line);margin:6px 0}
.mmzim__page ul{margin:0;padding-left:20px}
.mmzim__page > *{animation:mmzimIn .35s cubic-bezier(.2,.9,.3,1.2)}
@keyframes mmzimIn{from{opacity:0;transform:translateY(-6px) scale(.98)}}
.mmzim__in{display:block;width:100%;height:42px;padding:0 12px;border-radius:10px;border:0;outline:0;background:var(--mmzi-surf);box-shadow:0 0 0 1px var(--mmzi-line);font-size:15px}
.mmzim__in:focus-visible{box-shadow:0 0 0 2px var(--mmzi-a)}
.mmzim__menu{position:absolute;left:0;top:100%;margin-top:8px;width:260px;padding:6px;border-radius:14px;background:var(--mmzi-surf);box-shadow:0 0 0 1px var(--mmzi-line),var(--mmzi-sh);z-index:5;transform-origin:20px 0;transition:opacity .15s,transform .25s cubic-bezier(.2,1.3,.4,1)}
.mmzim__menu[hidden]{display:block;opacity:0;transform:scale(.94) translateY(-4px);pointer-events:none}
.mmzim__o{position:relative;z-index:1;display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:9px 10px;border-radius:9px;font-size:14px;color:var(--mmzi-tx);cursor:pointer}
.mmzim__o small{font-size:12px;color:var(--mmzi-soft)}
.mmzim__o[hidden]{display:none}
.mmzim__none{padding:10px;font-size:13px;color:var(--mmzi-soft)}
`;
// ---- Toolbelt kit (one engine for every Toolbelt item: theme, accent, springs, frame loop, canvas, textures) ----
const ZI_CSS = `
.mmzi,.mmzi *,.mmzi *::before,.mmzi *::after{box-sizing:border-box}
.mmzi{--mmzi-a:var(--toolbelt-accent,#ce67df);--mmzi-ink:var(--toolbelt-ink,#ffffff);--mmzi-tx:#f1f1f3;--mmzi-soft:rgb(241 241 243/.62);--mmzi-line:rgb(255 255 255/.12);--mmzi-surf:#1c1c20;--mmzi-surf2:#26262b;--mmzi-sh:0 1px 2px rgb(0 0 0/.5),0 10px 24px -10px rgb(0 0 0/.7);
--mmzi-at:color-mix(in srgb,var(--mmzi-a) 82%,#fff);position:relative;display:inline-block;vertical-align:middle;-webkit-tap-highlight-color:transparent;font:400 14px/1.35 var(--mm-font-body,system-ui,sans-serif);color:var(--mmzi-tx);font-variant-numeric:tabular-nums}
.mmzi.mmzi--light{--mmzi-tx:#17171a;--mmzi-soft:rgb(23 23 26/.6);--mmzi-line:rgb(0 0 0/.11);--mmzi-surf:#ffffff;--mmzi-surf2:#f1f1f4;--mmzi-sh:0 1px 2px rgb(0 0 0/.08),0 10px 24px -12px rgb(0 0 0/.22);--mmzi-at:color-mix(in srgb,var(--mmzi-a) 62%,#000)}
:where(.mmzi) button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;text-align:inherit}
:where(.mmzi) input{font:inherit;color:inherit}
.mmzi canvas{display:block;pointer-events:none}
.mmzi :focus-visible{outline:2px solid var(--mmzi-a);outline-offset:3px;border-radius:6px}
.mmzi-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
/** Injects the kit CSS (plus the pack engine's shared CSS) once per page. */
export function ziInjectCss(extra = '') {
  if (typeof document === 'undefined' || document.getElementById('mmzi-css')) return;
  const s = document.createElement('style');
  s.id = 'mmzi-css';
  s.textContent = ZI_CSS + extra;
  document.head.appendChild(s);
}
/** Adds an item's own CSS once per page under <style id>. */
export function ziCss(id: string, css: string) {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const s = document.createElement('style');
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
export const ziReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ziClamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ziLerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ziOut = (t: number) => 1 - (1 - ziClamp(t)) ** 3;
export const ziInOut = (t: number) => ((t = ziClamp(t)), t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
/** Seeded random, so a control always starts with the same texture. */
export function ziRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296);
}
/** Tiny DOM helper: el('span', 'cls', parent, { role: 'x' }, 'text'). */
export function ziEl<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', parent?: Element | null, attrs?: Record<string, string>, text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]!);
  if (text != null) e.textContent = text;
  parent?.appendChild(e);
  return e;
}
/** The pack accent as RGB, read from the element so a parent's --toolbelt-accent wins. */
export function ziAccent(el: Element): [number, number, number] {
  const probe = document.createElement('i');
  probe.style.cssText = 'position:absolute;width:0;height:0;color:var(--mmzi-a)';
  el.appendChild(probe);
  const m = /(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(getComputedStyle(probe).color);
  probe.remove();
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [206, 103, 223];
}
export const ziRgb = (c: number[], a = 1, k = 1) => `rgb(${Math.min(255, c[0]! * k) | 0} ${Math.min(255, c[1]! * k) | 0} ${Math.min(255, c[2]! * k) | 0}/${a})`;
/** Mixes two RGB colours. */
export const ziMix = (a: number[], b: number[], t: number): [number, number, number] => [ziLerp(a[0]!, b[0]!, t), ziLerp(a[1]!, b[1]!, t), ziLerp(a[2]!, b[2]!, t)];
/**
 * Light or dark: an explicit `dark` option wins, then the page's data-theme, then the colour of the nearest
 * painted ancestor, so the control looks right on any host.
 */
export function ziIsLight(el: Element, dark?: boolean) {
  if (dark != null) return !dark;
  const t = document.documentElement.getAttribute('data-theme');
  if (t) return t === 'light';
  for (let n = el.parentElement; n; n = n.parentElement) {
    const m = /rgba?\(([\d.]+)\D+([\d.]+)\D+([\d.]+)(?:\D+([\d.]+))?/.exec(getComputedStyle(n).backgroundColor);
    if (m && (m[4] === undefined || Number(m[4]) > 0.5)) return (0.2126 * Number(m[1]) + 0.7152 * Number(m[2]) + 0.0722 * Number(m[3])) / 255 > 0.55;
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches;
}
/** Keeps the root's light/dark class and accent current; calls `fn(light, rgb)` now and on every change. */
export function ziTheme(root: HTMLElement, dark: boolean | undefined, fn: (light: boolean, rgb: [number, number, number]) => void) {
  let last = '';
  const run = () => {
    const light = ziIsLight(root, dark);
    root.classList.toggle('mmzi--light', light);
    const rgb = ziAccent(root);
    const key = light + rgb.join();
    if (key !== last) (last = key), fn(light, rgb);
  };
  run();
  const mo = new MutationObserver(run);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'style', 'class'] });
  // swatches can be set on any parent: re-read the accent now and then
  const t = window.setInterval(run, 1200);
  return () => (mo.disconnect(), clearInterval(t));
}
/** A critically-tuned spring: s.to = target; s.step(dt) returns true while moving. */
export function ziSpring(x = 0, k = 170, c = 18) {
  const s = {
    x,
    v: 0,
    to: x,
    k,
    c,
    step(dt: number) {
      for (let t = 0; t < dt; t += 1 / 240) {
        const h = Math.min(1 / 240, dt - t);
        s.v += (-(s.x - s.to) * s.k - s.v * s.c) * h;
        s.x += s.v * h;
      }
      const moving = Math.abs(s.x - s.to) > 0.0005 || Math.abs(s.v) > 0.002;
      if (!moving) (s.x = s.to), (s.v = 0);
      return moving;
    },
    snap(v: number) {
      s.x = s.to = v;
      s.v = 0;
    },
  };
  return s;
}
/** A frame loop that sleeps when `frame` returns false; kick() wakes it. Pauses off-screen. */
export function ziLoop(el: Element, frame: (dt: number, now: number) => boolean) {
  let raf = 0, last = 0, seen = true;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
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
/** Calls `fn` every `ms` while the control is on screen and not hovered (showcase mode). */
export function ziAutoplay(el: HTMLElement, ms: number | false | undefined, fn: () => void) {
  if (!ms) return () => {};
  let seen = true, hover = false;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => (seen = !!e?.isIntersecting)) : null;
  io?.observe(el);
  const on = () => (hover = true), off = () => (hover = false);
  el.addEventListener('pointerenter', on);
  el.addEventListener('pointerleave', off);
  const t = window.setInterval(() => seen && !hover && fn(), ms);
  return () => (clearInterval(t), io?.disconnect(), el.removeEventListener('pointerenter', on), el.removeEventListener('pointerleave', off));
}
/** A canvas `w × h` CSS px, drawn crisp at the screen's density (at least 2x, so it stays sharp when scaled). */
export function ziCanvas(w: number, h: number, parent?: Element, cls = '') {
  const c = document.createElement('canvas');
  if (cls) c.className = cls;
  const d = Math.min(3, Math.max(2, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1));
  c.width = Math.round(w * d);
  c.height = Math.round(h * d);
  c.style.width = w + 'px';
  c.style.height = h + 'px';
  const ctx = c.getContext('2d')!;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  parent?.appendChild(c);
  return { c, ctx, w, h, clear: () => (ctx.setTransform(1, 0, 0, 1, 0, 0), ctx.clearRect(0, 0, c.width, c.height), ctx.setTransform(d, 0, 0, d, 0, 0)) };
}
/**
 * A fibre/grain texture tile (paper, cork, card, wood pores): `base` colour, `amount` of grain 0–1,
 * `fibres` adds short strands. Baked once into an offscreen canvas; use as a pattern.
 */
export function ziGrain(w: number, h: number, base: number[], amount = 0.06, fibres = 0, seed = 7) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d')!, r = ziRand(seed), img = x.createImageData(w, h), d = img.data;
  for (let i = 0; i < w * h; i++) {
    const n = (r() - 0.5) * 2 * amount * 255;
    d[i * 4] = base[0]! + n;
    d[i * 4 + 1] = base[1]! + n;
    d[i * 4 + 2] = base[2]! + n;
    d[i * 4 + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  for (let k = 0; k < fibres; k++) {
    const px = r() * w, py = r() * h, a = r() * Math.PI, l = 3 + r() * 9;
    x.strokeStyle = r() < 0.5 ? `rgb(0 0 0/${0.03 + r() * 0.04})` : `rgb(255 255 255/${0.04 + r() * 0.05})`;
    x.lineWidth = 0.6;
    x.beginPath();
    x.moveTo(px, py);
    x.quadraticCurveTo(px + Math.cos(a) * l * 0.5 + (r() - 0.5) * 2, py + Math.sin(a) * l * 0.5 + (r() - 0.5) * 2, px + Math.cos(a) * l, py + Math.sin(a) * l);
    x.stroke();
  }
  return c;
}
/**
 * Recolor: every Toolbelt component reads --toolbelt-accent / --toolbelt-ink, so set them on the component or any
 * parent (even :root). accentStyle('#4a7dff') gives both with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--toolbelt-accent': accent, '--toolbelt-ink': ziInk(accent) };
}
export function ziInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#ffffff' : '#ffffff';
}
// -- Toolbelt engine: one shared highlight (the puck) that springs from tool to tool, across toolbars, stretching
//    a little along its path; plus a roving-focus helper and our own tool icons. --
const ZI_KIT_CSS = `
.mmzi-layer{position:relative}
.mmzi-puck{position:absolute;left:0;top:0;pointer-events:none;z-index:0;will-change:transform}
.mmzi-puck > i{position:absolute;inset:0;border-radius:10px;background:var(--mmzi-pk,color-mix(in srgb,var(--mmzi-a) 22%,transparent));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--mmzi-a) 45%,transparent)}
.mmzi-tool{position:relative;z-index:1;display:inline-grid;place-items:center;min-width:36px;height:36px;padding:0 8px;border-radius:10px;color:var(--mmzi-soft);transition:color .2s}
.mmzi-tool:hover,.mmzi-tool.is-on,.mmzi-tool[aria-pressed="true"],.mmzi-tool[aria-selected="true"],.mmzi-tool[aria-checked="true"]{color:var(--mmzi-tx)}
.mmzi-tool:focus-visible{outline:2px solid var(--mmzi-a);outline-offset:1px}
.mmzi-tool svg{width:18px;height:18px}
.mmzi-bar{display:inline-flex;align-items:center;gap:2px;padding:5px;border-radius:14px;background:var(--mmzi-surf);box-shadow:0 0 0 1px var(--mmzi-line),var(--mmzi-sh)}
.mmzi-sep{width:1px;height:20px;margin:0 4px;background:var(--mmzi-line)}
`;
export interface ZiPuck {
  to(el: Element | null, instant?: boolean): void;
  readonly target: Element | null;
  stop(): void;
}
/** The travelling highlight, living in `layer` (position:relative). `pad` grows it around the tool. */
export function ziPuck(root: HTMLElement, layer: HTMLElement, pad = 0): ZiPuck {
  layer.classList.add('mmzi-layer');
  const el = ziEl('span', 'mmzi-puck', null, { 'aria-hidden': 'true' });
  layer.prepend(el);
  const inner = ziEl('i', '', el);
  const X = ziSpring(0, 300, 26), Y = ziSpring(0, 300, 26), W = ziSpring(0, 300, 26), H = ziSpring(0, 300, 26), O = ziSpring(0, 300, 26);
  let target: Element | null = null;
  const rectOf = (t: Element) => {
    const lr = layer.getBoundingClientRect(), r = t.getBoundingClientRect(), k = lr.width / (layer.offsetWidth || 1) || 1;
    return { x: (r.left - lr.left) / k - pad, y: (r.top - lr.top) / k - pad, w: r.width / k + pad * 2, h: r.height / k + pad * 2 };
  };
  const render = () => {
    // stretch along the direction of travel, thinner across it, so it reads as one body moving
    const sx = 1 + Math.min(0.22, Math.abs(X.v) / 5200), sy = 1 + Math.min(0.22, Math.abs(Y.v) / 5200);
    el.style.transform = `translate(${X.x.toFixed(2)}px,${Y.x.toFixed(2)}px)`;
    el.style.width = Math.max(0, W.x).toFixed(2) + 'px';
    el.style.height = Math.max(0, H.x).toFixed(2) + 'px';
    inner.style.transform = `scale(${(sx / Math.sqrt(sy)).toFixed(3)},${(sy / Math.sqrt(sx)).toFixed(3)})`;
    el.style.opacity = String(Math.max(0, Math.min(1, O.x)));
  };
  const loop = ziLoop(root, (dt) => {
    if (target && target.isConnected) {
      const r = rectOf(target);
      (X.to = r.x), (Y.to = r.y), (W.to = r.w), (H.to = r.h);
    }
    const m = [X.step(dt), Y.step(dt), W.step(dt), H.step(dt), O.step(dt)].some(Boolean);
    render();
    return m;
  });
  const ro = new ResizeObserver(() => target && puck.to(target, true));
  ro.observe(layer);
  const puck: ZiPuck = {
    get target() {
      return target;
    },
    to(t, instant = ziReduced()) {
      const was = !target;
      target = t;
      O.to = t ? 1 : 0;
      if (t) {
        const r = rectOf(t);
        (X.to = r.x), (Y.to = r.y), (W.to = r.w), (H.to = r.h);
        // appearing from nothing: start on the tool, small, then grow
        if (was || instant) X.snap(r.x), Y.snap(r.y), instant ? (W.snap(r.w), H.snap(r.h)) : ((W.x = r.w * 0.6), (H.x = r.h * 0.6), (X.x = r.x + r.w * 0.2), (Y.x = r.y + r.h * 0.2));
      }
      if (instant) O.snap(O.to);
      render();
      loop.kick();
    },
    stop: () => (loop.stop(), ro.disconnect()),
  };
  return puck;
}
/** Arrow-key roving focus over `items` (wraps). `axis` 'x' uses Left/Right, 'y' Up/Down, 'both' either. */
export function ziRove(container: HTMLElement, items: () => HTMLElement[], axis: 'x' | 'y' | 'both' = 'x', onMove?: (el: HTMLElement) => void) {
  const set = (cur: HTMLElement) => items().forEach((b) => (b.tabIndex = b === cur ? 0 : -1));
  container.addEventListener('keydown', (e) => {
    const list = items(), i = list.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    const fw = (axis !== 'y' && e.key === 'ArrowRight') || (axis !== 'x' && e.key === 'ArrowDown');
    const bk = (axis !== 'y' && e.key === 'ArrowLeft') || (axis !== 'x' && e.key === 'ArrowUp');
    let n = -1;
    if (fw) n = (i + 1) % list.length;
    else if (bk) n = (i - 1 + list.length) % list.length;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = list.length - 1;
    if (n < 0) return;
    e.preventDefault();
    set(list[n]!);
    list[n]!.focus();
    onMove?.(list[n]!);
  });
  const first = items()[0];
  if (first) set(first);
  return set;
}
const ZI_ICON: Record<string, string> = {
  bold: '<path d="M6 4h5a3 3 0 0 1 0 6H6zM6 10h6a3 3 0 0 1 0 6H6z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
  italic: '<path d="M8.5 4h7M4.5 16h7M12 4 8 16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  underline: '<path d="M6 3.5v6a4 4 0 0 0 8 0v-6M5 17h10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  strike: '<path d="M4 10h12M13.5 6.2C13 4.9 11.7 4 10 4 7.9 4 6.5 5.1 6.5 6.6c0 1 .6 1.7 1.7 2.2M7 13.6c.6 1.5 1.9 2.4 3.6 2.4 2.2 0 3.6-1.1 3.6-2.7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  left: '<path d="M3.5 5h13M3.5 9h8M3.5 13h13M3.5 17h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  center: '<path d="M3.5 5h13M6 9h8M3.5 13h13M6 17h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  right: '<path d="M3.5 5h13M8.5 9h8M3.5 13h13M8.5 17h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  link: '<path d="M8.3 11.7a3.3 3.3 0 0 0 4.7 0l2.4-2.4a3.3 3.3 0 0 0-4.7-4.7l-.9.9M11.7 8.3a3.3 3.3 0 0 0-4.7 0l-2.4 2.4a3.3 3.3 0 0 0 4.7 4.7l.9-.9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  mark: '<path d="M4 16.5h6M7.5 13.5l-1.8.5.5-1.8 7.7-7.7a1.1 1.1 0 0 1 1.6 0l-.2-.2a1.1 1.1 0 0 1 0 1.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>',
  comment: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3h0A1.5 1.5 0 0 1 4 11.5z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  image: '<rect x="3.5" y="4.5" width="13" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m4 14 4-4 3 3 2-2 3 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="13" cy="8" r="1.2" fill="currentColor"/>',
  home: '<path d="M3.5 9.2 10 4l6.5 5.2V16a1 1 0 0 1-1 1H12v-4.5H8V17H4.5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  search: '<circle cx="9" cy="9" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m13 13 3.5 3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  heart: '<path d="M10 16.2s-6-3.6-6-8A3.3 3.3 0 0 1 10 6a3.3 3.3 0 0 1 6 2.2c0 4.4-6 8-6 8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  bag: '<path d="M5 7h10l-.8 9.2a1 1 0 0 1-1 .8H6.8a1 1 0 0 1-1-.8zM7.5 7V6a2.5 2.5 0 0 1 5 0v1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  user: '<circle cx="10" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 16.5a5.5 5.5 0 0 1 11 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  plus: '<path d="M10 4.5v11M4.5 10h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  camera: '<path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h1.8L8 4.5h4L13.2 6H15a1.5 1.5 0 0 1 1.5 1.5V14A1.5 1.5 0 0 1 15 15.5H5A1.5 1.5 0 0 1 3.5 14z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="10" cy="10.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  note: '<path d="M5.5 3.5h6l3 3v10h-9z M11.5 3.5v3h3 M7.5 10.5h5 M7.5 13.5h3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>',
  mic: '<rect x="7.5" y="3.5" width="5" height="8.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 10a5 5 0 0 0 10 0M10 15v2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
};
export const ziIcon = (k: string) => `<svg viewBox="0 0 20 20" aria-hidden="true">${ZI_ICON[k] ?? ''}</svg>`;
// ---- end Toolbelt kit ----
export function createSlashMenu(host: HTMLElement, opts: SlashMenuOptions = {}): SlashMenu {
  ziInjectCss(ZI_KIT_CSS);
  if (!document.getElementById('mmzim-css')) ziCss('mmzim-css', CSS);
  const blocks = opts.blocks ?? [
    { name: 'Heading', hint: 'Big section title' },
    { name: 'Bulleted list', hint: 'Simple list' },
    { name: 'Quote', hint: 'Set a quote apart' },
    { name: 'Code', hint: 'Monospace block' },
    { name: 'Divider', hint: 'A thin rule' },
  ];
  const root = ziEl('div', 'mmzi mmzim', host);
  const page = ziEl('div', 'mmzim__page', root, { 'aria-live': 'polite' });
  const uid = 'mmzim' + Math.random().toString(36).slice(2, 7);
  const input = ziEl('input', 'mmzim__in', root, { type: 'text', role: 'combobox', 'aria-expanded': 'false', 'aria-controls': uid, 'aria-autocomplete': 'list', placeholder: 'Type / to add a block', 'aria-label': 'Add a block' });
  const menu = ziEl('div', 'mmzim__menu', root, { role: 'listbox', id: uid, hidden: '' });
  const rows = blocks.map((b, i) => {
    const o = ziEl('div', 'mmzim__o', menu, { role: 'option', id: `${uid}o${i}`, 'aria-selected': 'false' });
    ziEl('span', '', o, {}, b.name);
    ziEl('small', '', o, {}, b.hint);
    o.addEventListener('pointerdown', (e) => e.preventDefault());
    o.addEventListener('click', () => insert(i, true));
    o.addEventListener('pointerenter', () => setActive(i));
    return o;
  });
  const none = ziEl('div', 'mmzim__none', menu, {}, 'No blocks match');
  const puck = ziPuck(root, menu);
  let active = 0, open = false;
  const visible = () => rows.map((r, i) => (r.hidden ? -1 : i)).filter((i) => i >= 0);
  const setActive = (i: number) => {
    active = i;
    rows.forEach((r, k) => r.setAttribute('aria-selected', String(k === i)));
    input.setAttribute('aria-activedescendant', `${uid}o${i}`);
    puck.to(rows[i] ?? null);
  };
  const filter = () => {
    const q = input.value.slice(1).toLowerCase();
    rows.forEach((r, i) => (r.hidden = !blocks[i]!.name.toLowerCase().includes(q)));
    const v = visible();
    none.hidden = v.length > 0;
    if (!v.includes(active)) setActive(v[0] ?? -1);
    else puck.to(rows[active]!);
  };
  const setOpen = (v: boolean) => {
    open = v;
    menu.hidden = !v;
    input.setAttribute('aria-expanded', String(v));
    if (v) filter();
    else puck.to(null), input.removeAttribute('aria-activedescendant');
  };
  const insert = (i: number, user: boolean) => {
    const b = blocks[i];
    if (!b) return;
    const el =
      b.name === 'Heading' ? Object.assign(document.createElement('h4'), { textContent: 'Opening hours' })
      : b.name === 'Bulleted list' ? Object.assign(document.createElement('ul'), { innerHTML: '<li>Mon to Fri, 8 to 18</li><li>Sat, 9 to 14</li>' })
      : b.name === 'Quote' ? Object.assign(document.createElement('blockquote'), { textContent: 'Best croissant in the old town.' })
      : b.name === 'Code' ? Object.assign(document.createElement('code'), { textContent: 'open: "08:00"' })
      : document.createElement('hr');
    page.appendChild(el);
    while (page.children.length > 3) page.firstElementChild!.remove();
    input.value = '';
    setOpen(false);
    if (user) opts.onInsert?.(b.name);
  };
  input.addEventListener('input', () => setOpen(input.value.startsWith('/')));
  input.addEventListener('keydown', (e) => {
    if (!open) return;
    const v = visible(), i = v.indexOf(active);
    if (e.key === 'ArrowDown') (e.preventDefault(), setActive(v[(i + 1) % v.length] ?? active));
    else if (e.key === 'ArrowUp') (e.preventDefault(), setActive(v[(i - 1 + v.length) % v.length] ?? active));
    else if (e.key === 'Enter') (e.preventDefault(), insert(active, true));
    else if (e.key === 'Escape') setOpen(false);
  });
  input.addEventListener('blur', () => setTimeout(() => document.activeElement !== input && setOpen(false), 0));
  const unTheme = ziTheme(root, opts.dark, () => {});
  let step = 0;
  const plan: (() => void)[] = [() => ((input.value = '/'), setOpen(true), setActive(0)), () => setActive(1), () => setActive(2), () => ((input.value = '/co'), filter()), () => insert(active, false), () => ((input.value = '/'), setOpen(true), setActive(0)), () => insert(0, false)];
  const stopAuto = ziAutoplay(root, opts.autoplay, () => plan[step++ % plan.length]!());
  return { destroy: () => (stopAuto(), unTheme(), puck.stop(), root.remove()) };
}
