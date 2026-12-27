/*!
 * Home · Motionmart · Mise restaurant website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * Food photography is the layout. One dish, shot from above, fills two thirds of the screen; the restaurant's name and
 * tonight's seven courses are set beside it. Scroll and the evening moves course by course: the photograph cross-fades
 * to the next plate and its line on the menu lights. Below: the next service nights with what is left on each sitting,
 * the counter by the pass, the four seasons and the people who grow and catch it.
 */
export interface MiseHomeOptions {
  dark?: boolean;
  /** Walk through the courses on a timer (never scrolls the page). Stops when someone touches the page. */
  autoplay?: boolean;
  /** Show this course first (0–6). */
  course?: number;
  photos?: MSEPhotos;
  /** Base URL of the kit's fonts (default: the Motionmart CDN). */
  assets?: string;
  onNavigate?: (page: string) => void;
}
export interface MiseHome {
  course(i: number): void;
  destroy(): void;
}
const CSS = `
.mmmse .mmmsehm__hero{position:relative}
.mmmsehm__stage{position:sticky;top:var(--mse-nh,66px);height:calc(var(--mse-vh,100vh) - var(--mse-nh,66px));display:grid;grid-template-columns:minmax(0,64fr) minmax(0,36fr);overflow:hidden}
.mmmsehm__ph{position:relative;overflow:hidden;background:var(--m-bg2)}
.mmmsehm__ph > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.045);transition:opacity 1.1s var(--m-ease),transform 2.4s var(--m-ease)}
.mmmsehm__ph > img[data-on]{opacity:1;transform:none}
.mmmsehm__col{display:flex;flex-direction:column;min-width:0;padding:clamp(24px,3.2cqi,48px) clamp(20px,3.4cqi,52px) clamp(22px,2.6cqi,40px)}
.mmmsehm__name{font:400 min(clamp(64px,8.4cqi,136px),calc(var(--mse-vh,900px)*.15))/.9 var(--m-serif);letter-spacing:-.025em;margin:clamp(10px,1.4cqi,18px) 0 0 -.04em}
.mmmsehm__intro{margin-top:14px;max-width:34ch;color:var(--m-soft)}
.mmmsehm__menu{position:relative;margin-top:auto;padding-left:22px}
.mmmsehm__menu > li > button{display:block;width:100%;padding:min(7px,calc(var(--mse-vh,900px)*.007)) 0;font:400 min(clamp(18px,1.62cqi,25px),calc(var(--mse-vh,900px)*.027))/1.28 var(--m-serif);color:var(--m-faint);text-align:left;transition:color .7s var(--m-ease)}
.mmmsehm__menu > li > button:hover{color:var(--m-soft)}
.mmmsehm__menu > li > button[aria-current="step"]{color:var(--m-text)}
.mmmsehm__mk{position:absolute;left:0;top:0;width:12px;height:1px;background:var(--m-act);transition:transform .8s cubic-bezier(.3,.1,.2,1)}
.mmmsehm__now{display:grid;margin-top:16px;padding-left:22px;min-height:66px}
.mmmsehm__now > p{grid-area:1/1;font-size:13.5px;line-height:1.5;color:var(--m-soft);opacity:0;transform:translateY(6px);transition:opacity .7s var(--m-ease),transform .9s var(--m-ease)}
.mmmsehm__now > p[data-on]{opacity:1;transform:none}
.mmmsehm__now > p > span{display:block;color:var(--m-faint)}
.mmmsehm__foot{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:clamp(18px,2.4cqi,32px);padding-top:16px;border-top:1px solid var(--m-line)}
.mmmsehm__foot > p{font-size:13.5px;color:var(--m-soft)}
.mmmsehm__foot > p > b{font-weight:400;color:var(--m-text)}
/* the next nights */
.mmmsehm__nights{padding-top:clamp(80px,9cqi,140px);align-items:start}
.mmmsehm__nights > div:first-child{grid-column:1/span 4;display:grid;gap:18px;position:sticky;top:24px}
.mmmsehm__party{display:flex;align-items:center;gap:14px;margin-top:8px;font-size:14px;color:var(--m-soft)}
.mmmsehm__list{grid-column:6/span 7;border-top:1px solid var(--m-line2)}
.mmmsehm__night{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);align-items:baseline;gap:16px;padding:18px 0;border-bottom:1px solid var(--m-line)}
.mmmsehm__night > h3{font:400 clamp(20px,1.7cqi,25px)/1.2 var(--m-serif)}
.mmmsehm__night > h3 > small{display:block;font:400 12.5px var(--m-sans);color:var(--m-faint);margin-top:2px}
.mmmsehm__sit{display:grid;gap:2px;text-align:left;padding:2px 0}
.mmmsehm__sit > b{font:400 17px var(--m-sans);letter-spacing:.01em;transition:color .4s var(--m-ease)}
.mmmsehm__sit > span{font-size:13px;color:var(--m-soft)}
.mmmsehm__sit:hover > b{color:var(--m-act)}
.mmmsehm__sit:disabled{pointer-events:none}
.mmmsehm__sit:disabled > b,.mmmsehm__sit:disabled > span{color:var(--m-faint)}
/* the counter */
.mmmsehm__pass{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);margin-top:clamp(96px,11cqi,170px);align-items:end}
.mmmsehm__pass > figure{position:relative;height:clamp(420px,44cqi,660px);overflow:hidden}
.mmmsehm__pass > figure > img{width:100%;height:100%;object-fit:cover}
.mmmsehm__pass > div{display:grid;gap:18px;padding:0 clamp(20px,3.4cqi,48px) 6px clamp(28px,4cqi,64px);max-width:560px}
/* the seasons */
.mmmsehm__seasons{margin-top:clamp(96px,11cqi,170px);align-items:center}
.mmmsehm__seasons > div:first-child{grid-column:1/span 6}
.mmmsehm__sl{margin-top:clamp(24px,3cqi,40px);border-top:1px solid var(--m-line2)}
.mmmsehm__sl > li > button{display:grid;grid-template-columns:minmax(110px,1fr) minmax(0,2.2fr);gap:20px;align-items:baseline;width:100%;padding:18px 0;border-bottom:1px solid var(--m-line);text-align:left}
.mmmsehm__sl > li > button > b{font:400 clamp(26px,2.6cqi,40px)/1 var(--m-serif);transition:color .5s var(--m-ease)}
.mmmsehm__sl > li > button > span{font-size:14px;color:var(--m-soft)}
.mmmsehm__sl > li > button > span > em{display:block;font:400 12.5px var(--m-sans);font-style:normal;color:var(--m-faint);margin-bottom:2px}
.mmmsehm__sl > li > button[aria-pressed="true"] > b,.mmmsehm__sl > li > button:hover > b{color:var(--m-act)}
.mmmsehm__sf{grid-column:8/span 5;position:relative;aspect-ratio:4/5;overflow:hidden;background:var(--m-bg2)}
.mmmsehm__sf > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .9s var(--m-ease)}
.mmmsehm__sf > img[data-on]{opacity:1}
/* where it comes from */
.mmmsehm__from{margin-top:clamp(96px,11cqi,170px);align-items:start}
.mmmsehm__from > figure{grid-column:1/span 4;aspect-ratio:3/4;overflow:hidden}
.mmmsehm__from > figure > img{width:100%;height:100%;object-fit:cover}
.mmmsehm__from > div{grid-column:6/span 7;display:grid;gap:18px}
.mmmsehm__pl{margin-top:12px;border-top:1px solid var(--m-line2)}
.mmmsehm__pl > li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:20px;padding:14px 0;border-bottom:1px solid var(--m-line);font-size:14.5px}
.mmmsehm__pl > li > span:first-child{font:400 19px/1.3 var(--m-serif)}
.mmmsehm__pl > li > span:last-child{color:var(--m-soft)}
.mmmse--rm .mmmsehm__stage{position:relative}
@container (max-width:1000px){.mmmsehm__nights > div:first-child{grid-column:1/-1;position:static}.mmmsehm__list{grid-column:1/-1;margin-top:28px}.mmmsehm__seasons > div:first-child{grid-column:1/-1}.mmmsehm__sf{grid-column:1/-1;aspect-ratio:16/10;margin-top:28px}.mmmsehm__from > figure{grid-column:1/span 5}.mmmsehm__from > div{grid-column:7/span 6}}
@container (max-width:760px){
.mmmsehm__stage{grid-template-columns:1fr;grid-template-rows:calc(var(--mse-vh,100vh)*.38) minmax(0,1fr)}
.mmmsehm__col{padding:16px 18px 14px}
.mmmsehm__col > .mmmse-lab{font-size:12px}
.mmmsehm__name{font-size:clamp(46px,13cqi,64px);margin-top:4px}
.mmmsehm__intro,.mmmsehm__foot{display:none}
.mmmsehm__menu{margin-top:12px;padding-left:18px}
.mmmsehm__menu > li > button{font-size:18px;padding:3px 0;line-height:1.3}
.mmmsehm__now{padding-left:18px;margin-top:10px;min-height:44px}
.mmmsehm__now > p{font-size:12.5px}
.mmmsehm__now > p > span:last-child{display:none}
.mmmsehm__night{grid-template-columns:1fr 1fr;row-gap:10px}
.mmmsehm__night > h3{grid-column:1/-1}
.mmmsehm__pass{grid-template-columns:1fr}
.mmmsehm__pass > figure{height:320px}
.mmmsehm__pass > div{padding:28px 18px 0;max-width:none}
.mmmsehm__sl > li > button{grid-template-columns:1fr;gap:6px}
.mmmsehm__from > figure{grid-column:1/-1;aspect-ratio:4/3}
.mmmsehm__from > div{grid-column:1/-1;margin-top:28px}
.mmmsehm__pl > li{grid-template-columns:1fr;gap:2px}}
`;
// ---- Mise kit (one engine for every Mise section or page) ----
// Batch 27 base (scripts/snippets/b27-base.tpl, 2026-12-09): PLUMBING ONLY. Owner 2026-12-09: "every website can be
// different from each other", so this file carries no visual chrome (no nav, buttons, headings, cards, footer, page
// change): each kit's engine draws its own. Here: a reset, focus ring, rolling digits, helpers, fonts, roots, links.
// The pack's engine defines MSE_THEME_CSS, MSE_PHOTOS, MSE_FACES, MSE_ASSETS, MSE_FONTS and MSE_Q.
const MSE_CSS = `
.mmmse,.mmmse *,.mmmse *::before,.mmmse *::after{box-sizing:border-box}
.mmmse{--mmmse-a:var(--mise-accent,#9e2b3a);--mmmse-ink:var(--mise-ink,#ffffff);position:relative;width:100%;min-width:0;container-type:inline-size;isolation:isolate;overflow:clip;-webkit-tap-highlight-color:transparent;text-wrap:pretty}
:where(.mmmse) button,:where(.mmmse) input,:where(.mmmse) select,:where(.mmmse) textarea{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;text-align:inherit;letter-spacing:inherit}
:where(.mmmse) button{cursor:pointer}
:where(.mmmse) h1,:where(.mmmse) h2,:where(.mmmse) h3,:where(.mmmse) h4,:where(.mmmse) p,:where(.mmmse) figure,:where(.mmmse) ul,:where(.mmmse) ol,:where(.mmmse) dl,:where(.mmmse) dd,:where(.mmmse) blockquote{margin:0}
:where(.mmmse) h1,:where(.mmmse) h2,:where(.mmmse) h3,:where(.mmmse) h4{font-weight:400}
:where(.mmmse) ul,:where(.mmmse) ol{padding:0;list-style:none}
:where(.mmmse) a{color:inherit}
.mmmse img{display:block;-webkit-user-drag:none;max-width:100%}
.mmmse canvas{display:block}
.mmmse [hidden]{display:none!important}
.mmmse :focus-visible{outline:2px solid var(--k-focus,currentColor);outline-offset:3px}
.mmmse-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.mmmse .mmmse__roll{display:inline-flex;align-items:flex-start;line-height:1.1em;white-space:nowrap}
.mmmse .mmmse__rd{display:inline-block;height:1.1em;line-height:1.1em;overflow:hidden;vertical-align:top}
.mmmse .mmmse__rd > span{display:flex;flex-direction:column;transition:transform var(--k-roll,.5s) var(--k-roll-ease,ease-out)}
.mmmse .mmmse__rd > span > span{height:1.1em;line-height:1.1em;text-align:center}
@media (prefers-reduced-motion:reduce){.mmmse *{transition-duration:.01s!important;animation-duration:.01s!important;animation-iteration-count:1!important}}
`;
/** Injects the kit CSS (plus the pack's own theme CSS) once per page. */
export function mseInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmmse-css')) return;
  const s = document.createElement('style');
  s.id = 'mmmse-css';
  s.textContent = MSE_CSS + MSE_THEME_CSS;
  document.head.appendChild(s);
}
/** Adds a section's own CSS once per page under <style id>. */
export function mseCss(id: string, css: string) {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const s = document.createElement('style');
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
export const mseReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const mseClamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mseLerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mseOut = (t: number) => 1 - (1 - mseClamp(t)) ** 3;
export const mseInOut = (t: number) => { const x = mseClamp(t); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
export const mseEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Seeded random, so every frame and every screenshot shows the same thing. */
export function mseRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296);
}
/** Deterministic hash 0..1 for demo data. */
export function mseHash(str: string) {
  let h = 2166136261;
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
/** A spring: s.to = target; s.step(dt) returns true while it is still moving. */
export function mseSpring(x = 0, k = 170, c = 20) {
  const s = {
    x, v: 0, to: x, k, c,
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
    snap(v: number) { s.x = s.to = v; s.v = 0; },
  };
  return s;
}
/** Frame loop that pauses off screen. frame(dt, t) returns false to sleep; kick() wakes it. */
export function mseLoop(el: Element, frame: (dt: number, t: number) => boolean | void) {
  let raf = 0, last = 0, seen = true, t = 0, dead = false;
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(([e]) => ((seen = !!e?.isIntersecting), seen && kick())) : null;
  io?.observe(el);
  function tick(now: number) {
    raf = 0;
    if (dead || !seen) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    if (frame(dt, t) !== false) raf = requestAnimationFrame(tick);
  }
  function kick() {
    if (raf || !seen || dead) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
  kick();
  return { kick, stop() { dead = true; cancelAnimationFrame(raf); io?.disconnect(); } };
}
/** Timers that die with the page. */
export function mseTimers() {
  const ids = new Set<number>();
  return {
    after(ms: number, fn: () => void) {
      const id = window.setTimeout(() => (ids.delete(id), fn()), ms);
      ids.add(id);
      return id;
    },
    clear() { ids.forEach((i) => clearTimeout(i)); ids.clear(); },
  };
}
export type MSETimers = ReturnType<typeof mseTimers>;
/** A scripted demo: steps of [delay ms, action], looped. It stops for good once a person touches the page. */
export function mseScript(root: HTMLElement, timers: MSETimers, seq: [number, () => void][], loop = true) {
  let n = 0, live = true;
  const stop = () => (live = false);
  root.addEventListener('pointerdown', (e) => e.isTrusted && stop(), { once: true });
  root.addEventListener('keydown', (e) => e.isTrusted && stop(), { once: true });
  root.addEventListener('wheel', (e) => e.isTrusted && stop(), { once: true, passive: true });
  const next = () => {
    if (!live || (!loop && n >= seq.length)) return;
    const [ms, fn] = seq[n++ % seq.length]!;
    timers.after(ms, () => live && (fn(), next()));
  };
  next();
  return stop;
}
/** Rolling digits for values that settle (counts, prices). Timers write plain text. */
export function mseRoll(el: HTMLElement, text: string) {
  if (el.dataset.t === text) return;
  const prev = el.dataset.t;
  el.dataset.t = text;
  el.setAttribute('aria-label', text);
  const cols = () => Array.from(el.children) as HTMLElement[];
  const sp = (ch: string) => (ch === ' ' ? '&nbsp;' : mseEsc(ch));
  if (mseReduced() || prev === undefined || prev.length !== text.length || cols().length !== text.length) {
    el.classList.add('mmmse__roll');
    el.innerHTML = [...text].map((ch) => (/\d/.test(ch) ? `<span class="mmmse__rd" aria-hidden="true"><span style="transform:translateY(-${+ch * 10}%)">${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>` : `<span aria-hidden="true">${sp(ch)}</span>`)).join('');
    return;
  }
  [...text].forEach((ch, i) => {
    const c = cols()[i]!;
    if (/\d/.test(ch) && c.classList.contains('mmmse__rd')) (c.firstElementChild as HTMLElement).style.transform = `translateY(-${+ch * 10}%)`;
    else if (c.textContent !== ch) c.innerHTML = sp(ch);
  });
}
/** Pointer position in the element's own pixels, correct on a scaled host (store stage, covers). */
export function msePt(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect();
  const k = r.width / ((el as HTMLElement).offsetWidth || r.width || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
/** An element's CSS size, kept current by one shared ResizeObserver (never read clientWidth per frame). */
const MSE_SIZES = new WeakMap<Element, [number, number]>();
let MSE_RO: ResizeObserver | null = null;
export function mseSize(el: Element): [number, number] {
  let s = MSE_SIZES.get(el);
  if (!s) {
    s = [(el as HTMLElement).clientWidth || 300, (el as HTMLElement).clientHeight || 200];
    MSE_SIZES.set(el, s);
    (MSE_RO ??= new ResizeObserver((es) => es.forEach((e) => MSE_SIZES.set(e.target, [Math.round(e.contentRect.width) || 300, Math.round(e.contentRect.height) || 200])))).observe(el);
  }
  return s;
}
/** A canvas sized to its box at the screen's density (at least 2x so it stays crisp when scaled). */
export function mseFit(cv: HTMLCanvasElement, w?: number, h?: number) {
  const sz = w == null || h == null ? mseSize(cv) : null;
  const W = w ?? sz![0], H = h ?? sz![1];
  const d = Math.min(3, Math.max(2, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1));
  if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
  const ctx = cv.getContext('2d')!;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  return { ctx, w: W, h: H, d };
}
/** A CSS custom property of an element (computed style reused for 400 ms, since canvases ask often). */
const MSE_VARS = new WeakMap<Element, { t: number; cs: CSSStyleDeclaration }>();
export function mseVar(el: Element, name: string, fb = '#888') {
  const now = typeof performance !== 'undefined' ? performance.now() : 0;
  let c = MSE_VARS.get(el);
  if (!c || now - c.t > 400) { c = { t: now, cs: getComputedStyle(el) }; MSE_VARS.set(el, c); }
  return c.cs.getPropertyValue(name).trim() || fb;
}
/** Icon registry: each kit adds its own drawn set with Object.assign(MSE_IC, {...}). */
export const MSE_IC: Record<string, string> = {};
export const mseIcon = (k: string, size = 20, sw = 1.6) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MSE_IC[k] ?? ''}</svg>`;
/** Unsplash demo photo URL for a key of the pack photo map; `photos` swaps in your own. */
export function mseSrc(photos: Partial<Record<string, string>> | undefined, key: string, w = 600, h = 0): string {
  const own = photos?.[key];
  if (own) return own;
  const id = (MSE_PHOTOS as Record<string, string>)[key] ?? '';
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}${MSE_FACES.has(key) ? '&crop=faces' : ''}&q=72`;
}
export function mseImg(photos: Partial<Record<string, string>> | undefined, key: string, alt: string, w = 600, h = 0, pos = '', cls = ''): string {
  return `<img${cls ? ` class="${cls}"` : ''} src="${mseSrc(photos, key, w, h)}" alt="${mseEsc(alt)}" loading="lazy" decoding="async" draggable="false"${pos ? ` style="object-position:${pos}"` : ''}>`;
}
/** Readable ink on the accent: whichever of white or the dark ink has more contrast. */
export function mseInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.06 ? '#ffffff' : '#ffffff';
}
/**
 * Recolor: every Mise part reads --mise-accent / --mise-ink, so set them on it or any parent.
 * accentStyle('#4a7dff') gives both, with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--mise-accent': accent, '--mise-ink': mseInk(accent) };
}
/** The kit's fonts (SIL Open Font License), served beside the kit: <assets>fonts/<file>-latin.woff2 and -latin-ext. */
export function mseFonts(assets?: string) {
  if (typeof document === 'undefined' || document.getElementById('mmmse-fonts')) return;
  const base = (assets ?? MSE_ASSETS).replace(/\/?$/, '/');
  const ur = {
    latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF',
  };
  const s = document.createElement('style');
  s.id = 'mmmse-fonts';
  s.textContent = (['latin', 'latin-ext'] as const).flatMap((k) => MSE_FONTS.map(([fam, file, w, style]) => `@font-face{font-family:'${fam}';font-style:${style ?? 'normal'};font-weight:${w};font-display:swap;src:url(${base}fonts/${file}-${k}.woff2) format('woff2');unicode-range:${ur[k]}}`)).join('\n');
  document.head.appendChild(s);
}
export interface MSEBase { dark?: boolean; assets?: string; photos?: MSEPhotos }
/** A section or page root: kit CSS + fonts once, the theme class, a region label and the key links go to. */
export function mseRoot(host: HTMLElement, cls: string, label: string, key: string, o: MSEBase, tag = 'section') {
  mseInjectCss();
  mseFonts(o.assets);
  const root = document.createElement(tag);
  root.className = `mmmse${(o.dark ?? MSE_DARK) ? ' mmmse--dark' : ''} ${cls}`;
  root.setAttribute('aria-label', label);
  root.dataset.mse = key;
  host.appendChild(root);
  return root;
}
/** The element that scrolls this one: the page, or the store frame it sits in. */
export function mseScroller(el: Element): HTMLElement | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 2) return p;
  }
  return null;
}
/** Scrolls to the Mise section with this key (data-mse) if it is on the page. Returns false when it is not. */
export function mseGo(from: HTMLElement, key: string) {
  if (typeof document === 'undefined') return false;
  const all = [...document.querySelectorAll<HTMLElement>(`[data-mse="${key}"]`)];
  const t = all.find((e) => from.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING) ?? all.find((e) => e !== from) ?? all[0];
  if (!t || t === from) return false;
  const sc = mseScroller(t);
  const top = t.getBoundingClientRect().top - (sc ? sc.getBoundingClientRect().top : 0);
  (sc ?? window).scrollBy({ top, behavior: mseReduced() ? 'auto' : 'smooth' });
  return true;
}
/**
 * Links: any [data-go] inside root. One-page kits scroll to the section; website kits call leave() (the kit's own page
 * change), which calls onNavigate at its midpoint. Reports the key either way.
 */
