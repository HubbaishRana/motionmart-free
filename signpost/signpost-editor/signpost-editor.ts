/*!
 * Editor · Motionmart · Signpost website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * The live editor: the block list on the left, the same page live in a phone on the right. Drag a block by its handle
 * (it follows the pointer one to one, the others make room, past the ends it rubber-bands, and on release it springs
 * into place carrying the speed you let go at) and the page beside it reorders. With the keyboard, focus a handle, press
 * Space to lift, the arrow keys to move, Space or Enter to drop and Escape to cancel. Pick a theme or a header style and
 * the whole page restyles as one coordinated morph (View Transitions; a clip-path wipe from the swatch side where the API
 * is missing; instant with reduced motion). Add any of seven block types and it wipes in from the side you chose it on.
 * Open a block to edit its words and link; the preview follows as you type. Every change calls onChange(state).
 */
export interface SignpostEditorState {
  blocks: GWBlock[];
  theme: string;
  header: GWHeader;
}
export interface SignpostEditorOptions {
  dark?: boolean;
  autoplay?: boolean;
  photos?: GWPhotos;
  /** Base URL of the kit's fonts (default: the Motionmart CDN). */
  assets?: string;
  /** Theme id to start on (poster, newsprint, riso, night, garden, tiles). */
  theme?: string;
  header?: GWHeader;
  /** Your own blocks; default Ren's eight. */
  blocks?: GWBlock[];
  onChange?: (state: SignpostEditorState) => void;
  onNavigate?: (page: GWNav, anchor?: string) => void;
}
export interface SignpostEditor {
  setTheme(id: string): void;
  /** Moves a block to a new position with the same lift, glide and spring as a drag. */
  move(id: string, to: number): void;
  add(type: GWType): void;
  getState(): SignpostEditorState;
  destroy(): void;
}
const CSS = `
.mmgwed__top{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px 20px;padding:clamp(22px,3.4cqi,40px) 0 clamp(18px,2.4cqi,28px)}
.mmgwed__top h1{font-size:clamp(38px,5.4cqi,72px)}
.mmgwed__saved{display:inline-flex;align-items:center;gap:7px;padding-bottom:6px;font-size:14.5px;color:var(--gw-soft)}
.mmgwed__saved svg{color:var(--gw-at)}
.mmgwed__view{display:none;margin-left:auto}
.mmgwed__grid{display:grid;grid-template-columns:minmax(0,600px) minmax(0,1fr);gap:clamp(20px,3cqi,44px);align-items:start}
.mmgwed__panel{display:grid;gap:26px;min-width:0;max-width:560px}
.mmgwed__sec h2{display:flex;align-items:baseline;gap:10px;margin:0 0 12px;font-family:var(--gw-disp);font-stretch:118%;font-size:24px;font-weight:500;letter-spacing:-.02em}
.mmgwed__sec h2 small{font-family:var(--gw-sans);font-size:14px;font-weight:400;color:var(--gw-soft)}
.mmgwed__hint{margin:-4px 0 12px;font-size:14.5px;color:var(--gw-soft)}
.mmgwed__themes{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px}
.mmgwed__th{display:grid;gap:7px;justify-items:stretch;text-align:center;font-size:13.5px;color:var(--gw-soft)}
.mmgwed__th > span{display:grid;align-content:start;gap:4px;aspect-ratio:1/1.18;padding:9px 8px;border-radius:10px;background:var(--b);box-shadow:0 0 0 1px var(--gw-line);transition:box-shadow .2s,transform .25s cubic-bezier(.3,1.4,.5,1)}
.mmgwed__th > span > i{display:block;height:13px;border-radius:min(var(--r),6px);background:var(--c);box-shadow:var(--rule,none)}
.mmgwed__th > span > i:first-child{height:22px;width:70%}
.mmgwed__th > span > i.mmgwed__half{width:48%}
.mmgwed__th:hover > span{transform:translateY(-2px)}
.mmgwed__th[aria-checked="true"]{color:var(--gw-text)}
.mmgwed__th[aria-checked="true"] > span{box-shadow:0 0 0 2px var(--gw-bg),0 0 0 4px var(--gw-at)}
.mmgwed__hrow{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-top:14px;font-size:14.5px;color:var(--gw-soft)}
.mmgwed__list{position:relative;display:grid;gap:8px;margin:0;padding:0;list-style:none}
.mmgwed__it{position:relative;border-radius:10px;background:var(--gw-paper);box-shadow:0 0 0 1px var(--gw-line),0 1px 2px rgb(18 18 30/.05);touch-action:pan-y}
.mmgwed__list[data-drag] .mmgwed__it:not([data-lift]){transition:transform .26s cubic-bezier(.2,.9,.3,1)}
.mmgwed__it[data-lift]{z-index:5;box-shadow:0 0 0 2px var(--gw-at),0 22px 40px -18px rgb(18 18 30/.45);cursor:grabbing}
.mmgwed__rw{display:grid;grid-template-columns:38px 38px minmax(0,1fr) 44px;align-items:center;gap:8px;min-height:62px;padding:6px 6px 6px 2px}
.mmgwed__h{display:grid;place-items:center;width:38px;height:50px;border-radius:8px;color:var(--gw-faint);cursor:grab;touch-action:none;transition:color .2s,background-color .2s}
.mmgwed__h:hover{color:var(--gw-text);background:var(--gw-sunk)}
.mmgwed__it[data-lift] .mmgwed__h{color:var(--gw-at);cursor:grabbing}
.mmgwed__sw{display:grid;place-items:center;width:38px;height:38px;border-radius:min(var(--r,6px),12px);background:var(--f);color:var(--fi);box-shadow:inset 0 0 0 1px var(--gw-line);transition:background-color .45s,color .45s,border-radius .45s}
.mmgwed__mn{min-width:0;padding:6px 0;text-align:left}
.mmgwed__mn b{display:block;overflow:hidden;font-size:15.5px;font-weight:500;white-space:nowrap;text-overflow:ellipsis}
.mmgwed__mn small{display:block;overflow:hidden;font-size:13.5px;color:var(--gw-soft);white-space:nowrap;text-overflow:ellipsis}
.mmgwed__it[data-hidden] .mmgwed__mn,.mmgwed__it[data-hidden] .mmgwed__sw{opacity:.42}
.mmgwed__ic{display:grid;place-items:center;width:44px;height:44px;border-radius:8px;color:var(--gw-soft);transition:color .2s,background-color .2s}
.mmgwed__ic:hover{background:var(--gw-sunk);color:var(--gw-text)}
.mmgwed__more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .34s cubic-bezier(.16,1,.3,1)}
.mmgwed__it[data-open] .mmgwed__more{grid-template-rows:1fr}
.mmgwed__more > div{overflow:hidden}
.mmgwed__fs{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:6px 14px 16px 50px}
.mmgwed__fs label{display:grid;gap:5px;font-size:13.5px;color:var(--gw-soft)}
.mmgwed__fs label.mmgwed__wide{grid-column:1 / -1}
.mmgwed__fs input{height:42px;padding:0 11px;border-radius:8px;background:var(--gw-paper);box-shadow:inset 0 0 0 1px var(--gw-strong);font-size:15px;color:var(--gw-text)}
.mmgwed__fs input:focus{box-shadow:inset 0 0 0 1.5px var(--gw-at)}
.mmgwed__del{justify-self:start;display:inline-flex;align-items:center;gap:6px;height:36px;padding:0 10px;margin-left:-10px;border-radius:8px;font-size:14.5px;color:var(--gw-soft)}
.mmgwed__del:hover{color:var(--gw-text);background:var(--gw-sunk)}
.mmgwed__add{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:52px;margin-top:10px;border-radius:10px;box-shadow:inset 0 0 0 1.5px var(--gw-strong);font-size:15.5px;color:var(--gw-text);transition:background-color .2s}
.mmgwed__add:hover{background:var(--gw-paper)}
.mmgwed__add svg{transition:transform .3s cubic-bezier(.16,1,.3,1)}
.mmgwed__add[aria-expanded="true"] svg{transform:rotate(45deg)}
.mmgwed__tps{display:grid;grid-template-rows:0fr;transition:grid-template-rows .34s cubic-bezier(.16,1,.3,1)}
.mmgwed__tps[data-open]{grid-template-rows:1fr}
.mmgwed__tps > div{overflow:hidden}
.mmgwed__tg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding-top:10px}
.mmgwed__tg > button{display:grid;justify-items:start;gap:10px;padding:12px;border-radius:10px;background:var(--gw-paper);box-shadow:0 0 0 1px var(--gw-line);font-size:14.5px;text-align:left;transition:transform .22s cubic-bezier(.3,1.4,.5,1),box-shadow .2s}
.mmgwed__tg > button:hover{box-shadow:0 0 0 1.5px var(--gw-at)}
.mmgwed__tg > button:active{transform:scale(.97)}
.mmgwed__tg > button svg{color:var(--gw-at)}
.mmgwed__stage{position:relative;display:grid;justify-items:center;gap:12px;padding:clamp(18px,2.4cqi,30px);border-radius:16px;background:var(--gw-sunk)}
.mmgwed__dev{position:relative}
.mmgwed__dev .mmgw__scr{background:var(--p-bg-now,#fff)}
.mmgwed__ov{position:absolute;inset:0;z-index:2;overflow:hidden;pointer-events:none}
.mmgwed__cap{display:flex;align-items:center;gap:8px;font-size:14px;color:var(--gw-soft)}
.mmgwed__cap button{color:var(--gw-at);text-decoration:underline;text-underline-offset:3px}
@container (max-width:980px){
  .mmgwed__grid{grid-template-columns:minmax(0,1fr)}
  .mmgwed__view{display:inline-flex}
  .mmgwed__panel{max-width:none}
  .mmgwed[data-view="edit"] .mmgwed__stage,.mmgwed[data-view="preview"] .mmgwed__panel{display:none}
  .mmgwed__stage{position:relative;top:0}
}
@container (max-width:560px){.mmgwed__themes{grid-template-columns:repeat(3,minmax(0,1fr))}.mmgwed__th > span{aspect-ratio:1/.82}.mmgwed__tg{grid-template-columns:repeat(2,minmax(0,1fr))}.mmgwed__fs{grid-template-columns:1fr;padding-left:14px}.mmgwed__top h1{font-size:40px}}
`;
// ---- Signpost kit (one engine for every Signpost page: the link-in-bio page, the editor, analytics, templates, settings) ----
// Fork of fieldday-base.tpl (itself a website fork of pro-base.tpl): no phone chrome, a full-width container root.
const GW_CSS = `
.mmgw,.mmgw *,.mmgw *::before,.mmgw *::after{box-sizing:border-box}
.mmgw{--mmgw-a:var(--signpost-accent,#8800b4);--mmgw-ink:var(--signpost-ink,#ffffff);position:relative;width:100%;min-width:0;container-type:inline-size;isolation:isolate;-webkit-tap-highlight-color:transparent;font-variant-numeric:tabular-nums;text-wrap:pretty}
:where(.mmgw) button,:where(.mmgw) input{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;text-align:inherit;letter-spacing:inherit}
:where(.mmgw) button{cursor:pointer}
:where(.mmgw) h1,:where(.mmgw) h2,:where(.mmgw) h3,:where(.mmgw) p,:where(.mmgw) figure,:where(.mmgw) ul{margin:0}
:where(.mmgw) a{color:inherit}
.mmgw img{display:block;-webkit-user-drag:none}
.mmgw canvas{display:block}
.mmgw [hidden]{display:none!important}
.mmgw-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.mmgw *{transition-duration:.01s!important;animation:none!important}}
`;
/** Injects the kit CSS (plus the pack's own theme CSS) once per page. */
export function gwInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmgw-css')) return;
  const s = document.createElement('style');
  s.id = 'mmgw-css';
  s.textContent = GW_CSS + GW_THEME_CSS;
  document.head.appendChild(s);
}
/** Adds a screen's own CSS once per page under <style id>. */
export function gwCss(id: string, css: string) {
  if (typeof document === 'undefined' || document.getElementById(id)) return;
  const s = document.createElement('style');
  s.id = id;
  s.textContent = css;
  document.head.appendChild(s);
}
export const gwReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const gwClamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const gwLerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const gwOut = (t: number) => 1 - (1 - gwClamp(t)) ** 3;
export const gwEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
/** Seeded random, so every frame and every screenshot shows the same thing. */
export function gwRand(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)), ((s ^= s >>> 16) >>> 0) / 4294967296);
}
/** Deterministic hash 0..1 for demo data. */
export function gwHash(str: string) {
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
export function gwSpring(x = 0, k = 170, c = 20) {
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
export function gwLoop(el: Element, frame: (dt: number, t: number) => boolean | void) {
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
/** Timers that die with the screen. */
export function gwTimers() {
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
export type GWTimers = ReturnType<typeof gwTimers>;
/** A scripted demo: steps of [delay ms, action], looped. It stops for good once a person touches the screen. */
export function gwScript(root: HTMLElement, timers: GWTimers, seq: [number, () => void][], loop = true) {
  let n = 0, live = true;
  const stop = () => (live = false);
  root.addEventListener('pointerdown', (e) => e.isTrusted && stop(), { once: true });
  root.addEventListener('keydown', (e) => e.isTrusted && stop(), { once: true });
  const next = () => {
    if (!live || (!loop && n >= seq.length)) return;
    const [ms, fn] = seq[n++ % seq.length]!;
    timers.after(ms, () => live && (fn(), next()));
  };
  next();
  return stop;
}
/** Rolling digits for values that settle (counts, prices). Timers write plain text. */
export function gwRoll(el: HTMLElement, text: string) {
  if (el.dataset.t === text) return;
  const prev = el.dataset.t;
  el.dataset.t = text;
  el.setAttribute('aria-label', text);
  const cols = () => Array.from(el.children) as HTMLElement[];
  const sp = (ch: string) => (ch === ' ' ? '&nbsp;' : gwEsc(ch));
  if (gwReduced() || prev === undefined || prev.length !== text.length || cols().length !== text.length) {
    el.classList.add('mmgw__roll');
    el.innerHTML = [...text].map((ch) => (/\d/.test(ch) ? `<span class="mmgw__rd" aria-hidden="true"><span style="transform:translateY(-${+ch * 10}%)">${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>` : `<span aria-hidden="true">${sp(ch)}</span>`)).join('');
    return;
  }
  [...text].forEach((ch, i) => {
    const c = cols()[i]!;
    if (/\d/.test(ch) && c.classList.contains('mmgw__rd')) (c.firstElementChild as HTMLElement).style.transform = `translateY(-${+ch * 10}%)`;
    else if (c.textContent !== ch) c.innerHTML = sp(ch);
  });
}
/** Scale between screen pixels and the root's own pixels (store stage, covers and reels scale the phone). */
export const gwScale = (root: HTMLElement) => root.getBoundingClientRect().width / (root.offsetWidth || 1) || 1;
/** Pointer position in the element's own pixels, correct on a scaled host. */
export function gwPt(el: Element, e: { clientX: number; clientY: number }) {
  const r = el.getBoundingClientRect();
  const k = r.width / ((el as HTMLElement).offsetWidth || r.width || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
}
/**
 * An element's CSS size, kept current by one shared ResizeObserver (reading clientWidth every frame forces layout).
 */
const GW_SIZES = new WeakMap<Element, [number, number]>();
let GW_RO: ResizeObserver | null = null;
export function gwSize(el: Element): [number, number] {
  let s = GW_SIZES.get(el);
  if (!s) {
    s = [(el as HTMLElement).clientWidth || 300, (el as HTMLElement).clientHeight || 200];
    GW_SIZES.set(el, s);
    (GW_RO ??= new ResizeObserver((es) => es.forEach((e) => GW_SIZES.set(e.target, [Math.round(e.contentRect.width) || 300, Math.round(e.contentRect.height) || 200])))).observe(el);
  }
  return s;
}
/** A canvas sized to its box at the screen's density (at least 2x so it stays crisp when scaled). */
export function gwFit(cv: HTMLCanvasElement, w?: number, h?: number) {
  const sz = w == null || h == null ? gwSize(cv) : null;
  const W = w ?? sz![0], H = h ?? sz![1];
  const d = Math.min(3, Math.max(2, typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1));
  if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
  const ctx = cv.getContext('2d')!;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  return { ctx, w: W, h: H, d };
}
/** A CSS custom property of an element (computed style reused for 400 ms, since canvases ask often). */
const GW_VARS = new WeakMap<Element, { t: number; cs: CSSStyleDeclaration }>();
export function gwVar(el: Element, name: string, fb = '#888') {
  const now = typeof performance !== 'undefined' ? performance.now() : 0;
  let c = GW_VARS.get(el);
  if (!c || now - c.t > 400) { c = { t: now, cs: getComputedStyle(el) }; GW_VARS.set(el, c); }
  return c.cs.getPropertyValue(name).trim() || fb;
}
/** Line icons on a 24 px grid, one stroke width. Packs add their own with Object.assign. */
export const GW_IC: Record<string, string> = {
  back: '<path d="m14.5 5-7 7 7 7"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  chev: '<path d="m9.5 6 6 6-6 6"/>',
  down: '<path d="m6 9.5 6 6 6-6"/>',
  up: '<path d="m6 14.5 6-6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M6 12h12"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  checkc: '<circle cx="12" cy="12" r="8.5"/><path d="m8.2 12.3 2.6 2.6 5-5.4"/>',
  circle: '<circle cx="12" cy="12" r="8.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"/><path d="M10 20.5h4"/>',
  you: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
  heart: '<path d="M12 19.5s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10-7.5 10z"/>',
  share: '<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8 10.5H6.5a1 1 0 0 0-1 1V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-7.5a1 1 0 0 0-1-1H16"/>',
  more: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
  morec: '<circle cx="12" cy="12" r="8.5"/><circle cx="8" cy="12" r=".9" fill="currentColor"/><circle cx="12" cy="12" r=".9" fill="currentColor"/><circle cx="16" cy="12" r=".9" fill="currentColor"/>',
  eye: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  camera: '<path d="M4 8.5A2 2 0 0 1 6 6.5h2l1.5-2h5l1.5 2h2a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.5" r="3.5"/>',
  photo: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".9" fill="currentColor"/>',
  alert: '<path d="M12 4 21 19.5H3z"/><path d="M12 10v4.5"/><circle cx="12" cy="17" r=".9" fill="currentColor"/>',
  edit: '<path d="M5 19h4L19 9l-4-4L5 15z"/><path d="m13.5 6.5 4 4"/>',
  trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7"/>',
  filter: '<path d="M4 6.5h16M7 12h10M10 17.5h4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M6 18l1.6-1.6M16.4 7.6 18 6"/>',
  chat: '<path d="M4.5 12a7.5 7 0 1 1 3.6 6l-3.6 1 1-3.3A6.8 6.8 0 0 1 4.5 12z"/>',
  send: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  star: '<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9 1 5.6-5.1-2.7-5 2.7.9-5.6-4-3.9 5.6-.8z"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 14.5h4"/>',
  doc: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z"/><path d="M14 3.5V8h4M9 12.5h6M9 16h6"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  clip: '<path d="m18.5 11.5-6.4 6.4a4.2 4.2 0 0 1-6-6l7-7a2.8 2.8 0 0 1 4 4l-7 7a1.4 1.4 0 0 1-2-2l6.4-6.4"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5S9.6 5.9 12 3.5z"/>',
  logout: '<path d="M14 4.5H6.5v15H14M10 12h10M16.5 8.5 20 12l-3.5 3.5"/>',
  sliders: '<path d="M5 7h9M18 7h1M5 17h1M10 17h9"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
  phone: '<path d="M6.5 3.8h3l1.4 4-2 1.4a10.5 10.5 0 0 0 5.9 5.9l1.4-2 4 1.4v3a2 2 0 0 1-2.2 2A15.6 15.6 0 0 1 4.5 6a2 2 0 0 1 2-2.2z"/>',
  help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 0 1 4.8 1c0 1.7-2.4 2-2.4 3.5"/><circle cx="12" cy="17" r=".9" fill="currentColor"/>',
  shield: '<path d="M12 3.5 19 6v5.5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6z"/>',
  moon: '<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/>',
  list: '<path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12"/><circle cx="4.5" cy="6.5" r=".9" fill="currentColor"/><circle cx="4.5" cy="12" r=".9" fill="currentColor"/><circle cx="4.5" cy="17.5" r=".9" fill="currentColor"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="m7.5 15 3.5-4 3 2.5L19 8"/>',
  bookmark: '<path d="M6.5 4h11v16.5L12 16.5 6.5 20.5z"/>',
  refresh: '<path d="M19 12a7 7 0 1 1-2.1-5M19 4.5V8h-3.5"/>',
  wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><rect x="4" y="8" width="16.5" height="11.5" rx="2.5"/><circle cx="16" cy="13.8" r="1.2" fill="currentColor"/>',
  bank: '<path d="M3.5 9.5 12 4.5l8.5 5zM5.5 10v7M10 10v7M14 10v7M18.5 10v7M3.5 19.5h17"/>',
  qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5z"/>',
  face: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 9v1.5M15 9v1.5M12 9.5v3.5h-1M9.5 16a4 4 0 0 0 5 0"/>',
};
export const gwIcon = (k: string, size = 20) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GW_IC[k] ?? ''}</svg>`;
/** Chevron for rows that push. */
export const gwChev = () => `<svg class="mmgw__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>`;
/** Unsplash demo photo URL for a key of the pack photo map; `photos` swaps in your own. */
export function gwSrc(photos: Partial<Record<string, string>> | undefined, key: string, w = 600, h = 0): string {
  const own = photos?.[key];
  if (own) return own;
  const id = (GW_PHOTOS as Record<string, string>)[key] ?? '';
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}${GW_FACES.has(key) ? '&crop=faces' : ''}&q=72`;
}
export function gwImg(photos: Partial<Record<string, string>> | undefined, key: string, alt: string, w = 600, h = 0, pos = ''): string {
  return `<img src="${gwSrc(photos, key, w, h)}" alt="${gwEsc(alt)}" loading="lazy" decoding="async" draggable="false"${pos ? ` style="object-position:${pos}"` : ''}>`;
}
export function gwAv(photos: Partial<Record<string, string>> | undefined, key: string, size = 40, alt = ''): string {
  return `<img class="mmgw__av" src="${gwSrc(photos, key, size * 3, size * 3)}" alt="${gwEsc(alt)}" width="${size}" height="${size}" style="width:${size}px;height:${size}px" loading="lazy" decoding="async" draggable="false">`;
}
/** Readable ink on the accent: whichever of white or the dark ink has more contrast. */
export function gwInk(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#ffffff';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.06 ? '#ffffff' : '#ffffff';
}
/**
 * Recolor: every Signpost screen reads --signpost-accent / --signpost-ink, so set them on the screen or any parent.
 * accentStyle('#4a7dff') gives both, with readable ink.
 */
export function accentStyle(accent: string): Record<string, string> {
  return { '--signpost-accent': accent, '--signpost-ink': gwInk(accent) };
}
const GW_DARK = false;
// ---- Signpost: a link-in-bio page for one creator (Ren Takeda, a home cook in Leeds) and the tool that edits it. ----
// Art direction: a poster you can tap. Every link is a flat colour field set in big expanded type (Anybody at 500,
// width 118%), Onest for reading, one violet accent for the thing to press. The page is phone first and keeps its
// rhythm on wide screens (name left, blocks right). One data model (blocks, theme, clicks) feeds every page.
// Signature: the live editor, where the page restyles and reorders as one coordinated motion.
const GW_THEME_CSS = `
.mmgw{overflow:clip;--gw-bg:#eff0f2;--gw-paper:#ffffff;--gw-sunk:#e3e4e8;--gw-text:#121215;--gw-soft:rgb(18 18 21/.66);--gw-faint:rgb(18 18 21/.5);--gw-line:rgb(18 18 21/.12);--gw-strong:rgb(18 18 21/.26);--gw-at:var(--mmgw-a);--gw-shadow:0 1px 2px rgb(18 18 30/.06),0 12px 32px -14px rgb(18 18 30/.22);--gw-red:#ff4a1c;--gw-sun:#ffd60a;--gw-disp:"Anybody","Archivo","Arial",system-ui,sans-serif;--gw-sans:"Onest",-apple-system,"Segoe UI",Roboto,system-ui,sans-serif;background:var(--gw-bg);color:var(--gw-text);font:400 16px/1.5 var(--gw-sans);color-scheme:light}
.mmgw.mmgw--dark{--gw-bg:#101013;--gw-paper:#1a1a1f;--gw-sunk:#232329;--gw-text:#f2f2f4;--gw-soft:rgb(242 242 244/.68);--gw-faint:rgb(242 242 244/.5);--gw-line:rgb(242 242 244/.13);--gw-strong:rgb(242 242 244/.28);--gw-at:color-mix(in oklab,var(--mmgw-a) 52%,#ffffff);--gw-shadow:0 0 0 1px rgb(242 242 244/.08),0 18px 40px -16px rgb(0 0 0/.7);color-scheme:dark}
.mmgw__disp{font-family:var(--gw-disp);font-stretch:118%;font-weight:500;letter-spacing:-.02em;line-height:.9}
.mmgw__wrap{width:100%;max-width:1320px;margin:0 auto;padding:0 clamp(16px,3.4cqi,44px)}
.mmgw__hd{position:sticky;top:0;z-index:30;background:color-mix(in srgb,var(--gw-bg) 88%,transparent);-webkit-backdrop-filter:blur(14px) saturate(160%);backdrop-filter:blur(14px) saturate(160%);box-shadow:inset 0 -1px 0 var(--gw-line)}
.mmgw__hd .mmgw__wrap{display:flex;align-items:center;gap:24px;height:64px}
.mmgw__logo{display:flex;align-items:center;gap:9px;font-family:var(--gw-disp);font-stretch:125%;font-size:21px;font-weight:500;letter-spacing:-.02em;white-space:nowrap}
.mmgw__logo svg{flex:none;width:26px;height:26px}
.mmgw__nav{display:flex;gap:4px;min-width:0;overflow-x:auto;scrollbar-width:none;margin-left:8px}
.mmgw__nav::-webkit-scrollbar{display:none}
.mmgw__nav > button{position:relative;flex:none;height:38px;padding:0 13px;border-radius:19px;font-size:15px;color:var(--gw-soft);transition:color .2s,background-color .2s}
.mmgw__nav > button:hover{color:var(--gw-text);background:var(--gw-sunk)}
.mmgw__nav > button[aria-current]{color:var(--gw-text);background:var(--gw-paper);box-shadow:inset 0 0 0 1px var(--gw-line)}
.mmgw__hd-r{display:flex;align-items:center;gap:10px;margin-left:auto}
.mmgw__url{font-size:14px;color:var(--gw-soft);white-space:nowrap}
.mmgw__go{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:42px;padding:0 20px;border-radius:10px;background:var(--mmgw-a);color:var(--mmgw-ink);font-size:15.5px;font-weight:500;white-space:nowrap;transition:transform .22s cubic-bezier(.3,1.4,.5,1),background-color .2s}
.mmgw__go:active{transform:scale(.97)}
.mmgw__go--line{background:var(--gw-paper);color:var(--gw-text);box-shadow:inset 0 0 0 1px var(--gw-strong)}
.mmgw__go--big{height:52px;padding:0 26px;font-size:17px;border-radius:12px}
.mmgw__go > svg{flex:none}
.mmgw button:focus-visible,.mmgw a:focus-visible,.mmgw [tabindex]:focus-visible,.mmgw input:focus-visible,.mmgw textarea:focus-visible{outline:2px solid var(--gw-at);outline-offset:2px}
.mmgw__ft{margin-top:96px;padding:48px 0 36px;box-shadow:inset 0 1px 0 var(--gw-line);font-size:14.5px;color:var(--gw-soft)}
.mmgw__ft .mmgw__wrap{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr;gap:28px}
.mmgw__ft b{display:block;margin-bottom:8px;color:var(--gw-text);font-weight:500}
.mmgw__ft button{display:block;padding:3px 0;color:var(--gw-soft);transition:color .2s}
.mmgw__ft button:hover{color:var(--gw-text)}
.mmgw__ft .mmgw__big{font-family:var(--gw-disp);font-stretch:125%;font-size:40px;line-height:.95;font-weight:500;letter-spacing:-.02em;color:var(--gw-text)}
.mmgw__legal{grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:6px 24px;padding-top:24px;margin-top:8px;box-shadow:inset 0 1px 0 var(--gw-line);font-size:13.5px;color:var(--gw-faint)}
.mmgw.mmgw__portal{position:fixed;inset:0;z-index:2147480000;width:auto;container-type:normal;overflow:visible;background:none;pointer-events:none}
.mmgw__portal > *{pointer-events:auto}
.mmgw__portal > .mmgw__toast{pointer-events:none}
.mmgw__curtain{position:absolute;inset:0;z-index:60;pointer-events:none;overflow:clip}
.mmgw__curtain > i{position:absolute;inset:0;transform:translateY(101%)}
.mmgw__curtain > i:nth-child(1){background:var(--mmgw-a)}
.mmgw__curtain > i:nth-child(2){background:var(--gw-red)}
.mmgw__curtain > i:nth-child(3){background:#121215}
.mmgw__toast{position:fixed;z-index:70;left:50%;bottom:24px;display:flex;align-items:center;gap:10px;max-width:calc(100% - 32px);padding:13px 18px;border-radius:12px;background:var(--gw-text);color:var(--gw-bg);font-size:15px;transform:translate(-50%,16px);opacity:0;transition:transform .4s cubic-bezier(.2,1.2,.4,1),opacity .25s;pointer-events:none}
.mmgw__toast--on{transform:translate(-50%,0);opacity:1}
.mmgw__toast > svg{flex:none}
.mmgw .mmgw__roll{display:inline-flex;align-items:flex-start;line-height:1.1em;white-space:nowrap}
.mmgw .mmgw__rd{display:inline-block;height:1.1em;line-height:1.1em;overflow:hidden;vertical-align:top}
.mmgw .mmgw__rd > span{display:flex;flex-direction:column;transition:transform .62s cubic-bezier(.2,1.15,.35,1)}
.mmgw .mmgw__rd > span > span{height:1.1em;line-height:1.1em;text-align:center}
.mmgw__seg{display:inline-flex;padding:3px;border-radius:11px;background:var(--gw-sunk)}
.mmgw__seg > button{height:34px;padding:0 13px;border-radius:8px;font-size:14.5px;color:var(--gw-soft);transition:background-color .2s,color .2s,box-shadow .2s}
.mmgw__seg > button[aria-pressed="true"]{background:var(--gw-paper);color:var(--gw-text);box-shadow:0 1px 2px rgb(0 0 0/.08),inset 0 0 0 1px var(--gw-line)}
.mmgw__dev{position:relative;flex:none;width:calc(410px * var(--k,1));height:calc(852px * var(--k,1));border-radius:calc(58px * var(--k,1));background:#16161a;box-shadow:inset 0 0 0 calc(1.5px * var(--k,1)) #3a3a42,0 2px 4px rgb(0 0 0/.12),0 30px 60px -28px rgb(18 18 30/.5)}
.mmgw__scr{position:absolute;inset:calc(10px * var(--k,1));border-radius:calc(48px * var(--k,1));overflow:hidden;background:#fff;isolation:isolate}
.mmgw__scrin{width:390px;height:832px;transform:scale(var(--k,1));transform-origin:0 0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}
.mmgw__scrin::-webkit-scrollbar{display:none}
.mmgw__scrin > .mmgwp{padding-top:62px}
.mmgw__isl{position:absolute;z-index:3;left:50%;top:calc(21px * var(--k,1));width:calc(112px * var(--k,1));height:calc(32px * var(--k,1));margin-left:calc(-56px * var(--k,1));border-radius:99px;background:#050506;pointer-events:none}
.mmgwl{display:block}
.mmgwl__w{display:inline-block;white-space:nowrap;margin-right:.24em}
.mmgwl--lines .mmgwl__w{display:block;margin-right:0}
.mmgwl__c{display:inline-block;overflow:clip;vertical-align:top;padding:.1em 0 .06em;margin:-.1em 0 -.06em}
.mmgwp--rise .mmgwl__c > span,.mmgw__rise .mmgwl__c > span{display:inline-block;animation:mmgw-up .95s cubic-bezier(.16,1,.3,1) both}
@keyframes mmgw-up{from{transform:translateY(112%)}}
/* ---- the link-in-bio page (one renderer for the page, the editor preview, analytics and templates) ---- */
.mmgwp{--p-bg:#ffffff;--p-text:#111111;--p-r:6px;--p-w:118%;container-type:inline-size;position:relative;min-height:100%;background:var(--p-bg);color:var(--p-text);font:400 16px/1.45 var(--gw-sans);padding:18px 14px 26px;transition:background-color .45s,color .45s}
.mmgwp *{box-sizing:border-box}
.mmgwp__in{max-width:560px;margin:0 auto}
.mmgwp__hd{position:relative;container-type:inline-size}
.mmgwp__name{font-family:var(--gw-disp);font-stretch:var(--p-w);font-weight:500;font-size:calc(clamp(48px,22cqi,150px) * var(--p-ts,1));line-height:.84;letter-spacing:-.035em;margin:0}
.mmgwp__bio{max-width:34ch;margin:14px 0 0;font-size:16.5px;line-height:1.42;color:color-mix(in srgb,var(--p-text) 74%,var(--p-bg))}
.mmgwp__me{margin:0;overflow:hidden;background:color-mix(in srgb,var(--p-text) 10%,var(--p-bg))}
.mmgwp__me img{width:100%;height:100%;object-fit:cover}
.mmgwp__hd--portrait .mmgwp__me{width:84px;height:84px;margin-bottom:18px;border-radius:calc(var(--p-r) + 10px)}
.mmgwp__hd--photo{display:flex;flex-direction:column}
.mmgwp__hd--photo .mmgwp__me{order:2;aspect-ratio:4/3.6;margin-top:16px;border-radius:var(--p-r)}
.mmgwp__hd--photo .mmgwp__bio{order:3}
.mmgwp__hd--poster{display:grid;grid-template-columns:minmax(0,1fr) 37%;column-gap:14px;padding:16px 16px 16px;border-radius:var(--p-r);background:var(--f0);color:var(--fi0)}
.mmgwp__hd--poster .mmgwp__me{grid-column:2;grid-row:2;aspect-ratio:3/3.5;margin-top:16px;border-radius:max(0px,calc(var(--p-r) - 3px))}
.mmgwp__hd--poster .mmgwp__name{grid-column:1 / -1;grid-row:1;font-size:clamp(46px,21.5cqi,140px)}
.mmgwp__hd--poster .mmgwp__bio{grid-column:1;grid-row:2;align-self:end;color:color-mix(in srgb,var(--fi0) 84%,var(--f0))}
.mmgwp__list{display:grid;gap:9px;margin-top:12px}
.mmgwp__hd--portrait + .mmgwp__list,.mmgwp__hd--photo + .mmgwp__list{margin-top:22px}
.mmgwp--grid .mmgwp__list{grid-template-columns:repeat(2,minmax(0,1fr))}
.mmgwp--grid .mmgwp__b--feature,.mmgwp--grid .mmgwp__b--video,.mmgwp--grid .mmgwp__b--news,.mmgwp--grid .mmgwp__b--social,.mmgwp--grid .mmgwp__b--shop{grid-column:1 / -1}
.mmgwp__b{position:relative;display:block;margin:0;padding:17px 17px 19px;border-radius:var(--p-r);background:var(--f);color:var(--fi);text-decoration:none;overflow:hidden;isolation:isolate;transition:background-color .45s,color .45s,border-radius .45s,transform .2s cubic-bezier(.3,1.4,.5,1)}
a.mmgwp__b:active{transform:scale(.985)}
.mmgwp--rule .mmgwp__b,.mmgwp--rule .mmgwp__hd--poster{box-shadow:inset 0 0 0 2px var(--p-text)}
.mmgwp__b[hidden]{display:none}
.mmgwp__t{display:block;font-family:var(--gw-disp);font-stretch:var(--p-w);font-weight:500;font-size:calc(clamp(25px,7.6cqi,40px) * var(--p-ts,1));line-height:.96;letter-spacing:-.02em;text-wrap:balance}
.mmgwp--grid .mmgwp__b--link .mmgwp__t,.mmgwp--grid .mmgwp__b--book .mmgwp__t{font-size:clamp(21px,5.6cqi,30px)}
.mmgwp__s{display:block;margin-top:8px;font-size:15px;line-height:1.35;color:color-mix(in srgb,var(--fi) 80%,var(--f))}
.mmgwp__tx{position:relative;display:block;padding:15px 17px 18px}
.mmgwp__inv{position:absolute;inset:0;z-index:2;padding:inherit;background:var(--fi);color:var(--f);clip-path:inset(0 100% 0 0);transition:clip-path .44s cubic-bezier(.16,1,.3,1);pointer-events:none}
.mmgwp__inv .mmgwp__s{color:color-mix(in srgb,var(--f) 82%,var(--fi))}
[data-from="r"] > .mmgwp__inv,[data-from="r"] > .mmgwp__tx > .mmgwp__inv{clip-path:inset(0 0 0 100%)}
@media (hover:hover){a.mmgwp__b:hover > .mmgwp__inv,a.mmgwp__b:hover > .mmgwp__tx > .mmgwp__inv{clip-path:inset(0)}}
a.mmgwp__b:focus-visible > .mmgwp__inv,a.mmgwp__b:focus-visible > .mmgwp__tx > .mmgwp__inv{clip-path:inset(0)}
.mmgwp a:focus-visible,.mmgwp button:focus-visible,.mmgwp input:focus-visible{outline:2px solid var(--p-text);outline-offset:2px}
.mmgwp__b--feature,.mmgwp__b--video{padding:0}
.mmgwp__ph{display:block;margin:0;aspect-ratio:16/9.4;overflow:hidden}
.mmgwp__ph img{width:100%;height:100%;object-fit:cover;transition:transform .7s cubic-bezier(.16,1,.3,1)}
@media (hover:hover){a.mmgwp__b:hover .mmgwp__ph img{transform:scale(1.035)}}
.mmgwp__cue{display:inline-flex;align-items:center;height:34px;margin-top:14px;padding:0 14px;border-radius:max(4px,calc(var(--p-r) - 2px));background:var(--fi);color:var(--f);font-size:14.5px;font-weight:500}
.mmgwp__inv .mmgwp__cue{background:var(--f);color:var(--fi)}
.mmgwp__vid{position:relative;display:block;width:100%;aspect-ratio:16/9;padding:0;border:0;overflow:hidden;cursor:pointer;background:#000;color:#fff}
.mmgwp__vid img{width:100%;height:100%;object-fit:cover;transition:opacity .4s,transform .7s cubic-bezier(.16,1,.3,1)}
.mmgwp__vid[aria-pressed="true"] img{opacity:.42}
.mmgwp__play{position:absolute;left:14px;bottom:14px;display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--f);color:var(--fi);transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.mmgwp__vid:active .mmgwp__play{transform:scale(.92)}
.mmgwp__dur{position:absolute;right:12px;bottom:14px;padding:3px 8px;border-radius:6px;background:rgb(0 0 0/.62);color:#fff;font-size:13px}
.mmgwp__note{position:absolute;left:80px;bottom:18px;right:70px;font-size:14px;line-height:1.3;color:#fff;opacity:0;transition:opacity .3s}
.mmgwp__vid[aria-pressed="true"] .mmgwp__note{opacity:1}
.mmgwp__bar{position:absolute;left:0;right:0;bottom:0;height:4px;background:rgb(255 255 255/.25)}
.mmgwp__bar > i{position:absolute;inset:0;background:var(--f);transform:scaleX(0);transform-origin:0 50%}
.mmgwp__nf{display:flex;gap:8px;margin-top:14px}
.mmgwp__nf input{flex:1;min-width:0;height:46px;padding:0 13px;border:0;border-radius:max(4px,calc(var(--p-r) - 2px));background:color-mix(in srgb,var(--fi) 4%,var(--f));box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--fi) 50%,var(--f));color:var(--fi);font:inherit;font-size:16px}
.mmgwp__nf input::placeholder{color:color-mix(in srgb,var(--fi) 58%,var(--f))}
.mmgwp__nf input[aria-invalid="true"]{box-shadow:inset 0 0 0 2px var(--fi)}
.mmgwp__nf button,.mmgwp__buy button{flex:none;height:46px;padding:0 16px;border:0;border-radius:max(4px,calc(var(--p-r) - 2px));background:var(--fi);color:var(--f);font:inherit;font-size:15px;font-weight:500;cursor:pointer;transition:transform .2s cubic-bezier(.3,1.4,.5,1)}
.mmgwp__nf button:active,.mmgwp__buy button:active{transform:scale(.97)}
.mmgwp__msg{min-height:0;margin:8px 0 0;font-size:14.5px}
.mmgwp__msg:empty{display:none}
.mmgwp__b--news[data-done] .mmgwp__nf{display:none}
.mmgwp__b--shop{display:grid;grid-template-columns:92px minmax(0,1fr);gap:14px;align-items:start;padding:12px}
.mmgwp__th{margin:0;aspect-ratio:1;border-radius:max(3px,calc(var(--p-r) - 3px));overflow:hidden}
.mmgwp__th img{width:100%;height:100%;object-fit:cover}
.mmgwp__b--shop .mmgwp__t{font-size:clamp(22px,6cqi,30px)}
.mmgwp__b--shop .mmgwp__tx{padding:4px 0 0}
.mmgwp__buy{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px}
.mmgwp__b--shop .mmgwp__buy{grid-column:1 / -1;margin-top:0}
.mmgwp__buy > b{font-family:var(--gw-disp);font-stretch:var(--p-w);font-weight:500;font-size:28px;letter-spacing:-.02em}
.mmgwp__buy button[aria-pressed="true"]{background:transparent;color:var(--fi);box-shadow:inset 0 0 0 1.5px var(--fi)}
.mmgwp__b--social{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:12px 10px}
.mmgwp__b--social > a{display:grid;justify-items:center;gap:6px;padding:6px 0;border-radius:8px;color:inherit;text-decoration:none;font-size:13.5px}
.mmgwp__b--social > a > span:first-child{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:var(--fi);color:var(--f);transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
@media (hover:hover){.mmgwp__b--social > a:hover > span:first-child{transform:translateY(-3px)}}
.mmgwp__ft{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:22px;font-size:13.5px;color:color-mix(in srgb,var(--p-text) 62%,var(--p-bg))}
.mmgwp__ft button{padding:6px 0;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.mmgwp__ft button:hover{color:var(--p-text)}
.mmgwp--heat .mmgwp__b *{pointer-events:none}
.mmgwp__heat{position:absolute;z-index:4;top:8px;right:8px;padding:3px 9px;border-radius:7px;background:var(--p-text);color:var(--p-bg);font-size:14px;font-weight:500;font-variant-numeric:tabular-nums}
.mmgwp--heat .mmgwp__b{transition:opacity .3s,transform .3s}
.mmgwp--heat[data-hot] .mmgwp__b:not([data-hot]){opacity:.32}
@container (min-width:860px){
  .mmgwp__in{padding:clamp(10px,4cqi,56px) clamp(10px,4cqi,58px) 14px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,560px);gap:clamp(32px,6cqi,96px);max-width:1240px;align-items:start}
  .mmgwp__hd{position:sticky;top:clamp(28px,5cqi,72px)}
  .mmgwp__list{margin-top:0!important}
  .mmgwp__ft{grid-column:1 / -1}
  .mmgwp__bio{font-size:19px}
  .mmgwp__hd--poster{grid-template-rows:auto 1fr;grid-template-columns:minmax(0,1fr) 48%;min-height:min(calc(100vh - 2 * clamp(28px,5cqi,72px)),760px);padding:22px}
  .mmgwp__hd--poster .mmgwp__me{position:relative;aspect-ratio:auto;min-height:260px;margin-top:22px}
  .mmgwp__hd--poster .mmgwp__me img{position:absolute;inset:0}
  .mmgwp__hd--poster .mmgwp__name{font-size:clamp(64px,19cqi,150px)}
  .mmgwp__hd--poster .mmgwp__bio{max-width:30ch}
}
@container (max-width:860px){.mmgw__ft .mmgw__wrap{grid-template-columns:1fr 1fr}.mmgw__url{display:none}}
@container (max-width:560px){.mmgw__hd .mmgw__wrap{flex-wrap:wrap;gap:4px 10px;height:auto;padding-top:10px}.mmgw__nav{order:3;width:calc(100% + 32px);margin:0 -16px;padding:0 12px 8px}.mmgw__nav > button{padding:0 10px;font-size:14.5px}.mmgw__hd-r .mmgw__go{height:38px;padding:0 13px;font-size:14.5px}.mmgw__ft .mmgw__wrap{grid-template-columns:1fr}}
`;
Object.assign(GW_IC, {
  grip: '<circle cx="9" cy="6.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="6.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="9" cy="17.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="15" cy="17.5" r="1.3" fill="currentColor" stroke="none"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  feature: '<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M3.5 13.5h17M7 17h6"/>',
  video: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m10.5 9.3 4.2 2.7-4.2 2.7z" fill="currentColor"/>',
  news: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>',
  shop: '<path d="M5.5 8.5h13l-1 11h-11z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
  book: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h3"/>',
  social: '<circle cx="6.5" cy="12" r="2.3"/><circle cx="17.5" cy="6.5" r="2.3"/><circle cx="17.5" cy="17.5" r="2.3"/><path d="m8.6 11 6.8-3.4M8.6 13l6.8 3.4"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5.5h3v13H8zM13 5.5h3v13h-3z" fill="currentColor" stroke="none"/>',
  photos: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.6" cy="7.4" r=".9" fill="currentColor"/>',
  videos: '<rect x="3" y="6" width="18" height="12" rx="3.5"/><path d="m10.3 9.4 4.4 2.6-4.4 2.6z" fill="currentColor"/>',
  audio: '<path d="M4 12h1.5M7.5 8.5v7M11 5.5v13M14.5 8v8M18 10.5v3M20 12h0"/>',
  eyeoff: '<path d="M4 4.5 20 19.5"/><path d="M9.6 6A9.7 9.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.9 3.7M6.3 7.6A17 17 0 0 0 2.5 12S6 18.5 12 18.5c1.4 0 2.7-.3 3.8-.9"/><path d="M10 10a2.8 2.8 0 0 0 4 4"/>',
  phonedev: '<rect x="7" y="2.8" width="10" height="18.4" rx="2.6"/><path d="M10.5 18h3"/>',
  desktop: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M9 20h6M12 16.5V20"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2.2"/><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
  up2: '<path d="M12 19V5M6.5 10.5 12 5l5.5 5.5"/>',
});
const GW_PHOTOS = {
  ren: '1583394293214-28ded15ee548', stew: '1547592166-23ac45744acd', bowl: '1546069901-ba9599a7e63c', spice: '1547332226-395d746d139a',
  kitchen: '1769955817432-641929f613f0', market: '1572402123736-c79526db405a', tomatoes: '1598512752271-33f913a5af13', pasta: '1473093295043-cdd812d0e601',
  plating: '1577219491135-ce391730fb2c',
} as const;
export type GWKey = keyof typeof GW_PHOTOS;
export type GWPhotos = Partial<Record<GWKey, string>>;
const GW_FACES = new Set<string>(['ren']);

/* ---------- fonts (SIL Open Font License), served beside the kit ---------- */
export const GW_ASSETS = 'https://motionmart.store/kits/signpost/';
const GW_UR = {
  latin: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  'latin-ext': 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF',
};
export function gwFonts(assets?: string) {
  if (typeof document === 'undefined' || document.getElementById('mmgw-fonts')) return;
  const base = (assets ?? GW_ASSETS).replace(/\/?$/, '/');
  const s = document.createElement('style');
  s.id = 'mmgw-fonts';
  s.textContent = (['latin', 'latin-ext'] as const)
    .flatMap((k) => [
      `@font-face{font-family:'Anybody';font-style:normal;font-weight:400 500;font-stretch:50% 150%;font-display:swap;src:url('${base}fonts/anybody-${k}.woff2') format('woff2');unicode-range:${GW_UR[k]}}`,
      `@font-face{font-family:'Onest';font-style:normal;font-weight:400 600;font-display:swap;src:url('${base}fonts/onest-${k}.woff2') format('woff2');unicode-range:${GW_UR[k]}}`,
    ])
    .join('\n');
  document.head.appendChild(s);
}

/* ---------- the creator and the page (one data model for every Signpost page) ---------- */
export const GW_CREATOR = {
  name: 'Ren Takeda',
  bio: 'Home cooking, one pot at a time. Born in Osaka, cooking in Leeds since 2014.',
  address: 'signpost.example/ren',
  domain: 'links.rentakeda.com',
};
export type GWType = 'feature' | 'video' | 'link' | 'news' | 'shop' | 'book' | 'social';
export interface GWBlock {
  id: string;
  type: GWType;
  title: string;
  sub: string;
  url: string;
  photo?: GWKey;
  price?: string;
  cue?: string;
  hidden?: boolean;
}
export const GW_BLOCKS: GWBlock[] = [
  { id: 'cookbook', type: 'feature', title: 'One Pot, my first cookbook, is out 6 March', sub: '82 recipes for one pan and a Sunday. Signed copies until 28 February.', url: 'https://rentakeda.example/one-pot', photo: 'bowl', cue: 'Pre-order a signed copy' },
  { id: 'stew', type: 'video', title: 'Sunday stew, start to finish', sub: 'A new video every Sunday at 9:00', url: 'https://rentakeda.example/videos/sunday-stew', photo: 'stew', price: '14:20' },
  { id: 'letter', type: 'news', title: 'The Sunday letter', sub: 'One recipe and a market list, every Sunday at 7:00. 1,912 readers.', url: 'https://rentakeda.example/letter' },
  { id: 'class', type: 'book', title: 'Cook with me in Leeds', sub: 'Sat 12 December, 10:30 to 13:30, 6 places left', url: 'https://rentakeda.example/classes', price: '£45' },
  { id: 'pepper', type: 'shop', title: 'Ren’s pepper blend, 120 g', sub: 'Ground to order, posted on Mondays', url: 'https://rentakeda.example/shop/pepper-blend', photo: 'spice', price: '£8.50' },
  { id: 'recipes', type: 'link', title: 'Every recipe, by ingredient', sub: 'rentakeda.example/recipes', url: 'https://rentakeda.example/recipes' },
  { id: 'tools', type: 'link', title: 'The knives and pans I use', sub: 'And the ones I gave away', url: 'https://rentakeda.example/kit' },
  { id: 'social', type: 'social', title: 'Elsewhere', sub: 'Photos, videos, audio, email', url: '' },
];
export const gwBlocks = () => GW_BLOCKS.map((b) => ({ ...b }));
export const GW_SOCIAL: [string, string][] = [['photos', 'Photos'], ['videos', 'Videos'], ['audio', 'Audio'], ['mail', 'Email']];
export const GW_TYPES: Record<GWType, { name: string; icon: string; make: () => Omit<GWBlock, 'id'> }> = {
  link: { name: 'Link', icon: 'link', make: () => ({ type: 'link', title: 'Winter soups, the whole list', sub: 'rentakeda.example/soups', url: 'https://rentakeda.example/soups' }) },
  feature: { name: 'Featured link', icon: 'feature', make: () => ({ type: 'feature', title: 'Pasta night at the market hall', sub: 'Thursday 10 December, from 18:00', url: 'https://rentakeda.example/pasta-night', photo: 'pasta', cue: 'See the menu' }) },
  video: { name: 'Video', icon: 'video', make: () => ({ type: 'video', title: 'Tomatoes, three ways', sub: 'From the summer series', url: 'https://rentakeda.example/videos/tomatoes', photo: 'tomatoes', price: '9:05' }) },
  news: { name: 'Newsletter', icon: 'news', make: () => ({ type: 'news', title: 'Market notes', sub: 'What is good this week at Kirkgate, every Friday', url: 'https://rentakeda.example/market' }) },
  shop: { name: 'Shop item', icon: 'shop', make: () => ({ type: 'shop', title: 'Shichimi, small batch, 40 g', sub: 'Seven spices, made in Leeds', url: 'https://rentakeda.example/shop/shichimi', photo: 'market', price: '£6.00' }) },
  book: { name: 'Booking', icon: 'book', make: () => ({ type: 'book', title: 'Private class for four', sub: 'Your kitchen or mine, weekday evenings', url: 'https://rentakeda.example/private', price: '£220' }) },
  social: { name: 'Social row', icon: 'social', make: () => ({ type: 'social', title: 'Elsewhere', sub: 'Photos, videos, audio, email', url: '' }) },
};

/* ---------- themes: the same page in six designs ---------- */
export type GWHeader = 'poster' | 'portrait' | 'photo';
export interface GWTheme {
  id: string;
  name: string;
  note: string;
  bg: string;
  text: string;
  /** Block fields in order, [fill, ink]; the blocks take them in turn so the page keeps its rhythm in any order. */
  fields: [string, string][];
  radius: number;
  /** Font width of the display face (Anybody 50–150%). */
  wdth: number;
  layout: 'stack' | 'grid';
  header: GWHeader;
  rule?: boolean;
  dark?: boolean;
  fonts: string;
}
const GW_A: [string, string] = ['var(--mmgw-a)', 'var(--mmgw-ink)'];
export const GW_THEMES: GWTheme[] = [
  { id: 'poster', name: 'Poster', note: 'Flat colour fields and big expanded type', bg: '#ffffff', text: '#111111', fields: [GW_A, ['#ff4a1c', '#111111'], ['#ffd60a', '#111111'], ['#111111', '#ffffff']], radius: 6, wdth: 118, layout: 'stack', header: 'poster', fonts: 'Anybody 118%, Onest' },
  { id: 'newsprint', name: 'Newsprint', note: 'Black rules on white, condensed headlines', bg: '#ffffff', text: '#0d0d0d', fields: [['#ffffff', '#0d0d0d']], radius: 0, wdth: 64, layout: 'stack', header: 'portrait', rule: true, fonts: 'Anybody 64%, Onest' },
  { id: 'riso', name: 'Riso', note: 'Two inks, fluorescent pink and blue', bg: '#fff0f7', text: '#1a1033', fields: [['#ff48b0', '#1a1033'], ['#0078bf', '#ffffff']], radius: 22, wdth: 100, layout: 'stack', header: 'photo', fonts: 'Anybody 100%, Onest' },
  { id: 'night', name: 'Night market', note: 'Dark stalls and one sodium orange', bg: '#0f1012', text: '#f1f1f3', fields: [['#ff9f1c', '#141414'], ['#1f2126', '#f1f1f3'], ['#2b2e35', '#f1f1f3']], radius: 14, wdth: 108, layout: 'stack', header: 'photo', dark: true, fonts: 'Anybody 108%, Onest' },
  { id: 'garden', name: 'Garden', note: 'Leaf, moss and clay, soft round shapes', bg: '#e6eee2', text: '#14281c', fields: [['#1f5a3d', '#ffffff'], ['#a9c47f', '#14281c'], ['#a64a26', '#ffffff']], radius: 28, wdth: 92, layout: 'stack', header: 'portrait', fonts: 'Anybody 92%, Onest' },
  { id: 'tiles', name: 'Tiles', note: 'A two-column grid of square tiles', bg: '#e7e7e9', text: '#111111', fields: [['#111111', '#ffffff'], ['#ffffff', '#111111'], GW_A], radius: 4, wdth: 128, layout: 'grid', header: 'poster', fonts: 'Anybody 128%, Onest' },
];
/** The default page in the dark: the Poster theme at night. */
export const GW_POSTER_NIGHT: GWTheme = { ...GW_THEMES[0]!, id: 'poster-night', bg: '#111111', text: '#f4f4f4', fields: [GW_A, ['#ff4a1c', '#111111'], ['#ffd60a', '#111111'], ['#f4f4f4', '#111111']], dark: true };
export const gwTheme = (id: string) => (id === 'poster-night' ? GW_POSTER_NIGHT : GW_THEMES.find((t) => t.id === id) ?? GW_THEMES[0]!);

/** Text split into masked letters that rise in at most six steps; screen readers get the plain text. */
export function gwLetters(text: string, lines = false) {
  const n = text.replace(/\s/g, '').length || 1;
  let i = 0;
  const words = text.split(' ').map((w) => `<span class="mmgwl__w">${[...w].map((c) => `<span class="mmgwl__c"><span style="animation-delay:${Math.floor((i++ * 6) / n) * 65}ms">${gwEsc(c)}</span></span>`).join('')}</span>`);
  return `<span class="mmgw-sr">${gwEsc(text)}</span><span class="mmgwl${lines ? ' mmgwl--lines' : ''}" aria-hidden="true">${words.join('')}</span>`;
}
export interface GWPageOpts {
  photos?: GWPhotos;
  /** Header style; the theme's own when left out. */
  header?: GWHeader;
  /** Letters of the name rise in (first paint only). */
  rise?: boolean;
  /** Click share labels over each block (analytics). */
  heat?: Record<string, string>;
}
/** The link-in-bio page as HTML for a theme. Every Signpost page draws it with this one function. */
export function gwPage(blocks: GWBlock[], th: GWTheme, o: GWPageOpts = {}) {
  const shown = blocks.filter((b) => !b.hidden);
  const header = o.header ?? th.header;
  // a poster header takes the first field, so the blocks start one colour later and never merge with it
  const off = header === 'poster' && th.fields.length > 1 ? 1 : 0;
  const fieldOf = (b: GWBlock) => th.fields[(shown.indexOf(b) + off) % th.fields.length] ?? th.fields[0]!;
  const st = (f: [string, string]) => `--f:${f[0]};--fi:${f[1]}`;
  const tx = (b: GWBlock, inv = true) => `<span class="mmgwp__t">${gwEsc(b.title)}</span><span class="mmgwp__s">${gwEsc(b.sub)}</span>${inv ? `<span class="mmgwp__inv" aria-hidden="true"><span class="mmgwp__t">${gwEsc(b.title)}</span><span class="mmgwp__s">${gwEsc(b.sub)}</span>${b.cue ? `<span class="mmgwp__cue">${gwEsc(b.cue)}</span>` : ''}</span>` : ''}`;
  const heat = (b: GWBlock) => (o.heat?.[b.id] ? `<span class="mmgwp__heat">${o.heat[b.id]}</span>` : '');
  const one = (b: GWBlock) => {
    const a = `data-id="${b.id}" data-vt="b-${b.id}"${b.hidden ? ' hidden' : ''} style="${st(fieldOf(b))}"`;
    switch (b.type) {
      case 'feature':
        return `<a class="mmgwp__b mmgwp__b--feature" href="${gwEsc(b.url)}" data-link ${a}>${heat(b)}<span class="mmgwp__ph">${gwImg(o.photos, b.photo ?? 'bowl', '', 800, 470)}</span><span class="mmgwp__tx"><span class="mmgwp__t">${gwEsc(b.title)}</span><span class="mmgwp__s">${gwEsc(b.sub)}</span>${b.cue ? `<span class="mmgwp__cue">${gwEsc(b.cue)}</span>` : ''}<span class="mmgwp__inv" aria-hidden="true"><span class="mmgwp__t">${gwEsc(b.title)}</span><span class="mmgwp__s">${gwEsc(b.sub)}</span>${b.cue ? `<span class="mmgwp__cue">${gwEsc(b.cue)}</span>` : ''}</span></span></a>`;
      case 'video':
        return `<div class="mmgwp__b mmgwp__b--video" ${a}>${heat(b)}<button type="button" class="mmgwp__vid" data-play aria-pressed="false" aria-label="Play ${gwEsc(b.title)}, ${gwEsc(b.price ?? '')}">${gwImg(o.photos, b.photo ?? 'stew', '', 800, 450)}<span class="mmgwp__play">${gwIcon('play', 24)}</span><span class="mmgwp__note">Your video player loads here</span><span class="mmgwp__dur">${gwEsc(b.price ?? '')}</span><span class="mmgwp__bar"><i></i></span></button><span class="mmgwp__tx">${tx(b, false)}</span></div>`;
      case 'news':
        return `<form class="mmgwp__b mmgwp__b--news" novalidate data-news ${a}>${heat(b)}${tx(b, false)}<span class="mmgwp__nf"><label class="mmgw-sr" for="${b.id}-mail">Email address</label><input id="${b.id}-mail" type="email" inputmode="email" autocomplete="email" placeholder="you@example.com"><button type="submit">Subscribe</button></span><p class="mmgwp__msg" aria-live="polite"></p></form>`;
      case 'shop':
        return `<div class="mmgwp__b mmgwp__b--shop" ${a}>${heat(b)}<span class="mmgwp__th">${gwImg(o.photos, b.photo ?? 'spice', '', 240, 240)}</span><span class="mmgwp__tx">${tx(b, false)}</span><span class="mmgwp__buy"><b>${gwEsc(b.price ?? '')}</b><button type="button" data-bag aria-pressed="false">Add to bag</button></span></div>`;
      case 'book':
        return `<div class="mmgwp__b mmgwp__b--book" ${a}>${heat(b)}${tx(b, false)}<span class="mmgwp__buy"><b>${gwEsc(b.price ?? '')}</b><button type="button" data-hold aria-pressed="false">Book a place</button></span></div>`;
      case 'social':
        return `<nav class="mmgwp__b mmgwp__b--social" aria-label="${gwEsc(b.title)}" ${a}>${heat(b)}${GW_SOCIAL.map(([ic, l]) => `<a href="#${ic}" data-link><span>${gwIcon(ic, 22)}</span><span>${l}</span></a>`).join('')}</nav>`;
      default:
        return `<a class="mmgwp__b mmgwp__b--link" href="${gwEsc(b.url)}" data-link ${a}>${heat(b)}${tx(b)}</a>`;
    }
  };
  const f0 = th.fields[0]!;
  return `<div class="mmgwp mmgwp--${th.layout}${th.rule ? ' mmgwp--rule' : ''}${o.rise ? ' mmgwp--rise' : ''}${o.heat ? ' mmgwp--heat' : ''}" data-theme-id="${th.id}" style="--p-bg:${th.bg};--p-text:${th.text};--p-r:${th.radius}px;--p-w:${th.wdth}%;--p-ts:${Math.min(1.36, Math.max(0.94, Math.sqrt(118 / th.wdth))).toFixed(2)};--f0:${f0[0]};--fi0:${f0[1]};color-scheme:${th.dark ? 'dark' : 'light'}"><div class="mmgwp__in">
    <header class="mmgwp__hd mmgwp__hd--${header}" data-vt="hd"><figure class="mmgwp__me">${gwImg(o.photos, 'ren', 'Ren Takeda in his kitchen apron', 600, 640, '50% 24%')}</figure><h1 class="mmgwp__name">${gwLetters(GW_CREATOR.name, true)}</h1><p class="mmgwp__bio">${gwEsc(GW_CREATOR.bio)}</p></header>
    <div class="mmgwp__list" data-blocks>${blocks.map(one).join('')}</div>
    <footer class="mmgwp__ft"><span>${gwEsc(GW_CREATOR.address)}</span><button type="button" data-nav="templates">Make a page like this</button></footer>
  </div></div>`;
}
/**
 * Behaviour of a drawn page: the inverse fill wipes in from the side the pointer entered, the video placeholder plays,
 * the newsletter checks the address, shop and booking buttons hold their state. Links call onLink instead of leaving.
 */
export function gwPageWire(el: HTMLElement, o: { onLink?: (b: { id: string; url: string }) => void; onSubscribe?: (email: string) => void; toast?: (t: string) => void } = {}) {
  const raf = new Map<HTMLElement, number>();
  const enter = (e: PointerEvent) => {
    const b = (e.target as Element).closest<HTMLElement>('a.mmgwp__b');
    if (!b || e.pointerType === 'touch') return;
    const r = b.getBoundingClientRect();
    b.dataset.from = e.clientX > r.left + r.width / 2 ? 'r' : 'l';
  };
  el.addEventListener('pointerover', enter);
  el.addEventListener('click', (e) => {
    const t = e.target as Element;
    const a = t.closest<HTMLAnchorElement>('a[data-link]');
    if (a) { e.preventDefault(); const b = a.closest<HTMLElement>('[data-id]'); o.onLink?.({ id: b?.dataset.id ?? a.getAttribute('href') ?? '', url: a.getAttribute('href') ?? '' }); return; }
    const p = t.closest<HTMLElement>('[data-play]');
    if (p) {
      const on = p.getAttribute('aria-pressed') !== 'true';
      p.setAttribute('aria-pressed', String(on));
      p.querySelector('.mmgwp__play')!.innerHTML = gwIcon(on ? 'pause' : 'play', 24);
      const bar = p.querySelector<HTMLElement>('.mmgwp__bar > i')!;
      cancelAnimationFrame(raf.get(p) ?? 0);
      if (on) {
        let last = performance.now(), x = Number(bar.dataset.x ?? 0);
        const tick = (now: number) => { x = Math.min(1, x + (now - last) / 60000); last = now; bar.dataset.x = String(x); bar.style.transform = `scaleX(${x})`; if (x < 1 && p.isConnected && p.getAttribute('aria-pressed') === 'true') raf.set(p, requestAnimationFrame(tick)); };
        raf.set(p, requestAnimationFrame(tick));
      }
      return;
    }
    const bag = t.closest<HTMLElement>('[data-bag]');
    if (bag) { const on = bag.getAttribute('aria-pressed') !== 'true'; bag.setAttribute('aria-pressed', String(on)); bag.textContent = on ? 'In your bag' : 'Add to bag'; o.toast?.(on ? 'Pepper blend added to your bag' : 'Removed from your bag'); return; }
    const hold = t.closest<HTMLElement>('[data-hold]');
    if (hold) { const on = hold.getAttribute('aria-pressed') !== 'true'; hold.setAttribute('aria-pressed', String(on)); hold.textContent = on ? 'Place held' : 'Book a place'; o.toast?.(on ? 'Your place is held for 10 minutes' : 'Hold released'); }
  });
  el.addEventListener('submit', (e) => {
    const f = (e.target as Element).closest<HTMLFormElement>('[data-news]');
    if (!f) return;
    e.preventDefault();
    const inp = f.querySelector('input')!, msg = f.querySelector('.mmgwp__msg')!;
    const v = inp.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { inp.setAttribute('aria-invalid', 'true'); msg.textContent = v ? 'That address is missing something, check the part after the @.' : 'Add your email address to get the letter.'; inp.focus(); return; }
    inp.removeAttribute('aria-invalid');
    f.dataset.done = '';
    msg.textContent = `You are in. The next letter reaches ${v} on Sunday at 7:00.`;
    o.onSubscribe?.(v);
  });
  return () => raf.forEach((id) => cancelAnimationFrame(id));
}

/* ---------- clicks: one data set (180 days to 30 November 2026) behind analytics and settings ---------- */
const GW_RATE: Record<string, number> = { cookbook: 0.128, stew: 0.121, letter: 0.049, class: 0.019, pepper: 0.041, recipes: 0.077, tools: 0.031, social: 0.037 };
export interface GWDay { date: string; dow: number; views: number; clicks: Record<string, number> }
let GW_DAYS: GWDay[] | null = null;
/** Daily views and clicks per block, oldest first; the last day is Monday 30 November 2026. */
export function gwDays(): GWDay[] {
  if (GW_DAYS) return GW_DAYS;
  const r = gwRand(37), n = 180, out: GWDay[] = [];
  for (let i = 0; i < n; i++) {
    const d = new Date(Date.UTC(2026, 10, 30 - (n - 1 - i)));
    const dow = d.getUTCDay();
    const k = dow === 0 ? 1.85 : dow === 1 ? 1.32 : dow === 6 ? 0.9 : 1;
    const views = Math.round((64 + (i / (n - 1)) * 58) * k * (0.86 + r() * 0.28));
    const clicks: Record<string, number> = {};
    for (const [id, rate] of Object.entries(GW_RATE)) clicks[id] = Math.round(views * rate * (0.78 + gwHash(id + i) * 0.44));
    out.push({ date: d.toISOString().slice(0, 10), dow, views, clicks });
  }
  return (GW_DAYS = out);
}
export interface GWStats { days: GWDay[]; views: number; clicks: Record<string, number>; total: number; rate: number; signups: number; orders: number; holds: number; prevViews: number; prevTotal: number }
/** Totals for the last n days (7, 28 or 90) and the n days before them. */
export function gwStats(n: number): GWStats {
  const all = gwDays(), days = all.slice(-n), prev = all.slice(-2 * n, -n);
  const sum = (xs: GWDay[], f: (d: GWDay) => number) => xs.reduce((a, d) => a + f(d), 0);
  const clicks: Record<string, number> = {};
  for (const id of Object.keys(GW_RATE)) clicks[id] = sum(days, (d) => d.clicks[id] ?? 0);
  const total = Object.values(clicks).reduce((a, b) => a + b, 0), views = sum(days, (d) => d.views);
  return { days, views, clicks, total, rate: total / Math.max(1, views), signups: Math.round((clicks.letter ?? 0) * 0.47), orders: Math.round((clicks.pepper ?? 0) * 0.17), holds: Math.round((clicks.class ?? 0) * 0.15), prevViews: sum(prev, (d) => d.views), prevTotal: sum(prev, (d) => Object.values(d.clicks).reduce((a, b) => a + b, 0)) };
}
export const GW_SOURCES: [string, number][] = [['Bio link on a video app', 0.36], ['Bio link on a photo app', 0.27], ['The Sunday letter', 0.15], ['Typed or bookmarked', 0.13], ['Search', 0.09]];
export const GW_CITIES: [string, number][] = [['Leeds', 0.22], ['London', 0.17], ['Manchester', 0.09], ['Osaka', 0.06], ['Dublin', 0.04], ['Everywhere else', 0.42]];
export const gwNum = (n: number) => Math.round(n).toLocaleString('en-GB');
const GW_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const gwDate = (iso: string) => { const [, m, d] = iso.split('-'); return `${+d!} ${GW_MON[+m! - 1]}`; };

/* ---------- the app around the page: header, footer, curtain, toast ---------- */
export type GWNav = 'page' | 'editor' | 'analytics' | 'templates' | 'settings';
const GW_NAV: [GWNav, string][] = [['page', 'Your page'], ['editor', 'Editor'], ['analytics', 'Analytics'], ['templates', 'Templates'], ['settings', 'Settings']];
export const GW_MARK = '<svg viewBox="0 0 26 26" aria-hidden="true"><rect x="11.6" y="2" width="2.8" height="22" rx="1.2" fill="currentColor"/><path d="M4 5.5h15.5l3 3-3 3H4z" fill="var(--mmgw-a)"/><path d="M22 13.5H8l-3 3 3 3h14z" fill="var(--gw-red)"/></svg>';
export function gwRoot(host: HTMLElement, cls: string, label: string, o: { dark?: boolean; assets?: string }) {
  gwInjectCss();
  gwFonts(o.assets);
  const root = document.createElement('div');
  root.className = `mmgw${(o.dark ?? GW_DARK) ? ' mmgw--dark' : ''} ${cls}`;
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', label);
  root.addEventListener('click', (e) => { if (!e.isTrusted) e.stopPropagation(); });
  host.appendChild(root);
  return root;
}
export const gwHeader = (page: GWNav, right = '') => `<header class="mmgw__hd"><div class="mmgw__wrap"><button type="button" class="mmgw__logo" data-nav="editor" aria-label="Signpost, open the editor">${GW_MARK}<span>Signpost</span></button><nav class="mmgw__nav" aria-label="Main">${GW_NAV.map(([p, l]) => `<button type="button" data-nav="${p}"${p === page ? ' aria-current="page"' : ''}>${l}</button>`).join('')}</nav><div class="mmgw__hd-r"><span class="mmgw__url">${GW_CREATOR.address}</span>${right || `<button type="button" class="mmgw__go" data-nav="settings" data-anchor="publish">Publish</button>`}</div></div></header>`;
export const gwFooter = () => `<footer class="mmgw__ft"><div class="mmgw__wrap"><div><p class="mmgw__big">Signpost</p><p style="margin-top:10px;max-width:32ch">One page for everything you make, in your colours, at your own address.</p></div><div><b>Your page</b><button type="button" data-nav="editor">Editor</button><button type="button" data-nav="templates">Templates</button><button type="button" data-nav="page">See it live</button></div><div><b>Grow</b><button type="button" data-nav="analytics">Analytics</button><button type="button" data-nav="settings" data-anchor="seo">Search and sharing</button><button type="button" data-nav="settings" data-anchor="domain">Custom domain</button></div><div><b>Help</b><button type="button" data-nav="settings">Settings</button><p style="margin-top:4px">help@signpost.example</p></div><p class="mmgw__legal"><span>Signpost, a page builder for people who make things</span><span>Your visitors are counted without cookies</span></p></div></footer>`;
/**
 * Page links: three poster bands (accent, red, ink) sweep up in a 60 ms stagger, onNavigate fires when the page is
 * covered, then they leave upwards. With reduced motion the page changes at once.
 */
export function gwWire(root: HTMLElement, onNavigate?: (p: GWNav, anchor?: string) => void) {
  const cur = document.createElement('div');
  cur.className = 'mmgw__curtain';
  cur.setAttribute('aria-hidden', 'true');
  cur.innerHTML = '<i></i><i></i><i></i>';
  root.appendChild(cur);
  root.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-nav]');
    if (!b) return;
    e.preventDefault();
    const p = b.dataset.nav as GWNav, a = b.dataset.anchor;
    if (gwReduced()) { onNavigate?.(p, a); return; }
    Array.from(cur.children).forEach((band, i) => (band as HTMLElement).animate([{ transform: 'translateY(101%)' }, { transform: 'translateY(0)', offset: 0.5 }, { transform: 'translateY(-101%)' }], { duration: 1000, delay: i * 60, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' }));
    window.setTimeout(() => onNavigate?.(p, a), 620);
  });
}
/**
 * A layer on <body> for things fixed to the viewport (toasts, the preview sheet): the page root is a size container,
 * which would pin fixed children to the page instead of the screen. It copies the root's theme and accent.
 */
const GW_PORTALS = new WeakMap<HTMLElement, HTMLElement>();
export function gwPortal(root: HTMLElement) {
  let p = GW_PORTALS.get(root);
  if (p) return p;
  p = document.createElement('div');
  p.className = root.className.split(' ').filter((c) => c === 'mmgw' || c === 'mmgw--dark').join(' ') + ' mmgw__portal';
  const a = getComputedStyle(root).getPropertyValue('--mmgw-a').trim(), ink = getComputedStyle(root).getPropertyValue('--mmgw-ink').trim();
  if (a) p.style.setProperty('--signpost-accent', a);
  if (ink) p.style.setProperty('--signpost-ink', ink);
  document.body.appendChild(p);
  GW_PORTALS.set(root, p);
  return p;
}
/** Removes the root and its body layer. */
export function gwRemove(root: HTMLElement) {
  GW_PORTALS.get(root)?.remove();
  GW_PORTALS.delete(root);
  root.remove();
}
export function gwToast(root: HTMLElement) {
  const el = document.createElement('div');
  el.className = 'mmgw__toast';
  el.setAttribute('role', 'status');
  gwPortal(root).appendChild(el);
  let id = 0;
  return (text: string, icon = 'check') => { el.innerHTML = `${gwIcon(icon, 20)}<span>${gwEsc(text)}</span>`; el.classList.add('mmgw__toast--on'); clearTimeout(id); id = window.setTimeout(() => el.classList.remove('mmgw__toast--on'), 2600); };
}
/** A phone drawn at the device's proportions (no logos), holding a 390 px wide page, scaled by k. */
export const gwPhone = (inner: string, k = 1, attrs = '') => `<div class="mmgw__dev" style="--k:${k}" ${attrs}><div class="mmgw__scr"><div class="mmgw__scrin" data-scr>${inner}</div></div><span class="mmgw__isl"></span></div>`;
/**
 * The theme morph. With the View Transitions API, every named part of the page (header, each block in view) morphs from
 * its old place, size, radius and colour to its new ones in one coordinated move, staggered top to bottom (six steps at
 * most). Returns false when the API is missing or motion is reduced, so the caller runs its own fallback.
 */
export function gwMorph(uid: string, named: () => HTMLElement[], apply: () => void): boolean {
  const d = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
  if (gwReduced() || typeof d.startViewTransition !== 'function') return false;
  const name = (el: HTMLElement) => `${uid}-${el.dataset.vt}`;
  const tag = (els: HTMLElement[]) => els.forEach((el) => el.style.setProperty('view-transition-name', name(el)));
  const old = named();
  tag(old);
  const css = document.createElement('style');
  css.textContent = `html.mmgw-vt::view-transition-group(*){animation-duration:.62s;animation-timing-function:cubic-bezier(.16,1,.3,1)}html.mmgw-vt::view-transition-old(*),html.mmgw-vt::view-transition-new(*){animation-duration:.42s}` + old.map((el, i) => `html.mmgw-vt::view-transition-group(${name(el)}),html.mmgw-vt::view-transition-new(${name(el)}),html.mmgw-vt::view-transition-old(${name(el)}){animation-delay:${Math.min(i, 6) * 40}ms}`).join('');
  document.head.appendChild(css);
  document.documentElement.classList.add('mmgw-vt');
  let now: HTMLElement[] = [];
  try {
    const vt = d.startViewTransition(() => { apply(); now = named(); tag(now); });
    const done = () => { [...old, ...now].forEach((el) => el.style.removeProperty('view-transition-name')); css.remove(); document.documentElement.classList.remove('mmgw-vt'); };
    vt.finished.then(done, done);
  } catch {
    old.forEach((el) => el.style.removeProperty('view-transition-name'));
    css.remove();
    document.documentElement.classList.remove('mmgw-vt');
    return false;
  }
  return true;
}
/** True when no ancestor clips the element (a scaled store cover does); morph layers would draw over such a clip. */
export function gwUnclipped(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  for (let p = el.parentElement?.closest('.mmgw__dev')?.parentElement ?? null; p && p !== document.body; p = p.parentElement) {
    const cs = getComputedStyle(p);
    if (cs.overflowX === 'visible' && cs.overflowY === 'visible' && cs.transform === 'none') continue;
    if (cs.transform !== 'none') return false;
    const c = p.getBoundingClientRect();
    if (r.top < c.top - 1 || r.bottom > c.bottom + 1 || r.left < c.left - 1 || r.right > c.right + 1) return false;
  }
  return true;
}
/** Elements fully inside a clip box (a phone screen), so morphing parts never fly outside the device. */
export function gwInside(box: Element, els: Iterable<HTMLElement>) {
  const c = box.getBoundingClientRect();
  return Array.from(els).filter((el) => { const r = el.getBoundingClientRect(); return r.height > 0 && r.top >= c.top - 1 && r.bottom <= c.bottom + 1 && r.left >= c.left - 1 && r.right <= c.right + 1; });
}
// ---- end Signpost kit ----
export function createSignpostEditor(host: HTMLElement, opts: SignpostEditorOptions = {}): SignpostEditor {
  const dark = opts.dark ?? GW_DARK;
  const root = gwRoot(host, 'mmgwed', 'Signpost editor', { ...opts, dark });
  gwCss('mmgwed-css', CSS);
  const timers = gwTimers();
  const uid = 'mmgwed' + Math.floor(gwHash(String(Math.random())) * 1e6).toString(36);
  const start = (opts.blocks ?? gwBlocks()).map((b) => ({ ...b }));
  let blocks = start.map((b) => ({ ...b }));
  const night = (id: string) => (dark && id === 'poster' ? 'poster-night' : id);
  let th = gwTheme(night(opts.theme ?? 'poster'));
  let header: GWHeader = opts.header ?? th.header;
  let made = 0;
  const themeBtn = (t: GWTheme) => `<button type="button" class="mmgwed__th" role="radio" data-th="${t.id}" aria-checked="${t.id === th.id || (th.id === 'poster-night' && t.id === 'poster')}" style="--b:${t.bg};--r:${t.radius}px${t.rule ? `;--rule:inset 0 0 0 1.5px ${t.text}` : ""}"><span>${t.fields.concat(t.fields).slice(0, 4).map(([c], i) => `<i style="--c:${c}"${t.layout === 'grid' && i > 1 ? ' class="mmgwed__half"' : ''}></i>`).join('')}</span>${t.name}</button>`;
  root.innerHTML = `${gwHeader('editor')}
    <main class="mmgw__wrap">
      <div class="mmgwed__top"><h1 class="mmgw__disp">Ren’s page</h1><span class="mmgwed__saved" data-saved>${gwIcon('checkc', 18)}<span>All changes saved</span></span>
        <div class="mmgw__seg mmgwed__view" role="group" aria-label="Show"><button type="button" data-view="edit" aria-pressed="true">Edit</button><button type="button" data-view="preview" aria-pressed="false">Preview</button></div></div>
      <div class="mmgwed__grid">
        <section class="mmgwed__panel" aria-label="Edit the page">
          <div class="mmgwed__sec"><h2>Theme</h2>
            <div class="mmgwed__themes" role="radiogroup" aria-label="Theme" data-themes>${GW_THEMES.map(themeBtn).join('')}</div>
            <div class="mmgwed__hrow"><span id="${uid}-hd">Header</span><div class="mmgw__seg" role="group" aria-labelledby="${uid}-hd" data-heads>${(['poster', 'portrait', 'photo'] as GWHeader[]).map((h) => `<button type="button" data-head="${h}" aria-pressed="${h === header}">${h[0]!.toUpperCase() + h.slice(1)}</button>`).join('')}</div></div></div>
          <div class="mmgwed__sec"><h2>Blocks <small data-count></small></h2>
            <p class="mmgwed__hint" id="${uid}-hint">Drag a handle to reorder, or focus it and press Space, then the arrow keys.</p>
            <ul class="mmgwed__list" data-list></ul>
            <button type="button" class="mmgwed__add" data-addopen aria-expanded="false" aria-controls="${uid}-types">${gwIcon('plus', 20)}Add a block</button>
            <div class="mmgwed__tps" id="${uid}-types" data-types><div><div class="mmgwed__tg">${(Object.keys(GW_TYPES) as GWType[]).map((t) => `<button type="button" data-type="${t}" tabindex="-1">${gwIcon(GW_TYPES[t].icon, 22)}${GW_TYPES[t].name}</button>`).join('')}</div></div></div>
          </div>
          <p class="mmgw-sr" aria-live="assertive" data-live></p>
        </section>
        <section class="mmgwed__stage" aria-label="Live preview">
          <div class="mmgwed__dev" data-dev>${gwPhone('', 0.86)}</div>
          <p class="mmgwed__cap">${gwIcon('phonedev', 18)}<span>Live at ${GW_CREATOR.address}</span><button type="button" data-nav="page">Open</button></p>
        </section>
      </div>
    </main>
    ${gwFooter()}`;
  root.dataset.view = 'edit';
  gwWire(root, opts.onNavigate);
  const toast = gwToast(root);
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const list = $<HTMLUListElement>('[data-list]'), live = $('[data-live]'), dev = $('[data-dev]');
  const scr = () => dev.querySelector<HTMLElement>('[data-scr]')!;
  const screen = () => dev.querySelector<HTMLElement>('.mmgw__scr')!;
  screen().dataset.vt = 'scr';
  const isl = () => dev.querySelector<HTMLElement>('.mmgw__isl')!;
  isl().dataset.vt = 'isl';
  const unwire = gwPageWire(scr(), { toast, onLink: (b) => toast(`On the live page this opens ${b.url.replace(/^https?:\/\//, '') || 'the link'}`, 'link') });
  const say = (t: string) => { live.textContent = ''; timers.after(30, () => (live.textContent = t)); };
  const changed = () => {
    const s = $('[data-saved]');
    s.lastElementChild!.textContent = 'Saving';
    timers.after(500, () => (s.lastElementChild!.textContent = 'All changes saved'));
    opts.onChange?.({ blocks: blocks.map((b) => ({ ...b })), theme: th.id === 'poster-night' ? 'poster' : th.id, header });
  };
  // ---- the list ----
  const shownIndex = (b: GWBlock) => blocks.filter((x) => !x.hidden).indexOf(b);
  const fieldOf = (b: GWBlock) => { const off = header === 'poster' && th.fields.length > 1 ? 1 : 0; const i = shownIndex(b); return th.fields[((i < 0 ? 0 : i) + off) % th.fields.length]!; };
  const label = (b: GWBlock, i: number) => `Move ${b.title}, position ${i + 1} of ${blocks.length}`;
  const row = (b: GWBlock, i: number) => {
    const [f, fi] = fieldOf(b);
    const extra = b.type === 'shop' || b.type === 'book' ? `<label>Price<input data-f="price" value="${gwEsc(b.price ?? '')}"></label>` : b.type === 'video' ? `<label>Length<input data-f="price" value="${gwEsc(b.price ?? '')}"></label>` : '';
    return `<li class="mmgwed__it" data-id="${b.id}"${b.hidden ? ' data-hidden' : ''} style="--f:${f};--fi:${fi};--r:${th.radius}px">
      <div class="mmgwed__rw"><button type="button" class="mmgwed__h" data-handle aria-label="${gwEsc(label(b, i))}" aria-describedby="${uid}-hint">${gwIcon('grip', 22)}</button><span class="mmgwed__sw" aria-hidden="true">${gwIcon(GW_TYPES[b.type].icon, 20)}</span>
        <button type="button" class="mmgwed__mn" data-open aria-expanded="false"><b>${gwEsc(b.title)}</b><small>${GW_TYPES[b.type].name}, ${gwEsc(b.sub)}</small></button>
        <button type="button" class="mmgwed__ic" data-hide aria-pressed="${!!b.hidden}" aria-label="${b.hidden ? 'Show' : 'Hide'} ${gwEsc(b.title)}">${gwIcon(b.hidden ? 'eyeoff' : 'eye', 20)}</button></div>
      <div class="mmgwed__more"><div><div class="mmgwed__fs"><label class="mmgwed__wide">Title<input data-f="title" value="${gwEsc(b.title)}"></label><label class="mmgwed__wide">Line under it<input data-f="sub" value="${gwEsc(b.sub)}"></label>${b.type === 'social' ? '' : `<label${extra ? '' : ' class="mmgwed__wide"'}>Link<input data-f="url" inputmode="url" value="${gwEsc(b.url)}"></label>`}${extra}<button type="button" class="mmgwed__del" data-del>${gwIcon('trash', 18)}Remove block</button></div></div></div>
    </li>`;
  };
  const items = () => Array.from(list.children) as HTMLElement[];
  const drawList = () => { list.innerHTML = blocks.map(row).join(''); count(); };
  const count = () => { $('[data-count]').textContent = `${blocks.filter((b) => !b.hidden).length} shown${blocks.some((b) => b.hidden) ? `, ${blocks.filter((b) => b.hidden).length} hidden` : ''}`; };
  /** Colours and labels follow the order, so the list always shows the page's own rhythm. */
  const syncList = () => {
    items().forEach((el, i) => {
      const b = blocks.find((x) => x.id === el.dataset.id)!;
      const [f, fi] = fieldOf(b);
      el.style.setProperty('--f', f);
      el.style.setProperty('--fi', fi);
      el.style.setProperty('--r', `${th.radius}px`);
      el.querySelector('[data-handle]')!.setAttribute('aria-label', label(b, i));
    });
    count();
  };
  // ---- the live page ----
  let painted = false;
  const paint = (flip: boolean, wipeId?: string) => {
    const s = scr();
    const before = new Map<string, number>();
    const k = gwScale(s) || 1;
    if (flip && !gwReduced()) s.querySelectorAll<HTMLElement>('.mmgwp__b[data-id]').forEach((el) => before.set(el.dataset.id!, el.getBoundingClientRect().top));
    const top = s.scrollTop;
    s.innerHTML = gwPage(blocks, th, { photos: opts.photos, header, rise: !painted });
    s.scrollTop = top;
    screen().style.setProperty('--p-bg-now', th.bg);
    painted = true;
    if (!flip || gwReduced()) return;
    s.querySelectorAll<HTMLElement>('.mmgwp__b[data-id]').forEach((el) => {
      const id = el.dataset.id!;
      if (id === wipeId) { el.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 620, delay: 120, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }); return; }
      const was = before.get(id);
      if (was === undefined) return;
      const dy = (was - el.getBoundingClientRect().top) / k;
      if (Math.abs(dy) > 0.5) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)' });
    });
  };
  const fit = () => {
    const w = dev.parentElement!.clientWidth - 40;
    const k = gwClamp(w / 410, 0.55, 0.86);
    dev.querySelector<HTMLElement>('.mmgw__dev')!.style.setProperty('--k', String(Math.round(k * 1000) / 1000));
  };
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
  ro?.observe(dev.parentElement!);
  // ---- theme morph ----
  // the View Transition morph is for a person's own click (and the API): it pauses the whole document for 0.6 s and
  // its layers ignore clipping, so the scripted demo (which also runs in store covers) uses the clip-path wipe instead
  const restyle = (apply: () => void, from?: HTMLElement, user = true) => {
    const s = screen();
    if (user && gwUnclipped(s) && gwMorph(uid, () => [...gwInside(s, [s, ...Array.from(s.querySelectorAll<HTMLElement>('.mmgwp [data-vt]'))]), isl()], apply)) return;
    if (gwReduced()) { apply(); return; }
    // fallback: the old page is wiped away from the swatch side, uncovering the new one
    const ov = document.createElement('div');
    ov.className = 'mmgwed__ov';
    const copy = scr().cloneNode(true) as HTMLElement;
    ov.appendChild(copy);
    s.appendChild(ov);
    copy.scrollTop = scr().scrollTop;
    apply();
    const left = !from || from.getBoundingClientRect().left < s.getBoundingClientRect().left;
    ov.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: left ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }], { duration: 640, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }).finished.then(() => ov.remove(), () => ov.remove());
  };
  const setTheme = (id: string, from?: HTMLElement, user = true) => {
    const next = gwTheme(night(id));
    if (next.id === th.id) return;
    restyle(() => {
      th = next;
      header = th.header;
      root.querySelectorAll<HTMLElement>('[data-th]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.th === id || (id === 'poster-night' && b.dataset.th === 'poster'))));
      root.querySelectorAll<HTMLElement>('[data-head]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.head === header)));
      paint(false);
      syncList();
    }, from, user);
    say(`${next.name} theme`);
    changed();
  };
  const setHeader = (h: GWHeader, from?: HTMLElement, user = true) => {
    if (h === header) return;
    restyle(() => { header = h; root.querySelectorAll<HTMLElement>('[data-head]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.head === h))); paint(false); syncList(); }, from, user);
    changed();
  };
  // ---- drag to reorder: 1:1, rubber band past the ends, a spring that keeps the release speed ----
  interface Drag { el: HTMLElement; from: number; to: number; tops: number[]; hs: number[]; dy: number; vy: number; t: number; y0: number; k: number; pid: number }
  let drag: Drag | null = null;
  const spring = gwSpring(0, 210, 22);
  let settling: HTMLElement | null = null;
  const settle = gwLoop(list, (dt) => {
    if (!settling) return false;
    const moving = spring.step(dt);
    const lift = Math.min(1, Math.abs(spring.x) / 40);
    settling.style.transform = moving ? `translate3d(0,${spring.x}px,0) scale(${1 + 0.02 * lift})` : '';
    if (!moving) { delete settling.dataset.lift; settling = null; return false; }
    return true;
  });
  const band = (over: number) => (over * 0.42) / (1 + over / 260);
  const lift = (el: HTMLElement) => {
    if (settling) { settling.style.transform = ''; delete settling.dataset.lift; settling = null; }
    items().forEach((r) => delete r.dataset.open);
    const rows = items();
    drag = { el, from: rows.indexOf(el), to: rows.indexOf(el), tops: rows.map((r) => r.offsetTop), hs: rows.map((r) => r.offsetHeight), dy: 0, vy: 0, t: performance.now(), y0: 0, k: gwScale(root), pid: -1 };
    el.dataset.lift = '';
    list.dataset.drag = '';
    el.style.transform = 'translate3d(0,0,0) scale(1.02)';
  };
  const moveTo = (raw: number) => {
    if (!drag) return;
    const d = drag, n = d.tops.length;
    const min = d.tops[0]! - d.tops[d.from]!, max = d.tops[n - 1]! - d.tops[d.from]!;
    const dy = raw < min ? min - band(min - raw) : raw > max ? max + band(raw - max) : raw;
    const now = performance.now(), dt = Math.max(1, now - d.t);
    d.vy = d.vy * 0.6 + ((dy - d.dy) / dt) * 1000 * 0.4;
    d.t = now;
    d.dy = dy;
    d.el.style.transform = `translate3d(0,${dy}px,0) scale(1.02)`;
    const h = d.hs[d.from]! + 8, mid = d.tops[d.from]! + dy + d.hs[d.from]! / 2;
    let to = d.from;
    items().forEach((r, j) => {
      if (j === d.from) return;
      const c = d.tops[j]! + d.hs[j]! / 2;
      const s = j < d.from && mid <= c ? h : j > d.from && mid >= c ? -h : 0;
      r.style.transform = s ? `translate3d(0,${s}px,0)` : '';
      if (s > 0) to--;
      if (s < 0) to++;
    });
    d.to = to;
  };
  const drop = (cancel = false) => {
    if (!drag) return;
    const d = drag;
    drag = null;
    const to = cancel ? d.from : d.to;
    const visualTop = d.tops[d.from]! + d.dy;
    const [b] = blocks.splice(d.from, 1);
    blocks.splice(to, 0, b!);
    const rows = items();
    rows.forEach((r) => { r.style.transition = 'none'; if (r !== d.el) r.style.transform = ''; });
    const ref = rows.filter((r) => r !== d.el)[to] ?? null;
    list.insertBefore(d.el, ref);
    delete list.dataset.drag;
    void list.offsetHeight;
    rows.forEach((r) => (r.style.transition = ''));
    const off = visualTop - d.el.offsetTop;
    if (gwReduced()) { d.el.style.transform = ''; delete d.el.dataset.lift; }
    else { spring.x = off; spring.v = d.vy; spring.to = 0; settling = d.el; d.el.style.transform = `translate3d(0,${off}px,0) scale(1.02)`; settle.kick(); }
    syncList();
    paint(true);
    const i = blocks.indexOf(b!);
    say(cancel ? `Cancelled. ${b!.title} is back at position ${i + 1}.` : `Dropped ${b!.title} at position ${i + 1} of ${blocks.length}.`);
    if (to !== d.from) changed();
  };
  list.addEventListener('pointerdown', (e) => {
    const h = (e.target as Element).closest<HTMLElement>('[data-handle]');
    if (!h || e.button > 0) return;
    e.preventDefault();
    const el = h.closest<HTMLElement>('.mmgwed__it')!;
    lift(el);
    drag!.y0 = e.clientY;
    drag!.pid = e.pointerId;
    h.setPointerCapture(e.pointerId);
  });
  list.addEventListener('pointermove', (e) => { if (drag && e.pointerId === drag.pid) moveTo((e.clientY - drag.y0) / drag.k); });
  const up = (e: PointerEvent) => { if (drag && e.pointerId === drag.pid) drop(e.type === 'pointercancel'); };
  list.addEventListener('pointerup', up);
  list.addEventListener('pointercancel', up);
  // keyboard: Space lifts, arrows move one place (FLIP), Space or Enter drops, Escape cancels
  let kb: { id: string; from: number } | null = null;
  const flipRows = (fn: () => void) => {
    const before = new Map(items().map((r) => [r, r.getBoundingClientRect().top]));
    fn();
    if (gwReduced()) return;
    const k = gwScale(root);
    items().forEach((r) => { const dy = (before.get(r)! - r.getBoundingClientRect().top) / k; if (Math.abs(dy) > 0.5) r.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.16,1,.3,1)' }); });
  };
  const step = (id: string, to: number) => {
    const from = blocks.findIndex((b) => b.id === id);
    to = gwClamp(to, 0, blocks.length - 1);
    if (from === to) return;
    const el = items()[from]!, hd = el.querySelector<HTMLElement>('[data-handle]')!;
    flipRows(() => {
      const [b] = blocks.splice(from, 1);
      blocks.splice(to, 0, b!);
      list.insertBefore(el, items().filter((r) => r !== el)[to] ?? null);
    });
    hd.focus();
    syncList();
    paint(true);
  };
  list.addEventListener('keydown', (e) => {
    const h = (e.target as Element).closest<HTMLElement>('[data-handle]');
    if (!h) return;
    const el = h.closest<HTMLElement>('.mmgwed__it')!, id = el.dataset.id!, i = blocks.findIndex((b) => b.id === id), b = blocks[i]!;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!kb) { kb = { id, from: i }; el.dataset.lift = ''; say(`Lifted ${b.title}, position ${i + 1} of ${blocks.length}. Arrow keys move it, Space drops it, Escape cancels.`); }
      else { delete el.dataset.lift; say(`Dropped ${b.title} at position ${i + 1} of ${blocks.length}.`); if (kb.from !== i) changed(); kb = null; }
    } else if (kb && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      step(id, i + (e.key === 'ArrowUp' ? -1 : 1));
      const j = blocks.findIndex((x) => x.id === id);
      say(`${b.title}, position ${j + 1} of ${blocks.length}.`);
    } else if (kb && e.key === 'Escape') {
      e.preventDefault();
      step(id, kb.from);
      delete items()[kb.from]!.dataset.lift;
      say(`Cancelled. ${b.title} is back at position ${kb.from + 1}.`);
      kb = null;
    }
  });
  // moving the focused row in the DOM blurs it for a moment, so only a focus that stays away drops the lift
  list.addEventListener('focusout', () => timers.after(0, () => { if (kb && !list.contains(document.activeElement)) { root.querySelector<HTMLElement>(`[data-id="${kb.id}"]`)?.removeAttribute('data-lift'); kb = null; } }));
  /** Programmatic move with the same lift, a glide and the spring (the demo and the API use it). */
  const move = (id: string, to: number) => {
    const el = root.querySelector<HTMLElement>(`.mmgwed__it[data-id="${id}"]`);
    if (!el || drag) return;
    const from = items().indexOf(el);
    to = gwClamp(to, 0, blocks.length - 1);
    if (gwReduced()) { step(id, to); return; }
    lift(el);
    const target = drag!.tops[to]! - drag!.tops[from]! + (to > from ? drag!.hs[to]! - drag!.hs[from]! : 0);
    const t0 = performance.now(), dur = 900;
    const tick = (now: number) => {
      if (!drag) return;
      const p = gwClamp((now - t0) / dur), e = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      moveTo(target * e + Math.sin(p * Math.PI) * 6);
      if (p < 1) requestAnimationFrame(tick);
      else drop();
    };
    requestAnimationFrame(tick);
  };
  // ---- add, open, edit, hide, remove ----
  const types = $('[data-types]'), addBtn = $('[data-addopen]');
  const openTypes = (on: boolean) => { addBtn.setAttribute('aria-expanded', String(on)); if (on) types.dataset.open = ''; else delete types.dataset.open; types.querySelectorAll<HTMLElement>('button').forEach((b) => (b.tabIndex = on ? 0 : -1)); };
  const add = (type: GWType, from?: HTMLElement) => {
    const b: GWBlock = { id: `${type}-new${++made}`, ...GW_TYPES[type].make() };
    flipRows(() => { blocks.splice(0, 0, b); list.insertAdjacentHTML('afterbegin', row(b, 0)); });
    syncList();
    const el = items()[0]!;
    const left = !from || from.getBoundingClientRect().left + from.offsetWidth / 2 < list.getBoundingClientRect().left + list.offsetWidth / 2;
    if (!gwReduced()) el.animate([{ clipPath: left ? 'inset(0 100% 0 0 round 10px)' : 'inset(0 0 0 100% round 10px)' }, { clipPath: 'inset(0 0 0 0 round 10px)' }], { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)' });
    scr().scrollTo({ top: 0, behavior: gwReduced() ? 'auto' : 'smooth' });
    paint(true, b.id);
    say(`${GW_TYPES[type].name} added at the top.`);
    changed();
  };
  root.addEventListener('click', (e) => {
    const t = e.target as Element;
    const th2 = t.closest<HTMLElement>('[data-th]');
    if (th2) { setTheme(th2.dataset.th!, th2, e.isTrusted); return; }
    const hd = t.closest<HTMLElement>('[data-head]');
    if (hd) { setHeader(hd.dataset.head as GWHeader, hd, e.isTrusted); return; }
    const v = t.closest<HTMLElement>('[data-view]');
    if (v) { root.dataset.view = v.dataset.view!; root.querySelectorAll<HTMLElement>('[data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b === v))); fit(); return; }
    if (t.closest('[data-addopen]')) { openTypes(addBtn.getAttribute('aria-expanded') !== 'true'); return; }
    const ty = t.closest<HTMLElement>('[data-type]');
    if (ty) { add(ty.dataset.type as GWType, ty); openTypes(false); return; }
    const it = t.closest<HTMLElement>('.mmgwed__it');
    if (!it) return;
    const b = blocks.find((x) => x.id === it.dataset.id)!;
    if (t.closest('[data-open]')) { const on = !('open' in it.dataset); if (on) it.dataset.open = ''; else delete it.dataset.open; it.querySelector('[data-open]')!.setAttribute('aria-expanded', String(on)); return; }
    const hide = t.closest<HTMLElement>('[data-hide]');
    if (hide) {
      b.hidden = !b.hidden;
      if (b.hidden) it.dataset.hidden = ''; else delete it.dataset.hidden;
      hide.setAttribute('aria-pressed', String(!!b.hidden));
      hide.setAttribute('aria-label', `${b.hidden ? 'Show' : 'Hide'} ${b.title}`);
      hide.innerHTML = gwIcon(b.hidden ? 'eyeoff' : 'eye', 20);
      syncList();
      paint(true);
      say(`${b.title} ${b.hidden ? 'hidden from' : 'shown on'} the page.`);
      changed();
      return;
    }
    if (t.closest('[data-del]')) {
      const i = blocks.indexOf(b);
      flipRows(() => { blocks.splice(i, 1); it.remove(); });
      syncList();
      paint(true);
      toast(`${b.title} removed`, 'trash');
      changed();
    }
  });
  let raf = 0;
  root.addEventListener('input', (e) => {
    const inp = e.target as HTMLInputElement;
    const f = inp.dataset.f as 'title' | 'sub' | 'url' | 'price' | undefined;
    const it = inp.closest<HTMLElement>('.mmgwed__it');
    if (!f || !it) return;
    const b = blocks.find((x) => x.id === it.dataset.id)!;
    b[f] = inp.value;
    it.querySelector('.mmgwed__mn b')!.textContent = b.title;
    it.querySelector('.mmgwed__mn small')!.textContent = `${GW_TYPES[b.type].name}, ${b.sub}`;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => { paint(false); syncList(); changed(); });
  });
  drawList();
  fit();
  paint(false);
  if (opts.autoplay) {
    gwScript(root, timers, [
      [1800, () => move('pepper', 1)],
      [2600, () => setTheme('riso', root.querySelector<HTMLElement>('[data-th="riso"]')!, false)],
      [2600, () => setTheme('tiles', root.querySelector<HTMLElement>('[data-th="tiles"]')!, false)],
      [2400, () => add('video', root.querySelector<HTMLElement>('[data-type="video"]')!)],
      [2600, () => move('stew', 5)],
      [2600, () => setTheme('night', root.querySelector<HTMLElement>('[data-th="night"]')!, false)],
      [2800, () => restyle(() => { blocks = start.map((b) => ({ ...b })); th = gwTheme(night('poster')); header = th.header; root.querySelectorAll<HTMLElement>('[data-th]').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.th === 'poster'))); root.querySelectorAll<HTMLElement>('[data-head]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.head === header))); drawList(); paint(false); }, undefined, false)],
    ]);
  }
  return {
    setTheme: (id) => setTheme(id),
    move,
    add: (t) => add(t),
    getState: () => ({ blocks: blocks.map((b) => ({ ...b })), theme: th.id === 'poster-night' ? 'poster' : th.id, header }),
    destroy() { timers.clear(); settle.stop(); ro?.disconnect(); unwire(); cancelAnimationFrame(raf); gwRemove(root); },
  };
}
