/*!
 * Mode Toggle · Motionmart · Livery pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A light and dark switch that changes the whole page. The sun's rays fold in and a shadow slides across
 * it to make a moon, while the dark theme opens over the page in a circle that starts at the toggle.
 * "Match my device" follows prefers-color-scheme. A real switch (role="switch"), with reduced motion.
 * No dependencies.
 */

export interface ModeToggleOptions {
  /** Start in dark mode. */
  night?: boolean;
  dark?: boolean;
  autoplay?: boolean;
  onChange?: (mode: 'light' | 'dark' | 'system') => void;
}

export interface ModeToggle {
  set(mode: 'light' | 'dark' | 'system'): void;
  destroy(): void;
}

const CSS = `
.mmlvc__bar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px}
.mmlvc__tg{position:relative;width:76px;height:40px;border-radius:20px;background:#d9e7f5;box-shadow:inset 0 0 0 1px rgb(0 0 0/.08);transition:background-color .5s}
.mmlvc__tg[aria-checked="true"]{background:#1d2133}
.mmlvc__knob{position:absolute;left:4px;top:4px;width:32px;height:32px;transition:transform .55s cubic-bezier(.3,1.35,.45,1)}
.mmlvc__tg[aria-checked="true"] .mmlvc__knob{transform:translateX(36px) rotate(-30deg)}
.mmlvc__knob > svg{width:100%;height:100%;overflow:visible}
.mmlvc__rays{transform-origin:16px 16px;transition:transform .5s cubic-bezier(.3,1.3,.5,1),opacity .3s}
.mmlvc__tg[aria-checked="true"] .mmlvc__rays{transform:scale(.4) rotate(45deg);opacity:0}
.mmlvc__disc{transition:fill .45s}
.mmlvc__bite{transition:transform .55s cubic-bezier(.3,1.2,.4,1)}
.mmlvc__tg[aria-checked="true"] .mmlvc__bite{transform:translate(-12px,9px)}
.mmlvc__sys{display:flex;align-items:center;gap:10px;font-size:13px}
`;
function injectCss() {
  if (document.getElementById('mmlvc-css')) return;
  const s = document.createElement('style');
  s.id = 'mmlvc-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

// ---- Livery kit (theme engine: colour maths, contrast, theme model, live preview page, circular wipe) ----
const LIVERY_CSS = `
.mmlv,.mmlv *,.mmlv *::before,.mmlv *::after{box-sizing:border-box}
.mmlv{--mmlv-a:var(--livery-accent,#c026d3);--mmlv-ink:var(--livery-ink,#ffffff);--mmlv-bg:#f6f5f8;--mmlv-card:#ffffff;--mmlv-card2:#eeedf2;--mmlv-text:#17151c;--mmlv-soft:#625e6d;--mmlv-line:rgb(23 21 28/.1);--mmlv-at:color-mix(in srgb,var(--mmlv-a) 80%,#17151c);--mmlv-sh:0 1px 2px rgb(23 21 28/.06),0 18px 40px -24px rgb(23 21 28/.35);--mmlv-num:"SF Pro Display",-apple-system,"Segoe UI Variable Display","Segoe UI",Roboto,"Helvetica Neue",system-ui,sans-serif;position:relative;width:440px;max-width:100%;padding:16px;border-radius:24px;background:var(--mmlv-bg);color:var(--mmlv-text);font:14px/1.45 var(--mm-font-body,system-ui,sans-serif);box-shadow:var(--mmlv-sh),inset 0 0 0 1px var(--mmlv-line);isolation:isolate;-webkit-tap-highlight-color:transparent}
.mmlv.mmlv--dark{--mmlv-bg:#16151a;--mmlv-card:#1f1e25;--mmlv-card2:#2a2931;--mmlv-text:#f1eff6;--mmlv-soft:#a6a2b3;--mmlv-line:rgb(241 239 246/.1);--mmlv-at:color-mix(in srgb,var(--mmlv-a) 55%,#fff);--mmlv-sh:0 0 0 1px rgb(255 255 255/.06),0 24px 50px -24px rgb(0 0 0/.7)}
:where(.mmlv) button,:where(.mmlv) input{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0}
:where(.mmlv) button{cursor:pointer}
.mmlv button:focus-visible,.mmlv [tabindex]:focus-visible,.mmlv input:focus-visible{outline:2px solid var(--mmlv-at);outline-offset:2px}
.mmlv__hd{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:2px 2px 12px}
.mmlv__hd > b{font-size:15px;font-weight:500}
.mmlv__hd > span{font-size:12.5px;color:var(--mmlv-soft)}
.mmlv__lbl{font-size:12px;font-weight:600;color:var(--mmlv-soft)}
.mmlv__row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.mmlv__chip{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:16px;background:var(--mmlv-card);box-shadow:inset 0 0 0 1px var(--mmlv-line);font-size:12.5px;font-weight:500;white-space:nowrap;transition:background-color .2s,color .2s,box-shadow .2s,transform .25s cubic-bezier(.3,1.5,.5,1)}
.mmlv__chip:active{transform:scale(.95)}
.mmlv__chip[aria-pressed="true"],.mmlv__chip[aria-checked="true"]{background:var(--mmlv-text);color:var(--mmlv-bg);box-shadow:none}
.mmlv__btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;height:38px;padding:0 15px;border-radius:12px;background:var(--mmlv-a);color:var(--mmlv-ink);font-size:13.5px;font-weight:600;white-space:nowrap;transition:transform .25s cubic-bezier(.3,1.5,.5,1),filter .2s}
.mmlv__btn:active{transform:scale(.96)}
.mmlv__btn--soft{background:var(--mmlv-card);color:var(--mmlv-text);box-shadow:inset 0 0 0 1px var(--mmlv-line)}
.mmlv__btn > svg{width:16px;height:16px}
.mmlv__sw{width:30px;height:30px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1px rgb(0 0 0/.14);transition:transform .3s cubic-bezier(.3,1.6,.5,1),box-shadow .2s}
.mmlv__sw:hover{transform:scale(1.08)}
.mmlv__sw[aria-checked="true"],.mmlv__sw[aria-pressed="true"]{box-shadow:inset 0 0 0 1px rgb(0 0 0/.14),0 0 0 2px var(--mmlv-bg),0 0 0 4px var(--mmlv-text)}
.mmlv__num{font-family:var(--mmlv-num);font-weight:300;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.mmlv__range{position:relative;height:28px;touch-action:none;cursor:pointer}
.mmlv__range::before{content:"";position:absolute;left:0;right:0;top:12px;height:4px;border-radius:2px;background:var(--mmlv-card2)}
.mmlv__range > i{position:absolute;left:0;top:12px;width:100%;height:4px;border-radius:2px;background:var(--mmlv-text);transform-origin:left}
.mmlv__range > b{position:absolute;top:3px;width:22px;height:22px;margin-left:-11px;border-radius:50%;background:var(--mmlv-card);box-shadow:0 2px 6px rgb(0 0 0/.25),inset 0 0 0 6px var(--mmlv-text)}
/* the preview page: everything inside reads the theme variables */
.mmlv__pv{position:relative;overflow:hidden;border-radius:16px;box-shadow:inset 0 0 0 1px var(--mmlv-line)}
.mmlv__page{--t-bg:#fbfaf7;--t-surface:#ffffff;--t-text:#1b1a17;--t-soft:#6b6860;--t-accent:#c026d3;--t-on:#fff;--t-second:#2f6f6a;--t-line:rgb(0 0 0/.09);--t-r:12px;--t-gap:12px;--t-head:var(--mm-font-display,system-ui,sans-serif);--t-body:var(--mm-font-body,system-ui,sans-serif);--t-shadow:0 10px 24px -16px rgb(0 0 0/.35);position:relative;display:grid;gap:var(--t-gap);padding:calc(var(--t-gap) * 1.2);background:var(--t-bg);color:var(--t-text);font:12.5px/1.45 var(--t-body)}
.mmlv__page > nav{display:flex;align-items:center;gap:10px}
.mmlv__page > nav > b{font:600 13px var(--t-head);letter-spacing:-.01em}
.mmlv__page > nav > span{font-size:11px;color:var(--t-soft)}
.mmlv__page > nav > i{margin-left:auto;height:22px;padding:0 10px;border-radius:calc(var(--t-r) * .7);background:var(--t-accent);color:var(--t-on);font:600 10.5px/22px var(--t-body);font-style:normal}
.mmlv__page h4{margin:4px 0 0;font:400 22px/1.12 var(--t-head);letter-spacing:-.02em;color:var(--t-text)}
.mmlv__page h4 > em{font-style:normal;color:var(--t-accent)}
.mmlv__page p{margin:0;color:var(--t-soft);font-size:11.5px}
.mmlv__page > .mmlv__acts{display:flex;gap:6px}
.mmlv__page > .mmlv__acts > i{height:28px;padding:0 12px;border-radius:var(--t-r);background:var(--t-accent);color:var(--t-on);font:600 11px/28px var(--t-body);font-style:normal}
.mmlv__page > .mmlv__acts > i + i{background:transparent;color:var(--t-text);box-shadow:inset 0 0 0 1px var(--t-line)}
.mmlv__page > .mmlv__cards{display:grid;grid-template-columns:1fr 1fr 1fr;gap:var(--t-gap)}
.mmlv__page > .mmlv__cards > div{display:grid;gap:5px;padding:calc(var(--t-gap) * .9);border-radius:var(--t-r);background:var(--t-surface);box-shadow:var(--t-shadow),inset 0 0 0 1px var(--t-line)}
.mmlv__page > .mmlv__cards > div > i{width:22px;height:22px;border-radius:calc(var(--t-r) * .6);background:var(--t-second)}
.mmlv__page > .mmlv__cards > div:nth-child(2) > i{background:var(--t-accent)}
.mmlv__page > .mmlv__cards > div > b{font:500 11.5px var(--t-head)}
.mmlv__page > .mmlv__cards > div > span{font-size:10.5px;color:var(--t-soft)}
.mmlv__wipe{position:absolute;inset:0;z-index:2;pointer-events:none;will-change:clip-path}
.mmlv-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.mmlv *{transition-duration:.01s!important;animation:none!important}}
`;
export function liveryInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmlv-css')) return;
  const s = document.createElement('style');
  s.id = 'mmlv-css';
  s.textContent = LIVERY_CSS;
  document.head.appendChild(s);
}
export const lvReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const lvClamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lvEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export function lvSpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
export function lvLoop(el: Element, frame: (dt: number, t: number) => void) {
  let raf = 0, last = performance.now(), t = 0, on = true;
  const io = new IntersectionObserver(([e]) => {
    const was = on;
    on = !!e?.isIntersecting;
    if (on && !was) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(el);
  function tick(now: number) {
    if (!on) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    frame(dt, t);
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
  return () => {
    on = false;
    cancelAnimationFrame(raf);
    io.disconnect();
  };
}
export function lvTimers() {
  const ids = new Set<number>();
  return {
    after(ms: number, fn: () => void) {
      const id = window.setTimeout(() => (ids.delete(id), fn()), ms);
      ids.add(id);
      return id;
    },
    clear() {
      ids.forEach((i) => clearTimeout(i));
      ids.clear();
    },
  };
}
/** A looped demo script that stops for good once someone touches the component. */
export function lvScript(root: HTMLElement, timers: ReturnType<typeof lvTimers>, seq: [number, () => void][]) {
  let n = 0, live = true;
  root.addEventListener('pointerdown', (e) => e.isTrusted && (live = false), { once: true });
  root.addEventListener('keydown', (e) => e.isTrusted && (live = false), { once: true });
  const next = () => {
    if (!live) return;
    const [ms, fn] = seq[n++ % seq.length]!;
    timers.after(ms, () => live && (fn(), next()));
  };
  next();
}
export function lvRoot(cls: string, label: string, dark = false): HTMLElement {
  liveryInjectCss();
  const r = document.createElement('div');
  r.className = `mmlv${dark ? ' mmlv--dark' : ''} ${cls}`;
  r.setAttribute('role', 'group');
  r.setAttribute('aria-label', label);
  return r;
}
const LV_IC: Record<string, string> = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>',
  shuffle: '<path d="M4 7h3c4 0 6 10 10 10h3M4 17h3c1.6 0 2.8-1.6 3.8-3.6M17 7h3M17 4l3 3-3 3M17 14l3 3-3 3"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  unlock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 7.7-1.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  warn: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17v.5"/>',
};
export const lvIcon = (k: string, size = 16) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LV_IC[k] ?? ''}</svg>`;
/* ---------- colour maths ---------- */
export type LvRGB = [number, number, number];
export function lvHex(rgb: LvRGB) {
  return `#${rgb.map((v) => Math.round(lvClamp(v, 0, 255)).toString(16).padStart(2, '0')).join('')}`;
}
export function lvRgb(hex: string): LvRGB {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  const n = m ? parseInt(m[1]!, 16) : 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
export function lvHsl(hex: string): [number, number, number] {
  const [r, g, b] = lvRgb(hex).map((v) => v / 255) as LvRGB;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
export function lvFromHsl(h: number, s: number, l: number) {
  h = ((h % 360) + 360) % 360;
  const k = (n: number) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return lvHex([f(0) * 255, f(8) * 255, f(4) * 255]);
}
export function lvLum(hex: string) {
  const lin = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const [r, g, b] = lvRgb(hex);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
/** WCAG contrast ratio between two hex colours. */
export function lvContrast(a: string, b: string) {
  const x = lvLum(a), y = lvLum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
/** The readable text colour on a fill. */
export const lvOn = (hex: string) => (lvContrast(hex, '#ffffff') >= lvContrast(hex, '#111111') ? '#ffffff' : '#111111');
export function lvMix(a: string, b: string, t: number) {
  const x = lvRgb(a), y = lvRgb(b);
  return lvHex([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t]);
}
/* ---------- the theme model ---------- */
export interface LvTheme { name?: string; bg: string; surface: string; text: string; soft: string; accent: string; second: string; dark: boolean; radius: number; gap: number; head: string; body: string; shadow: number }
export const LV_FONTS: Record<string, string> = {
  grotesk: 'var(--mm-font-display,system-ui,sans-serif)', system: 'system-ui,"Segoe UI",Roboto,sans-serif', serif: '"Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif', classic: 'Georgia,"Times New Roman",serif', humanist: '"Trebuchet MS","Segoe UI",sans-serif', mono: 'ui-monospace,"Cascadia Code","SF Mono",Consolas,monospace', rounded: '"Nunito","Segoe UI Rounded","Arial Rounded MT Bold",system-ui,sans-serif',
};
export const lvTheme = (p: Partial<LvTheme> = {}): LvTheme => ({ bg: '#fbfaf7', surface: '#ffffff', text: '#1b1a17', soft: '#6b6860', accent: '#c026d3', second: '#2f6f6a', dark: false, radius: 12, gap: 12, head: 'grotesk', body: 'system', shadow: 0.35, ...p });
/** Build a full light or dark theme from a 60 (background), 30 (second) and 10 (accent) colour. */
export function lvFrom6030(c60: string, c30: string, c10: string, dark = false): Partial<LvTheme> {
  const bg = dark ? lvMix(c60, '#0d0c10', 0.86) : lvMix(c60, '#ffffff', 0.86);
  const surface = dark ? lvMix(c60, '#1a1920', 0.82) : lvMix(c60, '#ffffff', 0.95);
  const text = dark ? lvMix(c60, '#f6f4fa', 0.92) : lvMix(c60, '#14131a', 0.9);
  return { bg, surface, text, soft: lvMix(text, bg, 0.42), accent: c10, second: c30, dark };
}
/** The CSS variables a theme writes. */
export function lvVars(t: LvTheme): Record<string, string> {
  return {
    '--t-bg': t.bg, '--t-surface': t.surface, '--t-text': t.text, '--t-soft': t.soft, '--t-accent': t.accent, '--t-on': lvOn(t.accent), '--t-second': t.second,
    '--t-line': t.dark ? 'rgb(255 255 255/.1)' : 'rgb(0 0 0/.09)', '--t-r': `${t.radius}px`, '--t-gap': `${t.gap}px`, '--t-head': LV_FONTS[t.head] ?? t.head, '--t-body': LV_FONTS[t.body] ?? t.body,
    '--t-shadow': t.shadow > 0.01 ? `0 ${Math.round(4 + t.shadow * 16)}px ${Math.round(10 + t.shadow * 30)}px -${Math.round(8 + t.shadow * 10)}px rgb(0 0 0/${(t.dark ? 0.6 : 0.18 + t.shadow * 0.3).toFixed(2)})` : 'none',
  };
}
export function lvWrite(el: HTMLElement, t: LvTheme) {
  Object.entries(lvVars(t)).forEach(([k, v]) => el.style.setProperty(k, v));
}
/** The mini page every item previews its theme on. */
export function lvPage(brand = 'Northwind', head = 'Ship the <em>calm</em> version.', lead = 'Plans, docs and a team inbox in one quiet place.') {
  return `<div class="mmlv__page" data-page aria-hidden="true"><nav><b>${lvEsc(brand)}</b><span>Product</span><span>Pricing</span><i>Start free</i></nav><h4>${head}</h4><p>${lvEsc(lead)}</p><div class="mmlv__acts"><i>Try it free</i><i>See a demo</i></div><div class="mmlv__cards"><div><i></i><b>Plans</b><span>Weekly goals</span></div><div><i></i><b>Docs</b><span>Shared notes</span></div><div><i></i><b>Inbox</b><span>One thread</span></div></div></div>`;
}
/**
 * Re-theme a preview with a circular wipe: a copy of the page in the new theme opens over the old one from
 * the point (x, y in the preview's own pixels), then becomes the page. Reduced motion: an instant swap.
 */
export function lvWipe(box: HTMLElement, t: LvTheme, at?: [number, number], ms = 700, done?: () => void) {
  const page = box.querySelector<HTMLElement>('[data-page]')!;
  if (lvReduced() || !box.isConnected) {
    lvWrite(page, t);
    return done?.();
  }
  box.querySelectorAll('.mmlv__wipe').forEach((w) => w.remove());
  const copy = page.cloneNode(true) as HTMLElement;
  copy.classList.add('mmlv__wipe');
  copy.removeAttribute('data-page');
  lvWrite(copy, t);
  box.appendChild(copy);
  const w = box.clientWidth, h = box.clientHeight, [x, y] = at ?? [w / 2, h / 2];
  const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y));
  copy.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${r}px at ${x}px ${y}px)` }], { duration: ms, easing: 'cubic-bezier(.55,0,.2,1)' }).onfinish = () => {
    lvWrite(page, t);
    copy.remove();
    done?.();
  };
}
/** Point of an element's centre inside a box, in the box's own pixels (scaled hosts safe). */
export function lvAt(box: HTMLElement, el: Element): [number, number] {
  const b = box.getBoundingClientRect(), e = el.getBoundingClientRect(), k = b.width / (box.offsetWidth || 1) || 1;
  return [(e.left + e.width / 2 - b.left) / k, (e.top + e.height / 2 - b.top) / k];
}
/** A horizontal range control: returns set(value 0–1) and wires dragging and arrow keys. */
export function lvRange(el: HTMLElement, onInput: (v: number) => void, step = 0.05) {
  let v = 0, drag = false;
  const paint = () => {
    (el.querySelector(':scope > i') as HTMLElement).style.transform = `scaleX(${v.toFixed(4)})`;
    (el.querySelector(':scope > b') as HTMLElement).style.left = `${(v * 100).toFixed(2)}%`;
    el.setAttribute('aria-valuenow', String(Math.round(v * 100)));
  };
  const at = (cx: number) => {
    const r = el.getBoundingClientRect();
    v = lvClamp((cx - r.left) / r.width);
    paint();
    onInput(v);
  };
  el.addEventListener('pointerdown', (e) => ((drag = true), el.setPointerCapture(e.pointerId), at(e.clientX)));
  el.addEventListener('pointermove', (e) => drag && at(e.clientX));
  el.addEventListener('pointerup', () => (drag = false));
  el.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? step : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -step : 0;
    if (!d) return;
    e.preventDefault();
    v = lvClamp(v + d);
    paint();
    onInput(v);
  });
  return { set: (x: number) => ((v = lvClamp(x)), paint()) };
}
export const lvRangeHtml = (label: string, attr: string) => `<div class="mmlv__range" ${attr} role="slider" tabindex="0" aria-label="${lvEsc(label)}" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div>`;
// ---- end Livery kit ----
export function createModeToggle(host: HTMLElement, opts: ModeToggleOptions = {}): ModeToggle {
  const root = lvRoot('mmlvc', 'Light and dark mode', !!opts.dark);
  injectCss();
  const uid = `mmlvc${Math.random().toString(36).slice(2, 7)}`;
  let night = !!opts.night, sys = false;
  root.innerHTML = `
    <div class="mmlv__hd"><b>Appearance</b><span data-st></span></div>
    <div class="mmlv__pv" data-box>${lvPage('Lantern', 'Read late, <em>sleep</em> fine.', 'A reading list that dims itself after sunset.')}</div>
    <div class="mmlvc__bar"><button type="button" class="mmlvc__tg" role="switch" aria-checked="${night}" aria-label="Dark mode" data-tg><span class="mmlvc__knob"><svg viewBox="0 0 32 32" aria-hidden="true"><defs><mask id="${uid}"><rect width="32" height="32" fill="#fff"/><circle class="mmlvc__bite" cx="34" cy="2" r="9" fill="#000"/></mask></defs>
      <g class="mmlvc__rays" stroke="#f2a93b" stroke-width="2.4" stroke-linecap="round">${Array.from({ length: 8 }, (_v, i) => { const a = (i / 8) * Math.PI * 2; return `<line x1="${(16 + Math.cos(a) * 11).toFixed(1)}" y1="${(16 + Math.sin(a) * 11).toFixed(1)}" x2="${(16 + Math.cos(a) * 14.5).toFixed(1)}" y2="${(16 + Math.sin(a) * 14.5).toFixed(1)}"/>`; }).join('')}</g>
      <circle class="mmlvc__disc" cx="16" cy="16" r="8" mask="url(#${uid})" data-disc/></svg></span></button>
      <label class="mmlvc__sys"><span>Match my device</span><button type="button" class="mmlv__chip" aria-pressed="false" data-sys>Off</button></label></div>`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
  const timers = lvTimers();
  const box = $('[data-box]');
  const base = { accent: '#c026d3', second: '#2f6f6a' };
  const theme = (d: boolean) => lvTheme({ ...lvFrom6030('#e9e4ef', base.second, base.accent, d) });
  const mq = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const paint = (wipe: boolean) => {
    $('[data-tg]').setAttribute('aria-checked', String(night));
    ($('[data-disc]') as HTMLElement).style.fill = night ? '#e8e4f2' : '#f2a93b';
    $('[data-st]').textContent = sys ? `Following your device: ${night ? 'dark' : 'light'}` : night ? 'Dark' : 'Light';
    if (wipe) lvWipe(box, theme(night), lvAt(box, $('[data-tg]')), 760);
    else lvWrite(box.querySelector('[data-page]')!, theme(night));
  };
  const set = (m: 'light' | 'dark' | 'system') => {
    sys = m === 'system';
    $('[data-sys]').setAttribute('aria-pressed', String(sys));
    $('[data-sys]').textContent = sys ? 'On' : 'Off';
    const want = sys ? !!mq?.matches : m === 'dark';
    const changed = want !== night;
    night = want;
    paint(changed);
    opts.onChange?.(m);
  };
  $('[data-tg]').addEventListener('click', () => set(night ? 'light' : 'dark'));
  $('[data-sys]').addEventListener('click', () => set(sys ? (night ? 'dark' : 'light') : 'system'));
  const onSys = () => sys && set('system');
  mq?.addEventListener('change', onSys);
  paint(false);
  if (opts.autoplay) {
    lvScript(root, timers, [
      [1500, () => set('dark')],
      [2200, () => set('light')],
      [2000, () => set('dark')],
      [2000, () => set('light')],
    ]);
  }
  return {
    set,
    destroy() {
      mq?.removeEventListener('change', onSys);
      timers.clear();
      root.remove();
    },
  };
}


/** Recolor: Livery components read --livery-accent / --livery-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--livery-accent': accent, '--livery-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#ffffff' : '#ffffff';
}