export function mseLinks(root: HTMLElement, onNavigate?: (key: string) => void, leave?: (key: string, from: HTMLElement, go: () => void) => void) {
  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-go]');
    if (!b || !root.contains(b)) return;
    if (b.tagName === 'A') e.preventDefault();
    const k = b.dataset.go!;
    if (leave) { leave(k, b, () => onNavigate?.(k)); return; }
    mseGo(root, k);
    onNavigate?.(k);
  });
}
/** Disclosure menu (phones): aria-expanded, focus into the panel, Escape and outside clicks close it. No styling. */
let MSE_MENUS = 0;
export function mseMenu(root: HTMLElement, btn: HTMLElement | null, panel: HTMLElement | null, onToggle?: (open: boolean) => void) {
  if (!btn || !panel) return;
  panel.id ||= `mmmse-menu-${++MSE_MENUS}`;
  btn.setAttribute('aria-controls', panel.id);
  btn.setAttribute('aria-expanded', 'false');
  const set = (open: boolean, back = false) => {
    if (panel.hasAttribute('data-open') === open) return;
    panel.toggleAttribute('data-open', open);
    btn.setAttribute('aria-expanded', String(open));
    onToggle?.(open);
    if (open) panel.querySelector<HTMLElement>('button,a,[tabindex]')?.focus({ preventScroll: true });
    else if (back) btn.focus({ preventScroll: true });
  };
  btn.addEventListener('click', () => set(!panel.hasAttribute('data-open')));
  root.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.hasAttribute('data-open')) { e.stopPropagation(); set(false, true); } });
  root.addEventListener('click', (e) => { const t = e.target as Node; if (panel.hasAttribute('data-open') && !panel.contains(t) && !btn.contains(t)) set(false); if ((t as Element).closest?.('[data-go]') && panel.contains(t)) set(false); });
}
/** A radiogroup with a roving tab stop: click and arrow keys; set(v) moves the selection without calling back. */
export function mseRadio(g: HTMLElement, on: (v: string) => void, sel = '[role="radio"]') {
  const opts = () => [...g.querySelectorAll<HTMLElement>(sel)];
  const set = (v: string) => opts().forEach((o) => { const on2 = o.dataset.v === v; o.setAttribute('aria-checked', String(on2)); o.tabIndex = on2 ? 0 : -1; });
  g.addEventListener('click', (e) => { const o = (e.target as Element).closest<HTMLElement>(sel); if (!o || !g.contains(o)) return; set(o.dataset.v!); on(o.dataset.v!); });
  g.addEventListener('keydown', (e) => {
    const list = opts(), i = list.findIndex((o) => o.getAttribute('aria-checked') === 'true');
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = list[(i + d + list.length) % list.length]!;
    set(n.dataset.v!); n.focus(); on(n.dataset.v!);
  });
  return { set };
}
export const mseLogo = (size = 26) => `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">${MSE_Q.mark}</svg>`;
const MSE_DARK = false;
// ---- Mise: a website for a seasonal tasting-menu restaurant (Mise, an invented 28-seat restaurant on the Christianshavn
// canal, Copenhagen; demonstration content). Concept (docs/ideas-batch-38.md #1): food photography is the layout. One
// dish shot from above fills two thirds of the screen and the menu is set beside it in a fine serif; the evening moves
// course by course. The reservation knows the kitchen: two sittings, 28 seats at real tables that join, a counter by the
// pass, and a lit plan of the room that shows where you will sit. Linen canvas (neutral, never cream), lingonberry for
// what you press; dark is the room after the last sitting. Motion is slow, like service: long cross-fades, a marker that
// glides between menu lines, tables that slide together on a soft spring. Page change: the photo cross-fades and the
// text slides up one line.
const MSE_THEME_CSS = `
.mmmse{--m-bg:#f2f2f0;--m-bg2:#e9e9e6;--m-paper:#fbfbfa;--m-text:#1d1c1a;--m-soft:rgba(29,28,26,.68);--m-faint:rgba(29,28,26,.46);--m-line:rgba(29,28,26,.12);--m-line2:rgba(29,28,26,.26);--m-act:var(--mmmse-a);--m-tint:color-mix(in oklab,var(--mmmse-a) 9%,var(--m-bg));--k-focus:var(--m-act);--m-serif:"Ibarra Real Nova",ui-serif,Georgia,"Times New Roman",serif;--m-sans:"Tenor Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--m-ease:cubic-bezier(.33,.0,.2,1);--k-roll:.6s;--k-roll-ease:cubic-bezier(.33,0,.2,1);background:var(--m-bg);color:var(--m-text);font:400 15px/1.62 var(--m-sans);font-variant-numeric:lining-nums;color-scheme:light}
.mmmse.mmmse--dark{--m-bg:#121110;--m-bg2:#1b1a18;--m-paper:#1d1c1a;--m-text:#e7e6e3;--m-soft:rgba(231,230,227,.68);--m-faint:rgba(231,230,227,.44);--m-line:rgba(231,230,227,.11);--m-line2:rgba(231,230,227,.24);--m-act:color-mix(in oklab,var(--mmmse-a) 58%,#fff);--m-tint:color-mix(in oklab,var(--mmmse-a) 16%,var(--m-bg));color-scheme:dark}
.mmmse-w{width:100%;max-width:1440px;margin-left:auto;margin-right:auto;padding-left:clamp(18px,3.4cqi,48px);padding-right:clamp(18px,3.4cqi,48px)}
.mmmse-g{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:clamp(12px,1.8cqi,28px)}
.mmmse-h1{font:400 clamp(44px,5.6cqi,88px)/1.02 var(--m-serif);letter-spacing:-.018em;text-wrap:balance}
.mmmse-h2{font:400 clamp(30px,3.3cqi,50px)/1.08 var(--m-serif);letter-spacing:-.012em;text-wrap:balance}
.mmmse-h3{font:400 clamp(20px,1.7cqi,25px)/1.25 var(--m-serif);letter-spacing:-.005em}
.mmmse-lab{font:400 12.5px/1.45 var(--m-sans);color:var(--m-faint);letter-spacing:.02em}
.mmmse-soft{color:var(--m-soft)}
.mmmse-lead{font:400 clamp(16px,1.25cqi,18px)/1.62 var(--m-sans);color:var(--m-soft);max-width:44ch}
.mmmse-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:46px;padding:0 22px;border-radius:2px;background:var(--mmmse-a);color:var(--mmmse-ink);font:400 14.5px/1 var(--m-sans);letter-spacing:.02em;white-space:nowrap;transition:background-color .4s var(--m-ease),opacity .4s var(--m-ease)}
.mmmse-btn:hover{background:color-mix(in oklab,var(--mmmse-a) 84%,#000)}
.mmmse-btn:active{background:color-mix(in oklab,var(--mmmse-a) 70%,#000)}
.mmmse-btn:disabled{background:var(--m-line2);color:var(--m-soft);pointer-events:none}
.mmmse-btn--line{background:none;color:var(--m-text);box-shadow:inset 0 0 0 1px var(--m-line2)}
.mmmse-btn--line:hover{background:var(--m-bg2)}
.mmmse-link{font:400 14.5px var(--m-sans);color:var(--m-text);text-decoration:underline;text-decoration-color:var(--m-line2);text-decoration-thickness:1px;text-underline-offset:5px;transition:text-decoration-color .4s var(--m-ease)}
.mmmse-link:hover{text-decoration-color:currentColor}
.mmmse-num{font-variant-numeric:tabular-nums lining-nums}
/* header: a fine line, the name set in the serif */
.mmmse-nav{position:sticky;top:0;z-index:20;background:var(--m-bg);border-bottom:1px solid var(--m-line)}
.mmmse-nav__in{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:20px;height:66px}
.mmmse-brand{justify-self:start;font:400 29px/1 var(--m-serif);letter-spacing:-.01em;padding:6px 0}
.mmmse-links{display:flex;gap:4px}
.mmmse-links > button{position:relative;height:66px;padding:0 15px;font:400 14.5px var(--m-sans);letter-spacing:.02em;color:var(--m-soft);transition:color .4s var(--m-ease)}
.mmmse-links > button:hover,.mmmse-links > button[aria-current="page"]{color:var(--m-text)}
.mmmse-links > button[aria-current="page"]::after{content:"";position:absolute;left:15px;right:15px;bottom:20px;height:1px;background:currentColor}
.mmmse-nav__end{justify-self:end;display:flex;align-items:center;gap:18px}
.mmmse-nav__end > p{font:400 13px var(--m-sans);color:var(--m-soft);white-space:nowrap}
.mmmse-nav__end > .mmmse-btn{height:40px;padding:0 18px}
.mmmse-menu{display:none;width:44px;height:44px;align-items:center;justify-content:center;margin-right:-10px}
.mmmse-drop{display:none}
@container (max-width:1120px){.mmmse-nav__end > p{display:none}}
@container (max-width:860px){.mmmse-nav__in{grid-template-columns:minmax(0,1fr) auto auto;height:58px}.mmmse-links{display:none}.mmmse-nav__end > .mmmse-btn{height:38px;padding:0 14px}.mmmse-menu{display:inline-flex}.mmmse-drop[data-open]{display:grid;padding:4px clamp(18px,3.4cqi,48px) 18px;border-top:1px solid var(--m-line)}.mmmse-drop > button{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:14px 0;border-bottom:1px solid var(--m-line);font:400 26px/1.1 var(--m-serif);text-align:left}.mmmse-drop > button > small{font:400 12.5px var(--m-sans);color:var(--m-faint)}}
/* footer */
.mmmse-foot{margin-top:clamp(88px,9cqi,140px);border-top:1px solid var(--m-line2);padding:clamp(36px,4cqi,56px) 0 28px;font-size:14px}
.mmmse-foot__g > div{grid-column:span 3;min-width:0}
.mmmse-foot__name{font:400 clamp(40px,4.4cqi,64px)/1 var(--m-serif);letter-spacing:-.015em;margin-bottom:14px}
.mmmse-foot h3{font:400 12.5px var(--m-sans);color:var(--m-faint);letter-spacing:.02em;margin-bottom:12px}
.mmmse-foot__list > li + li{margin-top:6px}
.mmmse-foot__list > li > button{color:var(--m-soft);transition:color .4s var(--m-ease)}
.mmmse-foot__list > li > button:hover{color:var(--m-text)}
.mmmse-foot__rows{display:grid;grid-template-columns:auto auto;justify-content:start;column-gap:22px;row-gap:4px;color:var(--m-soft)}
.mmmse-foot__legal{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:clamp(40px,5cqi,72px);padding-top:14px;border-top:1px solid var(--m-line);font-size:12.5px;color:var(--m-faint)}
@container (max-width:900px){.mmmse-foot__g > div{grid-column:span 6;margin-bottom:30px}}
@container (max-width:520px){.mmmse-foot__g > div{grid-column:1/-1}}
/* form fields: a line under the value, no boxes */
.mmmse-field{display:grid;gap:4px}
.mmmse-field > span{font:400 12.5px var(--m-sans);color:var(--m-faint);letter-spacing:.02em}
.mmmse-field > input,.mmmse-field > textarea{width:100%;min-height:44px;padding:8px 0;border-radius:0;background:none;box-shadow:inset 0 -1px 0 var(--m-line2);font:400 16px/1.4 var(--m-sans);color:var(--m-text);outline:0;resize:vertical;transition:box-shadow .3s var(--m-ease)}
.mmmse-field > input:focus,.mmmse-field > textarea:focus{box-shadow:inset 0 -2px 0 var(--m-act)}
.mmmse-field > small{font:400 12.5px var(--m-sans);color:var(--m-act);min-height:1.2em}
.mmmse-step{display:inline-flex;align-items:center;gap:2px}
.mmmse-step > button{width:40px;height:40px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:var(--m-soft);box-shadow:inset 0 0 0 1px var(--m-line2);transition:color .3s var(--m-ease),box-shadow .3s var(--m-ease)}
.mmmse-step > button:hover{color:var(--m-text);box-shadow:inset 0 0 0 1px var(--m-text)}
.mmmse-step > button:disabled{opacity:.3;pointer-events:none}
.mmmse-step > output{min-width:1.6em;text-align:center}
/* the page change: the old page fades, the new one slides up a line */
.mmmse-page > main{display:block}
`;
const MSE_PHOTOS = {
  langoustine: '1750943082231-0d84cfabc4dd', shrimp: '1669487775969-945e070a778c', beet: '1499715217757-2aa48ed7e593', cod: '1519233991914-26a44330ccd7',
  duck: '1657826181686-a1d28a11e3ae', venison: '1616669944447-d65d41a222bd', rye: '1797327946019-6d227c66cf6f',
  spring: '1593854989775-ae5e4d9e49e9', summer: '1675670715799-79fe208c6811', autumn: '1616669945251-3e8168f6f89a',
  room: '1602232037779-30b01ac3c457', counter: '1696454593555-6c5c1f3b8dcb', plating: '1775497950035-38677f62bb3e', sauce: '1663530761401-15eefb544889',
  wine: '1737904942495-8612f6b923a6', beets: '1551649001-7a2482d98d05', roots: '1687199126330-556bb3c85b2f', canal: '1659989355760-51da3cd9d301',
  chef: '1583394293214-28ded15ee548', host: '1496811425508-6d7ebb7ff32c',
} as const;
export type MSEKey = keyof typeof MSE_PHOTOS;
export type MSEPhotos = Partial<Record<MSEKey, string>>;
/** Where each photograph is cropped from when it fills a frame of another shape. */
export const MSE_POS: Partial<Record<MSEKey, string>> = { langoustine: '50% 82%', shrimp: '50% 40%', beet: '50% 55%', cod: '45% 50%', duck: '50% 50%', venison: '40% 55%', rye: '55% 55%', spring: '50% 55%', summer: '50% 50%', autumn: '50% 60%' };
const MSE_FACES = new Set<string>(['chef', 'host']);
export const MSE_ASSETS = 'https://motionmart.store/kits/mise/';
const MSE_FONTS: [string, string, string, string?][] = [['Ibarra Real Nova', 'ibarra-real-nova-400-italic', '400', 'italic'], ['Ibarra Real Nova', 'ibarra-real-nova', '400 600'], ['Tenor Sans', 'tenor-sans-400', '400']];
export const MSE_Q = {
  name: 'Mise',
  mark: '<circle cx="16" cy="16" r="11" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M9.5 19.5h13" stroke="var(--mmmse-a)" stroke-width="1.4"/>',
  pages: [['home', 'Home', 'Tonight’s menu'], ['menu', 'Menu', 'Four seasons, seven courses'], ['reserve', 'Reserve', 'Two sittings, 28 seats'], ['room', 'The room', 'Where you sit, who cooks'], ['visit', 'Visit', 'Finding us, your evening']] as [string, string, string][],
  street: 'Skibshandlerkaj 7',
  addr: ['Mise', 'Skibshandlerkaj 7', '1414 København K'],
  phone: '+45 00 00 18 40',
  tz: 'Europe/Copenhagen',
  /** Service nights (0 Sunday … 6 Saturday) and the two sittings. */
  days: [3, 4, 5, 6],
  sittings: ['17:30', '20:30'],
  /** Closed on these month-days every year. */
  closed: ['12-24', '12-25', '12-31', '01-01'],
  seats: 28,
  /** Prices in DKK per guest, 25% VAT and service included. */
  menu: 1950, wine: 1250, juice: 650, deposit: 600, vat: 0.25,
  /** Hours before the sitting when the deposit stops being refunded. */
  cancelHours: 48,
  /** The menu being served now (a restaurant changes it on its own date, so it is data, not the calendar). */
  current: 'winter' as 'winter' | 'spring' | 'summer' | 'autumn',
  closedText: 'Closed on 24, 25 and 31 December and 1 January.',
  /** The people the kitchen buys from: what, who, where. */
  producers: [['Langoustine and lobster', 'Karin Holm and her boat', 'Læsø'], ['Roots, beetroot and asparagus', 'Anne Kjær', 'Lammefjord'], ['Cod, hake and turbot', 'The line boats', 'Hirtshals'], ['Duck', 'Mads Vinther', 'Lolland'], ['Venison and pheasant', 'Peter Ravn and the hunts he works with', 'Funen and Langeland'], ['Rye and spelt', 'A stone mill', 'Bornholm'], ['Hazelnuts', 'An orchard on the island', 'Bogø']] as [string, string, string][],
  legal: '© 2026 Mise, an invented restaurant. Demonstration content: names, prices and producers are for illustration.',
};
/* ---------- time in Copenhagen ---------- */
export const mseMin = (s: string) => +s.slice(0, 2) * 60 + +s.slice(3, 5);
export const mseHm = (m: number) => { const x = ((Math.round(m) % 1440) + 1440) % 1440; return `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; };
/** The restaurant's wall clock: minutes after midnight, weekday 0–6 and the local date. */
export function mseClock(ms = Date.now()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: MSE_Q.tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short' }).formatToParts(ms).map((x) => [x.type, x.value]));
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday!);
  return { min: +p.hour! * 60 + +p.minute!, wd, date: `${p.year}-${p.month}-${p.day}` };
}
export function mseAddDays(date: string, n: number) {
  const d = new Date(Date.parse(date + 'T12:00:00Z') + n * 86400000);
  return { date: d.toISOString().slice(0, 10), wd: d.getUTCDay() };
}
export const mseDay = (date: string, o: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(Date.parse(date + 'T12:00:00Z'));
export const mseShort = (date: string) => mseDay(date, { weekday: 'short', day: 'numeric', month: 'short' });
export const mseKr = (n: number) => `${Math.round(n).toLocaleString('en-GB')}\u00a0kr`;
/** Days between two local dates. */
export const mseDiff = (a: string, b: string) => Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000);
/** Is the restaurant serving on this date? */
export const mseOpen = (date: string, wd: number) => MSE_Q.days.includes(wd) && !MSE_Q.closed.includes(date.slice(5));
/** The next n service nights, starting today if the first sitting has not begun. */
export function mseNights(n = 10, ms = Date.now()) {
  const c = mseClock(ms), out: { date: string; wd: number }[] = [];
  for (let i = c.min < mseMin(MSE_Q.sittings[0]!) ? 0 : 1; out.length < n && i < 120; i++) { const d = mseAddDays(c.date, i); if (mseOpen(d.date, d.wd)) out.push(d); }
  return out;
}
/* ---------- the menus: four seasons, seven courses each ---------- */
export type MSEAllergen = 'gluten' | 'dairy' | 'egg' | 'fish' | 'shellfish' | 'nuts' | 'sulphites';
export const MSE_ALLERGENS: [MSEAllergen, string][] = [['gluten', 'Gluten'], ['dairy', 'Dairy'], ['egg', 'Egg'], ['fish', 'Fish'], ['shellfish', 'Shellfish'], ['nuts', 'Nuts'], ['sulphites', 'Sulphites']];
export interface MSECourse { id: string; dish: string; with: string; from: string; contains: MSEAllergen[]; swap: Partial<Record<MSEAllergen, string>>; wine: string; juice: string; photo?: MSEKey }
export interface MSESeason { id: 'winter' | 'spring' | 'summer' | 'autumn'; name: string; from: string; months: number[]; photo: MSEKey; note: string; courses: MSECourse[] }
const mseCourse = (id: string, dish: string, wth: string, from: string, contains: MSEAllergen[], swap: Partial<Record<MSEAllergen, string>>, wine: string, juice: string, photo?: MSEKey): MSECourse => ({ id, dish, with: wth, from, contains, swap, wine, juice, photo });
export const MSE_SEASONS: MSESeason[] = [
  { id: 'winter', name: 'Winter', from: '2 December', months: [12, 1, 2], photo: 'langoustine', note: 'Shellfish from the cold water, roots from the cellar and game from the autumn hunt.', courses: [
    mseCourse('w1', 'Langoustine, sea buckthorn, dill', 'warmed in brown butter, in a broth of roasted shells and sea buckthorn', 'Langoustine from Karin Holm’s boat, Læsø', ['shellfish', 'dairy'], { shellfish: 'Celeriac baked in salt, in the same broth made with kelp', dairy: 'Warmed in rapeseed oil instead of brown butter' }, 'Riesling, Mosel 2021', 'Sea buckthorn and apple', 'langoustine'),
    mseCourse('w2', 'Fjord shrimp, carrot, smoked yolk', 'raw shrimp, carrot cooked in its own juice, an egg yolk smoked over hay', 'Shrimp from the Limfjord, carrots from Anne Kjær, Lammefjord', ['shellfish', 'egg'], { shellfish: 'Carrot two ways with pickled kohlrabi', egg: 'Smoked cream instead of the yolk' }, 'Chenin blanc, Loire 2020', 'Carrot and kombucha', 'shrimp'),
    mseCourse('w3', 'Beetroot, rye bun, lovage', 'beetroot baked for six hours and pickled raw, a steamed rye bun, lovage and peas', 'Beetroot from Anne Kjær, Lammefjord; rye milled on Bornholm', ['gluten', 'dairy'], { gluten: 'A potato flatbread in place of the bun', dairy: 'Lovage purée made with oil' }, 'Sparkling cider, Bornholm', 'Beetroot and blackcurrant', 'beet'),
    mseCourse('w4', 'Cod, roasted beets, brown butter', 'line-caught cod, beets roasted in the embers, pickled onion, brown butter', 'Cod from the line boats of Hirtshals', ['fish', 'dairy'], { fish: 'Grilled hispi cabbage with the same garnish', dairy: 'A sauce of roasted onion instead of the butter' }, 'Savagnin, Jura 2019', 'Fermented pear', 'cod'),
    mseCourse('w5', 'Duck, onion, black garlic', 'breast aged for ten days, roasted onions, black garlic, a ravioli of the leg', 'Duck from Mads Vinther, Lolland', ['gluten', 'egg'], { gluten: 'The leg pressed and crisped, no ravioli', egg: 'The leg pressed and crisped, no ravioli' }, 'Pinot noir, Baden 2020', 'Elderflower and lovage', 'duck'),
    mseCourse('w6', 'Venison, carrot, buckwheat', 'saddle of venison, a carrot from the cellar, toasted buckwheat, prunes', 'Venison from a hunt on Funen, through Peter Ravn', ['sulphites'], { sulphites: 'Fresh pear in place of the prunes' }, 'Syrah, Northern Rhône 2018', 'Plum and juniper', 'venison'),
    mseCourse('w7', 'Rye chocolate, hazelnut, rapeseed oil', 'chocolate baked with rye flour, caramelised hazelnuts, cold-pressed rapeseed oil', 'Hazelnuts from Bogø, rapeseed oil pressed on Fyn', ['gluten', 'nuts', 'dairy', 'egg'], { gluten: 'A flourless chocolate cake', nuts: 'Toasted sunflower seeds in place of hazelnuts', dairy: 'Made with oat cream', egg: 'A chocolate mousse set with agar' }, 'Madeira, 10 years', 'Roasted barley, cold brewed', 'rye'),
  ] },
  { id: 'spring', name: 'Spring', from: '3 March', months: [3, 4, 5], photo: 'spring', note: 'The first green from the garden, morels from the beech woods and lobster as the water warms.', courses: [
    mseCourse('s1', 'Lobster, morels, chicken skin', 'lobster tail, morels stuffed with chicken, a sauce of roasted skin', 'Lobster from Hirtshals, morels picked in North Zealand', ['shellfish', 'dairy'], { shellfish: 'Morels and spring onion in the same sauce', dairy: 'A sauce finished with oil' }, 'Champagne, blanc de blancs', 'Rhubarb and woodruff', 'spring'),
    mseCourse('s2', 'White asparagus, ramsons, egg yolk', 'asparagus steamed in its peel, ramson oil, a cured yolk', 'Asparagus from Anne Kjær, Lammefjord', ['egg'], { egg: 'Grated hazelnut in place of the yolk' }, 'Sylvaner, Franken 2021', 'Asparagus and apple'),
    mseCourse('s3', 'Mackerel, rhubarb, horseradish', 'mackerel cured for an hour, raw rhubarb, horseradish snow', 'Mackerel from the Øresund', ['fish', 'dairy'], { fish: 'Kohlrabi cured the same way', dairy: 'Horseradish snow made with oat milk' }, 'Grüner Veltliner, Wachau 2021', 'Rhubarb and ginger'),
    mseCourse('s4', 'New potatoes, smoked cheese, chives', 'the first potatoes, a cheese smoked over straw, chive flowers', 'Potatoes from Samsø, cheese from a dairy on Mors', ['dairy'], { dairy: 'A cream of smoked onion' }, 'Chardonnay, Burgundy 2020', 'Pea and mint'),
    mseCourse('s5', 'Lamb, spring cabbage, ramson capers', 'lamb loin and neck, spring cabbage, ramson capers', 'Lamb from salt meadows on Fanø', ['sulphites'], { sulphites: 'Fresh ramson in place of the capers' }, 'Gamay, Beaujolais 2020', 'Blackcurrant leaf'),
    mseCourse('s6', 'Sheep’s yoghurt, sorrel, honey', 'frozen sheep’s yoghurt, sorrel granita, heather honey', 'Honey from hives on Amager', ['dairy'], { dairy: 'An oat yoghurt sorbet' }, 'Moscato d’Asti', 'Sorrel and apple'),
    mseCourse('s7', 'Woodruff ice, rhubarb, rye', 'woodruff ice cream, baked rhubarb, rye crumble', 'Rhubarb from our own pots on the quay', ['gluten', 'dairy', 'egg'], { gluten: 'An oat crumble', dairy: 'A woodruff sorbet', egg: 'A woodruff sorbet' }, 'Riesling auslese, Rheingau 2018', 'Woodruff and lemon'),
  ] },
  { id: 'summer', name: 'Summer', from: '2 June', months: [6, 7, 8], photo: 'summer', note: 'Raw fish, the whole garden at once and berries until the end of August.', courses: [
    mseCourse('u1', 'Trout, radish, elderflower', 'trout cured in elderflower, radishes from the garden, a breadstick', 'Trout from a farm in the Gudenå valley', ['fish', 'gluten', 'dairy'], { fish: 'Tomatoes cured in elderflower', gluten: 'Without the breadstick', dairy: 'Elderflower cream made with oat' }, 'Albariño, Rías Baixas 2022', 'Elderflower and gooseberry', 'summer'),
    mseCourse('u2', 'Tomatoes, gooseberry, basil', 'six kinds of tomato, green gooseberries, basil oil', 'Tomatoes from glasshouses on Lammefjord', [], {}, 'Rosé, Provence 2022', 'Tomato water and basil'),
    mseCourse('u3', 'Crab, peas, cream', 'hand-picked crab, raw peas, cultured cream', 'Crab from the Kattegat', ['shellfish', 'dairy'], { shellfish: 'Peas and broad beans with lovage', dairy: 'A pea cream made with oil' }, 'Sauvignon blanc, Sancerre 2021', 'Pea and lemon verbena'),
    mseCourse('u4', 'Turbot, courgette, mussel sauce', 'turbot on the bone, courgette flowers, a sauce of mussels', 'Turbot from the North Sea at Thorsminde', ['fish', 'shellfish', 'dairy'], { fish: 'A whole courgette roasted on the bone of a cabbage', shellfish: 'A sauce of roasted fennel', dairy: 'Sauce finished with oil' }, 'Chablis premier cru 2020', 'Fennel and green apple'),
    mseCourse('u5', 'Pork, cherries, lovage', 'pork neck grilled over beech, sour cherries, lovage', 'Pork from a free-range farm near Ringsted', ['sulphites'], { sulphites: 'Fresh cherries only' }, 'Pinot noir, Ahr 2019', 'Cherry and black tea'),
    mseCourse('u6', 'Strawberries, meadowsweet, milk', 'the last strawberries, meadowsweet, milk ice', 'Strawberries from Fejø', ['dairy'], { dairy: 'An oat milk ice' }, 'Riesling spätlese, Mosel 2019', 'Strawberry and meadowsweet'),
    mseCourse('u7', 'Raspberry, almond, brown butter', 'raspberries, an almond cake, brown butter ice cream', 'Raspberries from Fejø', ['nuts', 'gluten', 'dairy', 'egg'], { nuts: 'A rye cake', gluten: 'A meringue in place of the cake', dairy: 'A raspberry sorbet', egg: 'A raspberry sorbet' }, 'Vin santo', 'Raspberry and rose'),
  ] },
  { id: 'autumn', name: 'Autumn', from: '1 September', months: [9, 10, 11], photo: 'autumn', note: 'Scallops and apples, mushrooms from the woods, the first game.', courses: [
    mseCourse('a1', 'Scallop, apple, hazelnut', 'a scallop seared on one side, raw apple, hazelnut milk', 'Scallops dived off the Faroe Islands', ['shellfish', 'nuts'], { shellfish: 'Celeriac seared the same way', nuts: 'Sunflower milk' }, 'Champagne, extra brut', 'Apple and sea buckthorn', 'autumn'),
    mseCourse('a2', 'Ceps, egg, rye', 'ceps raw and roasted, a slow-cooked egg, toasted rye', 'Ceps picked in Rold Skov', ['egg', 'gluten'], { egg: 'Celeriac cream in place of the egg', gluten: 'Toasted buckwheat' }, 'Chenin blanc, Savennières 2019', 'Mushroom tea'),
    mseCourse('a3', 'Celeriac, truffle, cream', 'celeriac baked whole for four hours, Danish truffle, cultured cream', 'Truffles from Gotland, celeriac from Lammefjord', ['dairy'], { dairy: 'Celeriac cooked in its own juice' }, 'Chardonnay, Jura 2019', 'Celeriac and pear'),
    mseCourse('a4', 'Hake, mussels, kale', 'hake from the line, mussels, black kale', 'Hake from Hirtshals, mussels from the Limfjord', ['fish', 'shellfish'], { fish: 'Grilled pumpkin with the kale', shellfish: 'A sauce of roasted kale stems' }, 'Savagnin, Jura 2018', 'Kale and green apple'),
    mseCourse('a5', 'Pheasant, pumpkin, juniper', 'pheasant roasted on the crown, pumpkin, juniper sauce', 'Pheasant from a shoot on Langeland', ['sulphites'], { sulphites: 'A juniper sauce made without wine' }, 'Nebbiolo, Langhe 2018', 'Plum and juniper'),
    mseCourse('a6', 'Plum, beeswax, buttermilk', 'baked plums, a beeswax ice, buttermilk', 'Plums from an old orchard on Fyn', ['dairy'], { dairy: 'An oat buttermilk' }, 'Tokaji, 5 puttonyos', 'Plum and chamomile'),
    mseCourse('a7', 'Apple, caramel, oats', 'apples baked in caramel, toasted oats, cream', 'Apples from the same orchard on Fyn', ['dairy'], { dairy: 'Apple caramel made with oil' }, 'Ice cider, Quebec', 'Apple and toasted oat'),
  ] },
];
/** A season's menu (default: the one being served now). */
export function mseSeason(id: string = MSE_Q.current) { return MSE_SEASONS.find((s) => s.id === id) ?? MSE_SEASONS[0]!; }
/** Course k (0-based) of a sitting starts this many minutes after the sitting. */
export const mseCourseAt = (k: number) => 15 + k * 22;
/* ---------- the room: 28 seats ---------- */
export interface MSEUnit { id: string; kind: 'two' | 'four' | 'stool'; x: number; y: number; w: number; h: number; zone: 'window' | 'middle' | 'door' | 'counter'; n: string }
/** Plan units in room units (the room is 1000 × 600, light from the windows along the top wall). */
export const MSE_UNITS: MSEUnit[] = [
  { id: 'T1', kind: 'two', x: 293, y: 465, w: 72, h: 72, zone: 'door', n: '1' },
  { id: 'T2', kind: 'two', x: 165, y: 128, w: 72, h: 72, zone: 'window', n: '2' },
  { id: 'T3', kind: 'two', x: 267, y: 128, w: 72, h: 72, zone: 'window', n: '3' },
  { id: 'T4', kind: 'two', x: 420, y: 128, w: 72, h: 72, zone: 'window', n: '4' },
  { id: 'T5', kind: 'two', x: 522, y: 128, w: 72, h: 72, zone: 'window', n: '5' },
  { id: 'F1', kind: 'four', x: 170, y: 465, w: 104, h: 80, zone: 'door', n: '6' },
  { id: 'F2', kind: 'four', x: 250, y: 300, w: 104, h: 80, zone: 'middle', n: '7' },
  { id: 'F3', kind: 'four', x: 384, y: 300, w: 104, h: 80, zone: 'middle', n: '8' },
  ...[0, 1, 2, 3, 4, 5].map((i): MSEUnit => ({ id: `C${i + 1}`, kind: 'stool', x: 668, y: 178 + i * 54, w: 28, h: 28, zone: 'counter', n: `C${i + 1}` })),
];
/** Tables that can be pushed together, and where each slides to when they are. */
export const MSE_JOINS: { id: string; units: [string, string]; seats: number; to: [number, number]; name: string }[] = [
  { id: 'J23', units: ['T2', 'T3'], seats: 4, to: [180, 252], name: 'Tables 2 and 3, pushed together' },
  { id: 'J45', units: ['T4', 'T5'], seats: 4, to: [435, 507], name: 'Tables 4 and 5, pushed together' },
  { id: 'J61', units: ['F1', 'T1'], seats: 6, to: [185, 273], name: 'Tables 6 and 1, pushed together' },
  { id: 'J78', units: ['F2', 'F3'], seats: 8, to: [265, 369], name: 'Tables 7 and 8, pushed together' },
];
export const mseSeats = (u: MSEUnit) => (u.kind === 'two' ? 2 : u.kind === 'four' ? 4 : 1);
export type MSEPref = 'any' | 'window' | 'counter';
export interface MSEOption { id: string; units: string[]; join?: string; seats: number; name: string; where: string }
export interface MSEBooking { date: string; sitting: string; party: number; pref: MSEPref; pairing: 'none' | 'wine' | 'juice'; avoid: MSEAllergen[]; season?: string; pick?: string; ref?: string; name?: string; units?: string[]; table?: string }
/** Shared across pages (each page core is its own module): one slot on globalThis, and an event when it changes. */
const mseSlot = () => globalThis as unknown as Record<string, unknown>;
export function mseState(): MSEBooking {
  const g = mseSlot();
  let s = g.mmmseState as MSEBooking | undefined;
  if (!s) {
    const first = mseNights(1)[0]!;
    s = { date: first.date, sitting: MSE_Q.sittings[0]!, party: 2, pref: 'any', pairing: 'none', avoid: [] };
    g.mmmseState = s;
  }
  return s;
}
export function mseSetState(p: Partial<MSEBooking>) {
  const s = Object.assign(mseState(), p);
  if (typeof document !== 'undefined') document.dispatchEvent(new CustomEvent('mmmse-state', { detail: s }));
  return s;
}
/** Guests the restaurant already has, per date and sitting (seeded, so it never jumps), plus this visitor's own. */
export function mseTaken(date: string, sitting: string) {
  const g = mseSlot();
  const own = ((g.mmmseOwn as { date: string; sitting: string; units: string[] }[] | undefined) ?? []).filter((b) => b.date === date && b.sitting === sitting).flatMap((b) => b.units);
  const c0 = mseClock(), ahead = Math.max(0, mseDiff(c0.date, date)), wd = mseAddDays(date, 0).wd;
  const p = 0.34 + (wd >= 5 ? 0.2 : 0) + (sitting === '20:30' ? 0.08 : 0) + (ahead < 3 ? 0.22 : ahead < 8 ? 0.08 : -0.06);
  const set = new Set<string>(own);
  MSE_UNITS.forEach((u) => { if (u.kind !== 'stool' && mseHash(date + sitting + u.id) < p) set.add(u.id); });
  for (let i = 0; i < 6; i += 2) if (mseHash(date + sitting + 'C' + i) < p + 0.1) { set.add(`C${i + 1}`); set.add(`C${i + 2}`); }
  return set;
}
/** Every way to seat a party on a sitting, best first: smallest table that fits, joins only when needed. */
export function mseOptions(date: string, sitting: string, party: number, pref: MSEPref = 'any'): MSEOption[] {
  const taken = mseTaken(date, sitting), free = (id: string) => !taken.has(id);
  const out: (MSEOption & { score: number })[] = [];
  const u = (id: string) => MSE_UNITS.find((x) => x.id === id)!;
  const zoneName = { window: 'by the window', middle: 'in the middle of the room', door: 'near the door', counter: 'at the counter by the pass' };
  if (pref !== 'counter') {
    MSE_UNITS.filter((x) => x.kind !== 'stool' && free(x.id)).forEach((x) => {
      const cap = mseSeats(x);
      if (party > cap || (x.kind === 'four' && party < 2) || (x.kind === 'two' && party < 1)) return;
      out.push({ id: x.id, units: [x.id], seats: cap, name: `Table ${x.n}`, where: zoneName[x.zone], score: (cap - party) * 10 + (x.kind === 'four' && party <= 2 ? 25 : 0) + (pref === 'window' && x.zone !== 'window' ? 30 : 0) + (x.zone === 'window' ? 0 : 2) });
    });
    MSE_JOINS.forEach((j) => {
      if (!j.units.every(free) || party > j.seats || party <= Math.max(...j.units.map((id) => mseSeats(u(id))))) return;
      const win = j.units.every((id) => u(id).zone === 'window');
      out.push({ id: j.id, units: [...j.units], join: j.id, seats: j.seats, name: j.name, where: zoneName[u(j.units[0]).zone], score: (j.seats - party) * 10 + 6 + (pref === 'window' && !win ? 30 : 0) });
    });
  }
  if (party <= 3 && pref !== 'window') {
    for (let i = 1; i + party - 1 <= 6; i++) {
      const ids = Array.from({ length: party }, (_, k) => `C${i + k}`);
      if (!ids.every(free)) continue;
      out.push({ id: 'C' + ids.join(''), units: ids, seats: party, name: party === 1 ? `Counter seat ${i}` : `Counter seats ${i} to ${i + party - 1}`, where: zoneName.counter, score: (pref === 'counter' ? -5 : party === 1 ? 1 : 12) + i * 0.1 });
    }
  }
  return out.sort((a, b) => a.score - b.score).map(({ score: _s, ...o }) => o);
}
/** Free seats left on a sitting (tables and counter stools), for the summaries. */
export function mseLeft(date: string, sitting: string) {
  const t = mseTaken(date, sitting);
  const free = MSE_UNITS.filter((u) => !t.has(u.id));
  return { tables: free.filter((u) => u.kind !== 'stool').length, stools: free.filter((u) => u.kind === 'stool').length, seats: free.reduce((s, u) => s + mseSeats(u), 0) };
}
/** The bill for a booking: menu and pairing per guest, VAT inside it, and the deposit taken today. */
export function mseBill(b: Pick<MSEBooking, 'party' | 'pairing'>) {
  const Q = MSE_Q, pp = Q.menu + (b.pairing === 'wine' ? Q.wine : b.pairing === 'juice' ? Q.juice : 0);
  const total = pp * b.party;
  return { pp, total, vat: total - total / (1 + Q.vat), deposit: Q.deposit * b.party, rest: total - Q.deposit * b.party };
}
/** The last moment the deposit is refunded: 48 hours before the sitting, as a date and time. */
export function mseCancelBy(date: string, sitting: string) { return { date: mseAddDays(date, -Math.round(MSE_Q.cancelHours / 24)).date, time: sitting }; }
/** The words for a sitting's availability: "2 tables and 4 counter seats left", "Full". */
export function mseLeftText(date: string, sitting: string, party = 0) {
  const l = mseLeft(date, sitting);
  if (party && !mseOptions(date, sitting, party).length) return l.seats ? `Full for ${party}` : 'Full';
  if (!l.tables && !l.stools) return 'Full';
  const parts = [l.tables ? `${l.tables} ${l.tables === 1 ? 'table' : 'tables'}` : '', l.stools ? `${l.stools} at the counter` : ''].filter(Boolean);
  return parts.join(', ') + ' left';
}
/* ---------- chrome: header, footer, the page change ---------- */
Object.assign(MSE_IC, {
  menu: '<path d="M4 9h16M4 15h16"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>', plus: '<path d="M12 6v12M6 12h12"/>', minus: '<path d="M6 12h12"/>',
  next: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>', back: '<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
});
export function mseNav(cur: string) {
  const Q = MSE_Q, s = mseSeason();
  return `<header class="mmmse-nav"><div class="mmmse-w mmmse-nav__in"><button type="button" class="mmmse-brand" data-go="home" aria-label="${Q.name}, home">${Q.name}</button><nav class="mmmse-links" aria-label="Pages">${Q.pages.slice(1).map(([k, t]) => `<button type="button" data-go="${k}"${k === cur ? ' aria-current="page"' : ''}>${t}</button>`).join('')}</nav><div class="mmmse-nav__end"><p>${s.name} menu, from ${s.from}</p><button type="button" class="mmmse-btn" data-go="reserve">Book a table</button><button type="button" class="mmmse-menu" data-menu aria-label="Menu">${mseIcon('menu', 22)}</button></div></div><div class="mmmse-drop" data-drop>${Q.pages.map(([k, t, d]) => `<button type="button" data-go="${k}"${k === cur ? ' aria-current="page"' : ''}>${t}<small>${d}</small></button>`).join('')}</div></header>`;
}
export function mseFoot() {
  const Q = MSE_Q;
  return `<footer class="mmmse-foot"><div class="mmmse-w"><div class="mmmse-g mmmse-foot__g"><div><p class="mmmse-foot__name">${Q.name}</p><p class="mmmse-soft">${Q.addr.slice(1).join('<br>')}<br>${Q.phone}</p></div><div><h3>Sittings</h3><p class="mmmse-foot__rows"><span>Wednesday to Saturday</span><span></span><span>First sitting</span><span>${Q.sittings[0]}</span><span>Second sitting</span><span>${Q.sittings[1]}</span></p><p class="mmmse-soft" style="margin-top:10px">${Q.closedText}</p></div><div><h3>Pages</h3><ul class="mmmse-foot__list">${Q.pages.map(([k, t]) => `<li><button type="button" data-go="${k}">${t}</button></li>`).join('')}</ul></div><div><h3>The menu</h3><p class="mmmse-soft">${mseKr(Q.menu)} a guest for seven courses. Wine pairing ${mseKr(Q.wine)}, juice pairing ${mseKr(Q.juice)}. Prices include 25% VAT and service.</p></div></div><div class="mmmse-foot__legal"><span>${Q.legal}</span><span>Photographs from Unsplash</span></div></div></footer>`;
}
/** Leaving a page: the page fades while the nav stays; the next page slides up a line as its photo cross-fades in. */
export function mseLeave(root: HTMLElement) {
  return (_k: string, _b: HTMLElement, go: () => void) => {
    if (mseReduced() || !root.animate) return go();
    const parts = [...root.querySelectorAll<HTMLElement>(':scope > main, :scope > footer')];
    let done = false;
    const fin = () => { if (done) return; done = true; mseSlot().mmmseEnter = Date.now(); go(); };
    parts.forEach((p) => p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 360, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }));
    setTimeout(fin, 380);
  };
}
/** A newly mounted page: if a page change brought it, slide the text up one line and cross-fade the photographs. */
export function mseEnter(root: HTMLElement) {
  const t = mseSlot().mmmseEnter as number | undefined;
  if (!t || Date.now() - t > 1500 || mseReduced() || !root.animate) return;
  mseSlot().mmmseEnter = 0;
  const main = root.querySelector<HTMLElement>(':scope > main');
  main?.animate([{ opacity: 0, transform: 'translateY(1.6em)' }, { opacity: 1, transform: 'none' }], { duration: 820, easing: 'cubic-bezier(.33,0,.2,1)' });
  root.querySelectorAll<HTMLElement>('[data-mse-xfade]').forEach((p) => p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1100, easing: 'cubic-bezier(.4,0,.2,1)' }));
}
export interface MSEPageOpts extends MSEBase { onNavigate?: (page: string) => void; autoplay?: boolean }
/** A whole page: header, the page's own body, footer; links, the phone menu and the page change wired. */
export function msePage(host: HTMLElement, key: string, label: string, o: MSEPageOpts, body: string) {
  const root = mseRoot(host, `mmmse-page mmmse-p-${key}`, label, key, o, 'div');
  root.innerHTML = `${mseNav(key)}<main>${body}</main>${mseFoot()}`;
  mseLinks(root, o.onNavigate, mseLeave(root));
  mseMenu(root, root.querySelector('[data-menu]'), root.querySelector('[data-drop]'), (open) => { root.querySelector('[data-menu]')!.innerHTML = mseIcon(open ? 'close' : 'menu', 22); });
  mseEnter(root);
  return root;
}
/** The visible height of whatever scrolls this page (the window, or the store frame), capped for tall shot viewports. */
export function mseVh(root: HTMLElement) {
  const sc = mseScroller(root);
  const h = sc ? sc.clientHeight : typeof window !== 'undefined' ? window.innerHeight : 900;
  return Math.max(520, Math.min(h || 900, 1000));
}
// ---- end Mise kit ----
export function createMiseHome(host: HTMLElement, opts: MiseHomeOptions = {}): MiseHome {
  mseCss('mmmsehm-css', CSS);
  const Q = MSE_Q, S = mseSeason(), C = S.courses, P = opts.photos, rm = mseReduced();
  const st = mseState();
  const nights = mseNights(8);
  const nightsHtml = () => nights.map((n) => `<li class="mmmsehm__night"><h3>${mseDay(n.date, { weekday: 'long', day: 'numeric', month: 'long' })}<small>${n.date === mseClock().date ? 'Tonight' : `In ${mseDiff(mseClock().date, n.date)} days`}</small></h3>${Q.sittings.map((t) => { const ok = mseOptions(n.date, t, st.party).length > 0; return `<button type="button" class="mmmsehm__sit" data-go="reserve" data-mse-night="${n.date}" data-mse-sit="${t}"${ok ? '' : ' disabled'}><b>${t}</b><span>${ok ? mseLeftText(n.date, t) : `Full for ${st.party}`}</span></button>`; }).join('')}</li>`).join('');
  const others = MSE_SEASONS;
  
  const body = `<section class="mmmsehm__hero" data-mse-hero aria-label="Tonight’s menu"><div class="mmmsehm__stage">
<div class="mmmsehm__ph" data-mse-xfade>${C.map((x, i) => mseImg(P, x.photo ?? S.photo, `${x.dish}, seen from above`, 1600, 0, MSE_POS[x.photo ?? S.photo] ?? '', '').replace('<img', `<img data-i="${i}"${i < 2 ? ' fetchpriority="high"' : ''}`).replace(i < 2 ? ' loading="lazy"' : '¤', '')).join('')}</div>
<div class="mmmsehm__col"><p class="mmmse-lab">${S.name} menu, from ${S.from}</p><h1 class="mmmsehm__name">${Q.name}</h1><p class="mmmsehm__intro">Seven courses for ${Q.seats} guests a night, in a ship chandler’s store from 1786 on the Christianshavn canal.</p>
<ol class="mmmsehm__menu" aria-label="Tonight’s seven courses"><i class="mmmsehm__mk" aria-hidden="true"></i>${C.map((x, i) => `<li><button type="button" data-mse-course="${i}">${x.dish}</button></li>`).join('')}</ol>
<div class="mmmsehm__now" aria-live="polite">${C.map((x, i) => `<p data-i="${i}"><span>Course ${i + 1} of 7, ${x.with}.</span><span>${x.from}</span></p>`).join('')}</div>
<div class="mmmsehm__foot"><p><b>${mseKr(Q.menu)}</b> a guest, wine pairing ${mseKr(Q.wine)}</p><button type="button" class="mmmse-btn mmmse-btn--line" data-go="reserve">See tonight’s tables</button></div></div>
</div></section>
<section class="mmmse-w mmmse-g mmmsehm__nights" aria-labelledby="mmmsehm-n"><div><h2 class="mmmse-h2" id="mmmsehm-n">Two sittings a night</h2><p class="mmmse-lead">Wednesday to Saturday at ${Q.sittings[0]} and ${Q.sittings[1]}. Everyone in a sitting starts together, so the kitchen cooks for the room, course by course.</p><div class="mmmsehm__party"><span>Guests</span><span class="mmmse-step"><button type="button" data-mse-p="-1" aria-label="One guest fewer">${mseIcon('minus', 16)}</button><output data-mse-pn>${st.party}</output><button type="button" data-mse-p="1" aria-label="One guest more">${mseIcon('plus', 16)}</button></span></div></div><ol class="mmmsehm__list" data-mse-nights>${nightsHtml()}</ol></section>
<section class="mmmsehm__pass" aria-labelledby="mmmsehm-c"><figure>${mseImg(P, 'counter', 'The counter in front of the open kitchen, lit for service', 1400, 0, '50% 60%')}</figure><div><h2 class="mmmse-h2" id="mmmsehm-c">Six seats at the counter by the pass</h2><p class="mmmse-lead">From the counter you see every plate leave the kitchen. The chefs bring the last savoury course across the pass themselves. For one to three guests.</p><p><button type="button" class="mmmse-link" data-go="reserve" data-mse-counter>Ask for the counter</button></p></div></section>
<section class="mmmse-w mmmse-g mmmsehm__seasons" aria-labelledby="mmmsehm-s"><div><h2 class="mmmse-h2" id="mmmsehm-s">The menu changes four times a year</h2><ul class="mmmsehm__sl">${others.map((s) => `<li><button type="button" data-mse-season="${s.id}" aria-pressed="${s.id === S.id}"><b>${s.name}</b><span><em>${s.id === S.id ? `Now, from ${s.from}` : `From ${s.from}`}</em>${s.note}</span></button></li>`).join('')}</ul><p style="margin-top:24px"><button type="button" class="mmmse-link" data-go="menu">Read the whole menu</button></p></div><div class="mmmsehm__sf" aria-hidden="true">${others.map((s) => mseImg(P, s.id === S.id ? 'sauce' : s.photo, '', 1000, 0, s.id === S.id ? '50% 60%' : MSE_POS[s.photo] ?? '').replace('<img', `<img data-s="${s.id}"${s.id === S.id ? ' data-on' : ''}`)).join('')}</div></section>
<section class="mmmse-w mmmse-g mmmsehm__from" aria-labelledby="mmmsehm-f"><figure>${mseImg(P, 'beets', 'A farmer holding a bunch of beetroot pulled from the field', 900, 0, '50% 40%')}</figure><div><h2 class="mmmse-h2" id="mmmsehm-f">Where tonight’s menu comes from</h2><p class="mmmse-lead">Nearly everything comes from within a day’s drive of the restaurant. We buy whole animals and whole harvests, so the menu follows what the farms and boats bring in.</p><ul class="mmmsehm__pl">${Q.producers.map(([w, who, at]) => `<li><span>${w}</span><span>${who}, ${at}</span></li>`).join('')}</ul></div></section>`;
  const root = msePage(host, 'home', `${Q.name}, a seasonal tasting menu in Copenhagen`, opts, body);
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  if (rm) root.classList.add('mmmse--rm');
  const hero = $<HTMLElement>('[data-mse-hero]');
  const imgs = [...root.querySelectorAll<HTMLImageElement>('.mmmsehm__ph > img')];
  const lines = [...root.querySelectorAll<HTMLButtonElement>('[data-mse-course]')];
  const nows = [...root.querySelectorAll<HTMLElement>('.mmmsehm__now > p')];
  const mk = $<HTMLElement>('.mmmsehm__mk');
  let cur = -1, vh = 900, nh = 66;
  function course(i: number) {
    i = mseClamp(Math.round(i), 0, C.length - 1);
    if (i === cur) return;
    cur = i;
    imgs.forEach((im, k) => im.toggleAttribute('data-on', k === i));
    lines.forEach((b, k) => (k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
    nows.forEach((p, k) => p.toggleAttribute('data-on', k === i));
    const b = lines[i]!;
    mk.style.transform = `translateY(${(b.offsetTop + b.offsetHeight / 2).toFixed(1)}px)`;
    // the next plate is fetched before it is needed
    const nx = imgs[i + 1];
    if (nx && nx.loading === 'lazy') nx.loading = 'eager';
  }
  /** The hero is tall enough to scroll through seven courses; the stage stays put while it does. */
  const step = () => vh * 0.5;
  function size() {
    vh = mseVh(root);
    nh = root.querySelector<HTMLElement>('.mmmse-nav')!.offsetHeight;
    root.style.setProperty('--mse-vh', vh + 'px');
    root.style.setProperty('--mse-nh', nh + 'px');
    hero.style.height = rm ? '' : `${Math.round(vh - nh + step() * (C.length - 1))}px`;
    const b = lines[Math.max(0, cur)];
    if (b) mk.style.transform = `translateY(${(b.offsetTop + b.offsetHeight / 2).toFixed(1)}px)`;
  }
  let user = false;
  function onScroll(e?: Event) {
    if (rm) return;
    if (e && e.target !== document && !(e.target as Node).contains?.(root)) return;
    const sc = mseScroller(root), top = sc ? sc.getBoundingClientRect().top : 0;
    const y = top + nh - hero.getBoundingClientRect().top;
    if (y < 2 && !user) return;
    user = true;
    course(mseClamp(y / step() + 0.35, 0, C.length - 1));
  }
  const ro = new ResizeObserver(() => size());
  ro.observe(root);
  size();
  course(opts.course ?? 0);
  user = false;
  document.addEventListener('scroll', onScroll, { capture: true, passive: true });
  // a click on a line goes to that course: scroll to its place in the hero, or just show it in reduced motion
  $('.mmmsehm__menu').addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-mse-course]');
    if (!b) return;
    const i = +b.dataset.mseCourse!;
    stop?.();
    course(i);
    if (rm) return;
    const sc = mseScroller(root), top = sc ? sc.getBoundingClientRect().top : 0;
    const dy = hero.getBoundingClientRect().top - top - nh + i * step();
    (sc ?? window).scrollBy({ top: dy, behavior: 'smooth' });
  });
  // the next nights follow the party size; a sitting carries its date and time to the reservation
  const list = $<HTMLElement>('[data-mse-nights]');
  root.querySelector('.mmmsehm__party')!.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-mse-p]');
    if (!b) return;
    const p = mseClamp(st.party + +b.dataset.mseP!, 1, 8);
    mseSetState({ party: p });
    $('[data-mse-pn]').textContent = String(p);
    root.querySelector<HTMLButtonElement>('[data-mse-p="-1"]')!.disabled = p <= 1;
    root.querySelector<HTMLButtonElement>('[data-mse-p="1"]')!.disabled = p >= 8;
    list.innerHTML = nightsHtml();
  });
  root.querySelector<HTMLButtonElement>('[data-mse-p="-1"]')!.disabled = st.party <= 1;
  list.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-mse-night]'); if (b) mseSetState({ date: b.dataset.mseNight!, sitting: b.dataset.mseSit!, pick: undefined }); });
  $('[data-mse-counter]').addEventListener('click', () => mseSetState({ pref: 'counter', party: Math.min(st.party, 3), pick: undefined }));
  // the seasons: hover or press one to see its dish; the menu page opens on the one pressed
  const sl = $<HTMLElement>('.mmmsehm__sl');
  const show = (id: string) => { root.querySelectorAll<HTMLElement>('.mmmsehm__sf > img').forEach((im) => im.toggleAttribute('data-on', im.dataset.s === id)); sl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mseSeason === id))); };
  sl.addEventListener('pointerover', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-mse-season]'); if (b) show(b.dataset.mseSeason!); });
  sl.addEventListener('focusin', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-mse-season]'); if (b) show(b.dataset.mseSeason!); });
  sl.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-mse-season]'); if (b) { show(b.dataset.mseSeason!); mseSetState({ season: b.dataset.mseSeason }); } });
  const timers = mseTimers();
  let stop: (() => void) | undefined;
  if (opts.autoplay && !rm) stop = mseScript(root, timers, C.map((_, i) => [i === 0 ? 2600 : 3200, () => course((cur + 1) % C.length)] as [number, () => void]));
  return {
    course,
    destroy() { timers.clear(); stop?.(); ro.disconnect(); document.removeEventListener('scroll', onScroll, { capture: true }); root.remove(); },
  };
}
