/*!
 * Morrow Work · Motionmart · Morrow pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * The work index as a liquid bento: every project is a tile with its real photo, joined to its neighbours
 * by liquid necks that stretch toward the tile under the pointer. Filter by discipline and the grid reflows
 * with FLIP while the necks re-measure and flow into the new layout. The Harbour Bank tile opens the case
 * study. Photos are Unsplash demo slots (photos option). No dependencies.
 */

export interface MorrowProject {
  client: string;
  what: string;
  tags: string[];
  photo: string;
  result: string;
  year: number;
  /** Page to open, e.g. "case". */
  page?: string;
  /** Span two columns. */
  wide?: boolean;
}
export interface MorrowWorkOptions {
  light?: boolean;
  projects?: MorrowProject[];
  photos?: Record<string, string>;
  onNavigate?: (page: string) => void;
  onAction?: (id: string) => void;
}
export interface MorrowWork {
  filter(tag: string): void;
  destroy(): void;
}

const CSS = `
.mmmow__top{padding:clamp(28px,3.4cqi,52px) 0 clamp(18px,2.4cqi,28px);display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:24px;align-items:end}
.mmmow__top h1{font-size:clamp(40px,5cqi,72px)}
.mmmow__top p{color:var(--mmmo-soft)}
.mmmow__chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:20px}
.mmmow__chips button{height:36px;padding:0 14px;border-radius:999px;font-size:13.5px;color:var(--mmmo-soft);box-shadow:inset 0 0 0 1px var(--mmmo-line);transition:background-color .25s,color .25s}
.mmmow__chips button[aria-pressed="true"]{background:var(--mmmo-a);color:var(--mmmo-ink);box-shadow:none}
.mmmow__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-flow:dense;gap:18px}
.mmmow__p{position:relative;z-index:1;display:flex;flex-direction:column;padding:10px;border-radius:22px;text-align:left}
.mmmow__p[hidden]{display:none}
.mmmow__p--wide{grid-column:span 2}
.mmmow__ph{display:block;aspect-ratio:4/3;border-radius:16px;overflow:hidden}
.mmmow__p--wide .mmmow__ph{aspect-ratio:8/3}
.mmmow__ph > img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.2s cubic-bezier(.16,1,.3,1)}
.mmmow__p:hover .mmmow__ph > img{transform:scale(1.05)}
.mmmow__t{display:grid;grid-template-columns:1fr auto;gap:3px 12px;padding:14px 8px 8px}
.mmmow__t > b{font-size:17px;font-weight:500}
.mmmow__t > small{font-size:12.5px;color:var(--mmmo-soft);font-variant-numeric:tabular-nums;text-align:right}
.mmmow__t > span{grid-column:1/-1;font-size:13.5px;color:var(--mmmo-soft)}
.mmmow__t > em{grid-column:1/-1;margin-top:6px;font-style:normal;font-size:13px;color:var(--mmmo-a)}
@container (max-width:900px){.mmmow__top{grid-template-columns:1fr}.mmmow__grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (max-width:600px){.mmmow__grid{grid-template-columns:1fr}.mmmow__p--wide{grid-column:auto}.mmmow__p--wide .mmmow__ph{aspect-ratio:4/3}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmmow-css')) return;
  const s = document.createElement('style');
  s.id = 'mmmow-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

const PROJECTS: MorrowProject[] = [
  { client: 'Harbour Bank', what: 'Mobile banking, rebuilt from the ground up', tags: ['Product', 'Engineering'], photo: 'tablet', result: 'App Store rating up from 3.1 to 4.8', year: 2025, page: 'case', wide: true },
  { client: 'Fieldnote', what: 'Booking app redesign', tags: ['Product'], photo: 'sketch', result: '+38% bookings in the first month', year: 2025 },
  { client: 'Oddly Grown', what: 'Shop, subscriptions and a brand refresh', tags: ['Brand', 'Engineering'], photo: 'swatches', result: '2.4× repeat orders in a year', year: 2024 },
  { client: 'Northline Rail', what: 'Journey planner for 40 million trips', tags: ['Product', 'Research'], photo: 'flows', result: 'Ticket support calls down 31%', year: 2024, wide: true },
  { client: 'Kiln & Co.', what: 'Design system for six product teams', tags: ['Brand', 'Product'], photo: 'stylus', result: 'Release time halved', year: 2023, wide: true },
  { client: 'Quayside Health', what: 'Patient app research and prototype', tags: ['Research'], photo: 'meeting', result: 'Pilot in three clinics', year: 2023 },
];

// ---- Morrow kit (tokens, nav, buttons, sections, photos, sheen, loop, springs, canvas, reveals) ----
const MORROW_CSS = `
.mmmo{--mmmo-a:var(--morrow-accent,#3fd6a0);--mmmo-ink:var(--morrow-ink,#04261a);--mmmo-bg:#07080a;--mmmo-bg2:#0e1013;--mmmo-card:#121418;--mmmo-card2:#191c21;--mmmo-text:#f1f2f4;--mmmo-soft:#9aa0aa;--mmmo-line:rgb(255 255 255/.09);--mmmo-num:'SF Pro Display','Segoe UI Variable Display','Segoe UI',Roboto,system-ui,sans-serif;--gx:clamp(18px,4cqi,64px);
position:relative;display:block;width:100%;min-width:0;container-type:inline-size;background:var(--mmmo-bg);color:var(--mmmo-text);font:15px/1.55 var(--mm-font-body,system-ui,sans-serif);-webkit-font-smoothing:antialiased;overflow:hidden;overflow:clip;isolation:isolate;-webkit-tap-highlight-color:transparent}
.mmmo.mmmo--light{--mmmo-bg:#f3f2ee;--mmmo-bg2:#e8e7e5;--mmmo-card:#ffffff;--mmmo-card2:#f6f5f1;--mmmo-text:#141518;--mmmo-soft:#5c616b;--mmmo-line:rgb(20 21 24/.1)}
.mmmo,.mmmo *,.mmmo *::before,.mmmo *::after{box-sizing:border-box}
:where(.mmmo) button,:where(.mmmo) a{font:inherit;color:inherit}
:where(.mmmo) button{border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmmo) a{text-decoration:none}
:where(.mmmo) h1,:where(.mmmo) h2,:where(.mmmo) h3,:where(.mmmo) p,:where(.mmmo) ul,:where(.mmmo) ol,:where(.mmmo) figure,:where(.mmmo) blockquote,:where(.mmmo) dl,:where(.mmmo) dd{margin:0;padding:0}
:where(.mmmo) li{list-style:none}
.mmmo h1,.mmmo h2{font-family:var(--mm-font-display,system-ui,sans-serif);font-weight:450;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}
.mmmo p{text-wrap:pretty}
.mmmo button:focus-visible,.mmmo a:focus-visible,.mmmo [tabindex]:focus-visible{outline:2px solid var(--mmmo-a);outline-offset:3px;border-radius:10px}
.mmmo__w{position:relative;z-index:2;width:100%;max-width:1280px;margin:0 auto;padding:0 var(--gx)}
.mmmo__nav{position:relative;z-index:6;display:flex;align-items:center;gap:20px;height:72px}
.mmmo__logo{display:flex;align-items:center;gap:10px;font-size:16px;font-weight:500;letter-spacing:-.01em;white-space:nowrap}
.mmmo__logo svg{width:26px;height:26px;flex:none}
.mmmo__links{display:flex;gap:2px;margin:0 auto}
.mmmo__links a{display:inline-flex;align-items:center;height:34px;padding:0 12px;border-radius:9px;font-size:14px;color:var(--mmmo-soft);transition:color .2s,background-color .2s}
.mmmo__links a:hover{color:var(--mmmo-text);background:rgb(255 255 255/.06)}
.mmmo--light .mmmo__links a:hover{background:rgb(20 21 24/.05)}
.mmmo__navr{display:flex;align-items:center;gap:8px}
.mmmo__icon{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--mmmo-line);transition:background-color .2s}
.mmmo__icon:hover{background:rgb(255 255 255/.06)}
.mmmo--light .mmmo__icon:hover{background:rgb(20 21 24/.05)}
.mmmo__icon svg{width:17px;height:17px}
.mmmo__menu{display:none}
.mmmo__btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:46px;padding:0 20px;border-radius:999px;background:var(--mmmo-a);color:var(--mmmo-ink);font-size:14.5px;font-weight:500;white-space:nowrap;transition:transform .35s cubic-bezier(.3,1.5,.5,1),filter .2s,background-color .25s,color .25s}
.mmmo__btn:hover{filter:brightness(1.07)}
.mmmo__btn:active{transform:scale(.96)}
.mmmo__btn svg{width:16px;height:16px;flex:none}
.mmmo__btn--ghost{background:rgb(255 255 255/.05);color:var(--mmmo-text);box-shadow:inset 0 0 0 1px var(--mmmo-line)}
.mmmo--light .mmmo__btn--ghost{background:rgb(255 255 255/.72)}
.mmmo__btn--ink{background:var(--mmmo-text);color:var(--mmmo-bg)}
.mmmo__btn--sm{height:36px;padding:0 15px;font-size:13.5px}
.mmmo__eye{display:inline-flex;align-items:center;gap:8px;height:30px;padding:0 12px 0 10px;border-radius:999px;font-size:12.5px;color:var(--mmmo-soft);box-shadow:inset 0 0 0 1px var(--mmmo-line);white-space:nowrap;font-variant-numeric:tabular-nums}
.mmmo__eye > i{width:6px;height:6px;border-radius:50%;background:var(--mmmo-a);flex:none}
.mmmo__eye > b{font-weight:500;color:var(--mmmo-text)}
.mmmo__cv{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.mmmo__num{font-family:var(--mmmo-num);font-variant-numeric:tabular-nums}
.mmmo [data-rv]{opacity:0;transform:translateY(18px);transition:opacity .9s cubic-bezier(.16,1,.3,1),transform 1s cubic-bezier(.16,1,.3,1);transition-delay:var(--d,0s)}
.mmmo [data-rv].in{opacity:1;transform:none}
.mmmo-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@container (max-width:860px){.mmmo__links,.mmmo__navr > .mmmo__hide{display:none}.mmmo__navr{margin-left:auto}.mmmo__menu{display:grid}}
.mmmo__links a[aria-current="page"]{color:var(--mmmo-text);background:rgb(255 255 255/.07)}
.mmmo--light .mmmo__links a[aria-current="page"]{background:rgb(20 21 24/.06)}
.mmmo__cut{position:relative;overflow:hidden;background:var(--mmmo-card2);will-change:clip-path}
.mmmo__cut > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.mmmo__corner{position:absolute;right:0;bottom:0;z-index:2;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-end;text-align:right;padding:14px 16px;background:var(--mmmo-a);color:var(--mmmo-ink);pointer-events:none}
.mmmo__corner > b{font:300 clamp(20px,1.8cqi,26px)/1 var(--mmmo-num);letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.mmmo__corner > span{font-size:12px;margin-top:4px;max-width:14ch;text-wrap:balance}
.mmmo__foot{margin-top:clamp(36px,4cqi,56px);border-top:1px solid var(--mmmo-line)}
.mmmo__fcols{display:grid;grid-template-columns:minmax(0,1.6fr) repeat(3,minmax(0,1fr));gap:28px;padding:clamp(32px,4cqi,52px) 0 clamp(26px,3cqi,40px)}
.mmmo__fbrand{display:flex;flex-direction:column;gap:12px;font-size:14px;color:var(--mmmo-soft);max-width:340px}
.mmmo__fbrand > a{color:var(--mmmo-text)}
.mmmo__fcol{display:flex;flex-direction:column;gap:10px;font-size:14px}
.mmmo__fcol > b{font-weight:500;font-size:13px;margin-bottom:4px}
.mmmo__fcol > a{color:var(--mmmo-soft);transition:color .2s;width:max-content;max-width:100%}
.mmmo__fcol > a:hover{color:var(--mmmo-text)}
.mmmo__fbase{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;padding:20px 0 28px;border-top:1px solid var(--mmmo-line);font-size:13px;color:var(--mmmo-soft)}
.mmmo__fbase > span:first-child{margin-right:auto}
@container (max-width:900px){.mmmo__fcols{grid-template-columns:repeat(2,minmax(0,1fr))}.mmmo__fbrand{grid-column:1/-1}}
.mmmo.mmmo__sec{padding:clamp(44px,4.6vw,66px) 0}
.mmmo__head{display:flex;flex-direction:column;align-items:flex-start;gap:14px;max-width:760px}
.mmmo__head--c{align-items:center;text-align:center;margin:0 auto}
.mmmo__kick{display:inline-flex;align-items:center;gap:9px;font-size:13px;color:var(--mmmo-soft)}
.mmmo__kick > i{width:8px;height:8px;border-radius:2px;background:var(--mmmo-a);flex:none}
.mmmo .mmmo__h2{font-size:clamp(32px,4.4cqi,58px)}
.mmmo__h2 > em{font-style:normal;color:var(--mmmo-soft)}
.mmmo__lead{max-width:54ch;font-size:clamp(15px,1.25cqi,17.5px);color:var(--mmmo-soft)}
.mmmo__card{position:relative;background:var(--mmmo-card);border-radius:22px;box-shadow:inset 0 0 0 1px var(--mmmo-line);overflow:hidden;overflow:clip}
.mmmo__ph{position:relative;display:block;overflow:hidden;overflow:clip;background:var(--mmmo-card2)}
.mmmo__ph > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.mmmo__sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,transparent 35%,rgb(255 255 255/.16) 47%,rgb(255 255 255/.04) 53%,transparent 62%) 0 0/250% 100% no-repeat;background-position:var(--sx,140%) 0;mix-blend-mode:screen}
.mmmo__tag{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;font-size:12px;color:var(--mmmo-text);background:color-mix(in srgb,var(--mmmo-a) 16%,transparent);white-space:nowrap}
.mmmo__tag > i{width:6px;height:6px;border-radius:50%;background:var(--mmmo-a);flex:none}
.mmmo__num{font-family:var(--mmmo-num);font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.mmmo *{transition-duration:.01s!important;animation:none!important}}
`;
export function morrowInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmmo-css')) return;
  const s = document.createElement('style');
  s.id = 'mmmo-css';
  s.textContent = MORROW_CSS;
  document.head.appendChild(s);
}
export const moReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const moEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const moClamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** One spring step for a {x, v} pair (stiffness k, damping c), sub-stepped so it is stable at any frame rate. */
export function moSpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
/** Visibility-aware animation loop: pauses off screen and in background tabs. Returns a stop function. */
export function moLoop(el: Element, frame: (dt: number, t: number) => void) {
  let raf = 0, last = performance.now(), t = 0, seen = false, stopped = false;
  const run = () => !stopped && seen && !document.hidden;
  const kick = () => {
    if (!run() || raf) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(([e]) => {
    seen = !!e?.isIntersecting;
    kick();
  });
  io.observe(el);
  document.addEventListener('visibilitychange', kick);
  function tick(now: number) {
    raf = 0;
    if (!run()) return;
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    t += dt;
    frame(dt, t);
    raf = requestAnimationFrame(tick);
  }
  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    io.disconnect();
    document.removeEventListener('visibilitychange', kick);
  };
}
export function moTimers() {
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
/** 2D canvas that keeps its backing store matched to its CSS size (max 2x). */
export function moCanvas(cv: HTMLCanvasElement, onResize?: () => void, maxDpr = 2) {
  const ctx = cv.getContext('2d')!;
  const st = { W: 1, H: 1, dpr: 1 };
  const size = () => {
    st.dpr = Math.min(maxDpr, window.devicePixelRatio || 1);
    st.W = Math.max(1, cv.clientWidth);
    st.H = Math.max(1, cv.clientHeight);
    cv.width = Math.round(st.W * st.dpr);
    cv.height = Math.round(st.H * st.dpr);
    onResize?.();
  };
  const ro = new ResizeObserver(size);
  ro.observe(cv);
  size();
  return {
    ctx,
    st,
    begin() {
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
      ctx.clearRect(0, 0, st.W, st.H);
      return ctx;
    },
    destroy: () => ro.disconnect(),
  };
}
export type MoRGB = [number, number, number];
let moProbe: CanvasRenderingContext2D | null = null;
/** Any CSS colour string to [r,g,b] 0..255. */
export function moRgb(css: string, fb: MoRGB): MoRGB {
  if (!moProbe) moProbe = document.createElement('canvas').getContext('2d');
  if (!moProbe || !css.trim()) return fb;
  moProbe.fillStyle = '#000';
  moProbe.fillStyle = css.trim();
  const m = /^#([0-9a-f]{6})$/i.exec(moProbe.fillStyle);
  if (!m) return fb;
  const n = parseInt(m[1]!, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
/** Reads a colour custom property (default the pack accent) from an element. Call about once a second. */
export function moVar(el: Element, name = '--mmmo-a', fb: MoRGB = [63, 214, 160]): MoRGB {
  return moRgb(getComputedStyle(el).getPropertyValue(name), fb);
}
/** Pointer position in an element's own CSS px, correct inside a scaled host (store stage, cover, reel). */
export function moPoint(e: { clientX: number; clientY: number }, el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const k = r.width / (el.offsetWidth || 1) || 1;
  return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k, w: el.offsetWidth, h: el.offsetHeight };
}
/** Fades in every [data-rv] element as it enters the screen. Returns a stop function. */
export function moReveal(root: HTMLElement) {
  const els = root.querySelectorAll<HTMLElement>('[data-rv]');
  if (moReduced()) {
    els.forEach((el) => el.classList.add('in'));
    return () => {};
  }
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    }),
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
export function moRoot(cls: string, label: string, light = false): HTMLElement {
  morrowInjectCss();
  const r = document.createElement('section');
  r.className = `mmmo${light ? ' mmmo--light' : ''} ${cls}`;
  r.setAttribute('aria-label', label);
  return r;
}
const MO_ICONS: Record<string, string> = {
  arrow: '<path d="M4 10h12M11 5l5 5-5 5"/>',
  play: '<path d="M7 4.5v11l9-5.5z" fill="currentColor" stroke="none"/>',
  bag: '<path d="M4.5 7h11l-.8 9.2a1 1 0 0 1-1 .8H6.3a1 1 0 0 1-1-.8z"/><path d="M7.5 7V6a2.5 2.5 0 0 1 5 0v1"/>',
  menu: '<path d="M4 7h12M4 13h12"/>',
  check: '<path d="M4.5 10.5 8 14l7.5-8"/>',
  search: '<circle cx="9" cy="9" r="5"/><path d="m13 13 3.5 3.5"/>',
  apple: '<path d="M12.6 4.2c.7-.8 1-1.8.9-2.7-.9.1-1.9.6-2.5 1.4-.6.7-1 1.7-.9 2.6 1 .1 1.9-.5 2.5-1.3zM15.7 13.6c-.4.9-.6 1.3-1.1 2.1-.7 1.1-1.7 2.5-3 2.5-1.1 0-1.4-.7-2.9-.7s-1.9.7-3 .7c-1.3 0-2.2-1.2-2.9-2.3-2-3-2.2-6.6-1-8.5.9-1.3 2.3-2.1 3.6-2.1 1.4 0 2.2.7 3.3.7 1.1 0 1.7-.7 3.3-.7 1.2 0 2.4.6 3.3 1.7-2.9 1.6-2.4 5.7.4 6.6z" fill="currentColor" stroke="none"/>',
};
export function moIcon(name: string, size = 16) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MO_ICONS[name] ?? ''}</svg>`;
}
/** Morrow's mark: an m with a dot. */
export const MO_MARK = '<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M3 20V8.5a4.5 4.5 0 0 1 9 0V20M12 20V8.5a4.5 4.5 0 0 1 9 0V20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="21" cy="20" r="2.4" fill="var(--mmmo-a)"/></svg>';
/** Unsplash demo photos (real photography, no logos). Swap any of them with the photos option. */
export const MORROW_PHOTOS: Record<string, string> = {
  team: '1551434678-e076c223a692',
  crew: '1522071820081-009f0129c71c',
  office: '1556761175-b413da4baf72',
  flows: '1531403009284-440f080d1e12',
  meeting: '1542744173-8e7e53415bb0',
  stylus: '1558655146-9f40138edfeb',
  swatches: '1561070791-2526d30994b5',
  porto: '1555881400-74d7acaacd8b',
  hall: '1497366216548-37526070297c',
  lounge: '1524758631624-e2822e304c36',
  sketch: '1581291518857-4e27b48ff24e',
  tablet: '1586717791821-3f44a563fa4c',
};
/** A photo URL: the buyer's own URL from photos[key], else the Unsplash demo at width w. */
export function moPhoto(key: string, w = 1200, photos?: Record<string, string>, h?: number) {
  if (photos?.[key]) return photos[key]!;
  const id = MORROW_PHOTOS[key] ?? MORROW_PHOTOS.team;
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=72`;
}
/** Section root with the shared rhythm (half the gap on each side, so joins are one step). */
export function moSection(cls: string, label: string, light = false): HTMLElement {
  return moRoot(`mmmo__sec ${cls}`, label, light);
}
/** Heading block: kicker, h2 (text after "|" is set soft), optional lead. */
export function moHead(_kick: string, title: string, lead = '', centre = false) {
  const [a, b] = title.split('|');
  return `<div class="mmmo__head${centre ? ' mmmo__head--c' : ''}"><h2 class="mmmo__h2"><span>${moEsc(a!.trim())}</span>${b ? ` <em>${moEsc(b.trim())}</em>` : ''}</h2>${lead ? `<p class="mmmo__lead">${moEsc(lead)}</p>` : ''}</div>`;
}
/** Sweep the sheen across once (a product "catching the light"). */
export function moSweep(card: HTMLElement, ms = 1100) {
  const el = card.querySelector<HTMLElement>('.mmmo__sheen');
  if (!el || moReduced()) return;
  el.animate([{ backgroundPosition: '140% 0' }, { backgroundPosition: '-40% 0' }], { duration: ms, easing: 'cubic-bezier(.45,0,.2,1)' });
}
/** Rounded polygon path for clip-path: path(). */
export function moRound(pts: number[][], r: number) {
  const n = pts.length;
  let d = '';
  for (let i = 0; i < n; i++) {
    const p = pts[i]!, a = pts[(i - 1 + n) % n]!, b = pts[(i + 1) % n]!;
    const la = Math.hypot(a[0]! - p[0]!, a[1]! - p[1]!), lb = Math.hypot(b[0]! - p[0]!, b[1]! - p[1]!);
    const k = Math.min(r, la / 2, lb / 2);
    const s0 = [p[0]! + ((a[0]! - p[0]!) / (la || 1)) * k, p[1]! + ((a[1]! - p[1]!) / (la || 1)) * k];
    const e = [p[0]! + ((b[0]! - p[0]!) / (lb || 1)) * k, p[1]! + ((b[1]! - p[1]!) / (lb || 1)) * k];
    d += `${i ? 'L' : 'M'}${s0[0]!.toFixed(1)} ${s0[1]!.toFixed(1)}Q${p[0]!.toFixed(1)} ${p[1]!.toFixed(1)} ${e[0]!.toFixed(1)} ${e[1]!.toFixed(1)}`;
  }
  return d + 'Z';
}
/**
 * A cut-corner photo frame with its bottom-right corner cut on a diagonal, and an optional
 * stat tile set into the cut (.mmmo__corner inside the frame's parent, beside it). The cut size springs
 * toward `to(cut)` whenever you call it; hovering grows it a little. Returns { to, destroy }.
 */
export function moCut(frame: HTMLElement, corner: HTMLElement | null, cut = 120, radius = 18) {
  const s = { x: cut, v: 0 };
  let aim = cut, hover = 0, raf = 0, last = 0;
  const reduced = moReduced();
  const paint = () => {
    const w = frame.offsetWidth, h = frame.offsetHeight;
    const c = Math.max(0, Math.min(s.x + hover, w * 0.55, h * 0.6));
    frame.style.clipPath = `path('${moRound([[0, 0], [w, 0], [w, h - c], [w - c, h], [0, h]], radius)}')`;
    if (corner) {
      const g = 14, T = c - g * 1.2;
      corner.style.width = corner.style.height = `${Math.max(0, c)}px`;
      corner.style.clipPath = T > 30 ? `path('${moRound([[c, c - T], [c, c], [c - T, c]], 12)}')` : 'inset(50%)';
      corner.style.opacity = T > 64 ? '1' : '0';
    }
  };
  const tick = (now: number) => {
    const dt = Math.min(1 / 30, (now - (last || now)) / 1000 || 1 / 60);
    last = now;
    moSpring(s, aim, 90, 13, dt);
    paint();
    raf = Math.abs(s.x - aim) + Math.abs(s.v) > 0.05 ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (reduced) {
      s.x = aim;
      return paint();
    }
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  };
  const ro = new ResizeObserver(paint);
  ro.observe(frame);
  const host = frame.parentElement ?? frame;
  const enter = () => ((hover = 0), (aim = cut * 1.18), kick());
  const leave = () => ((aim = cut), kick());
  host.addEventListener('pointerenter', enter);
  host.addEventListener('pointerleave', leave);
  paint();
  return {
    to(c: number) {
      cut = c;
      aim = c;
      kick();
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      host.removeEventListener('pointerenter', enter);
      host.removeEventListener('pointerleave', leave);
    },
  };
}
/** The site's top bar with real page links (data-nav = page key) and the current page marked. */
export function moSiteNav(current: string) {
  const pages: [string, string][] = [['home', 'Studio'], ['work', 'Work'], ['case', 'Case study'], ['services', 'Services'], ['contact', 'Contact']];
  return `<nav class="mmmo__nav" aria-label="Morrow">
    <a class="mmmo__logo" href="#" data-nav="home">${MO_MARK}<span>Morrow</span></a>
    <div class="mmmo__links">${pages.map(([k, l]) => `<a href="#" data-nav="${k}"${k === current ? ' aria-current="page"' : ''}>${moEsc(l)}</a>`).join('')}</div>
    <div class="mmmo__navr"><a class="mmmo__btn mmmo__btn--ghost mmmo__btn--sm mmmo__hide" href="#" data-act="email">hello@morrow.example</a><a class="mmmo__btn mmmo__btn--sm" href="#" data-nav="contact">Start a project</a><button type="button" class="mmmo__icon mmmo__menu" aria-label="Menu" data-act="menu">${moIcon('menu', 17)}</button></div>
  </nav>`;
}
/** The shared footer. */
export function moFooter() {
  const cols: [string, [string, string][]][] = [
    ['Studio', [['Work', 'work'], ['Services', 'services'], ['Harbour Bank', 'case'], ['Contact', 'contact']]],
    ['Porto', [['Rua das Malvas Altas 61', ''], ['4050-265 Porto', ''], ['+351 22 000 0840', '']]],
    ['Leeds', [['14 Pellory Lane', ''], ['Leeds LS1 7DH', ''], ['+44 113 496 0716', '']]],
  ];
  return `<footer class="mmmo__foot"><div class="mmmo__w"><div class="mmmo__fcols">
    <div class="mmmo__fbrand"><a class="mmmo__logo" href="#" data-nav="home">${MO_MARK}<span>Morrow</span></a><span>A design and build studio of fourteen, in Porto and Leeds. We make calm software for busy markets.</span></div>
    ${cols.map(([h, ls]) => `<nav class="mmmo__fcol" aria-label="${h}"><b>${h}</b>${ls.map(([l, k]) => (k ? `<a href="#" data-nav="${k}">${moEsc(l)}</a>` : `<span style="color:var(--mmmo-soft)">${moEsc(l)}</span>`)).join('')}</nav>`).join('')}
  </div><div class="mmmo__fbase"><span>© 2026 Morrow Studio Lda.</span><a href="#" data-act="privacy">Privacy</a><a href="#" data-act="careers">Careers</a></div></div></footer>`;
}
/**
 * The Morrow liquid bento, for any grid of tiles ([data-lq] children of `grid`): the tiles are drawn as one
 * shape in an SVG behind them, rounded rectangles joined by concave liquid necks wherever two tiles face
 * each other across a gap. Hover or focus a tile and its necks stretch wide on springs while the others
 * relax. Give the tiles a transparent background; the shape is filled with the card colour.
 */
export function moLiquid(grid: HTMLElement, r = 22) {
  const reduced = moReduced();
  grid.style.position = grid.style.position || 'relative';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none;z-index:0';
  const pathEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  pathEl.setAttribute('fill', 'var(--mmmo-card)');
  pathEl.setAttribute('stroke', 'var(--mmmo-line)');
  svg.append(pathEl);
  grid.prepend(svg);
  type Bx = { x: number; y: number; w: number; h: number };
  let tiles: HTMLElement[] = [], boxes: Bx[] = [], pairs: { a: number; b: number; ax: 'v' | 'h'; k: { x: number; v: number } }[] = [];
  let hot = -1, raf = 0, last = 0;
  const rr = ({ x, y, w, h }: Bx) => {
    const q = Math.min(r, w / 2, h / 2);
    return `M${x + q} ${y}H${x + w - q}Q${x + w} ${y} ${x + w} ${y + q}V${y + h - q}Q${x + w} ${y + h} ${x + w - q} ${y + h}H${x + q}Q${x} ${y + h} ${x} ${y + h - q}V${y + q}Q${x} ${y} ${x + q} ${y}Z`;
  };
  const neck = (a: Bx, b: Bx, ax: 'v' | 'h', k: number) => {
    const f = 26;
    if (ax === 'v') {
      const y0 = Math.max(a.y, b.y) + r, y1 = Math.min(a.y + a.h, b.y + b.h) - r, span = y1 - y0 - 2 * f;
      if (span < 8) return '';
      const L = Math.max(4, (span / 2) * k), yc = (y0 + y1) / 2, xl = a.x + a.w - 1, xr = b.x + 1, xm = (xl + xr) / 2, gw = xr - xl, yt = yc - L, yb = yc + L;
      return `M${xl} ${yt - f}C${xl} ${yt - f * 0.4} ${xm - gw * 0.3} ${yt} ${xm} ${yt}C${xm + gw * 0.3} ${yt} ${xr} ${yt - f * 0.4} ${xr} ${yt - f}V${yb + f}C${xr} ${yb + f * 0.4} ${xm + gw * 0.3} ${yb} ${xm} ${yb}C${xm - gw * 0.3} ${yb} ${xl} ${yb + f * 0.4} ${xl} ${yb + f}Z`;
    }
    const x0 = Math.max(a.x, b.x) + r, x1 = Math.min(a.x + a.w, b.x + b.w) - r, span = x1 - x0 - 2 * f;
    if (span < 8) return '';
    const L = Math.max(4, (span / 2) * k), xc = (x0 + x1) / 2, yt = a.y + a.h - 1, yb = b.y + 1, ym = (yt + yb) / 2, gh = yb - yt, xa = xc - L, xb = xc + L;
    return `M${xa - f} ${yt}C${xa - f * 0.4} ${yt} ${xa} ${ym - gh * 0.3} ${xa} ${ym}C${xa} ${ym + gh * 0.3} ${xa - f * 0.4} ${yb} ${xa - f} ${yb}H${xb + f}C${xb + f * 0.4} ${yb} ${xb} ${ym + gh * 0.3} ${xb} ${ym}C${xb} ${ym - gh * 0.3} ${xb + f * 0.4} ${yt} ${xb + f} ${yt}Z`;
  };
  const measure = () => {
    tiles = [...grid.querySelectorAll<HTMLElement>(':scope > [data-lq]')].filter((t) => t.offsetWidth > 0);
    boxes = tiles.map((t) => ({ x: t.offsetLeft, y: t.offsetTop, w: t.offsetWidth, h: t.offsetHeight }));
    const old = new Map(pairs.map((p) => [`${p.a}-${p.b}`, p.k]));
    pairs = [];
    boxes.forEach((a, i) =>
      boxes.forEach((b, j) => {
        if (j <= i) return;
        const gx = b.x - (a.x + a.w), gy = b.y - (a.y + a.h);
        const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y), ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
        if (gx >= 0 && gx <= 30 && oy > 2 * r + 60) pairs.push({ a: i, b: j, ax: 'v', k: old.get(`${i}-${j}`) ?? { x: 0.18, v: 0 } });
        else if (gy >= 0 && gy <= 30 && ox > 2 * r + 60) pairs.push({ a: i, b: j, ax: 'h', k: old.get(`${i}-${j}`) ?? { x: 0.18, v: 0 } });
      }),
    );
  };
  const paint = () => pathEl.setAttribute('d', boxes.map(rr).join('') + pairs.map((p) => neck(boxes[p.a]!, boxes[p.b]!, p.ax, p.k.x)).join(''));
  const tick = (now: number) => {
    const dt = Math.min(1 / 30, (now - (last || now)) / 1000 || 1 / 60);
    last = now;
    let busy = false;
    pairs.forEach((p) => {
      const aim = hot >= 0 && (p.a === hot || p.b === hot) ? 0.78 : 0.18;
      moSpring(p.k, aim, 70, 10, dt);
      if (Math.abs(p.k.x - aim) + Math.abs(p.k.v) > 0.002) busy = true;
    });
    paint();
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (reduced) {
      pairs.forEach((p) => (p.k.x = hot >= 0 && (p.a === hot || p.b === hot) ? 0.78 : 0.18));
      return paint();
    }
    if (!raf) {
      last = 0;
      raf = requestAnimationFrame(tick);
    }
  };
  const onOver = (e: Event) => {
    const t = (e.target as Element).closest<HTMLElement>('[data-lq]');
    const i = t ? tiles.indexOf(t) : -1;
    if (i !== hot) {
      hot = i;
      kick();
    }
  };
  const onLeave = () => {
    hot = -1;
    kick();
  };
  grid.addEventListener('pointerover', onOver);
  grid.addEventListener('focusin', onOver);
  grid.addEventListener('pointerleave', onLeave);
  const ro = new ResizeObserver(() => {
    measure();
    paint();
  });
  ro.observe(grid);
  measure();
  paint();
  return {
    /** Re-measure after the tiles change (filtering, reflow). */
    refresh() {
      measure();
      paint();
    },
    /** Stretch the necks of one tile, as a hover does (-1 = none). */
    focus(i: number) {
      hot = i;
      kick();
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      grid.removeEventListener('pointerover', onOver);
      grid.removeEventListener('focusin', onOver);
      grid.removeEventListener('pointerleave', onLeave);
      svg.remove();
    },
  };
}
/** Wires every [data-nav] link to onNavigate(page key). */
export function moNavWire(root: HTMLElement, onNavigate?: (k: string) => void) {
  const fn = (e: Event) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-nav]');
    if (!a || !root.contains(a)) return;
    e.preventDefault();
    onNavigate?.(a.dataset.nav!);
  };
  root.addEventListener('click', fn);
  return () => root.removeEventListener('click', fn);
}
/** Shared top bar: brand mark + name, links, optional icon button, call to action, phone menu. */
export function moNav(o: { mark: string; name: string; links: string[]; cta: string; ghost?: string; icon?: string }) {
  return `<nav class="mmmo__nav" aria-label="${moEsc(o.name)}">
    <a class="mmmo__logo" href="#" data-act="home">${o.mark}<span>${moEsc(o.name)}</span></a>
    <div class="mmmo__links">${o.links.map((l) => `<a href="#" data-act="${moEsc(l.toLowerCase())}">${moEsc(l)}</a>`).join('')}</div>
    <div class="mmmo__navr">${o.ghost ? `<a class="mmmo__btn mmmo__btn--ghost mmmo__btn--sm mmmo__hide" href="#" data-act="${moEsc(o.ghost.toLowerCase())}">${moEsc(o.ghost)}</a>` : ''}${o.icon ? `<button type="button" class="mmmo__icon mmmo__hide" aria-label="${moEsc(o.icon)}" data-act="${moEsc(o.icon)}">${moIcon(o.icon === 'Bag' ? 'bag' : 'search', 17)}</button>` : ''}<a class="mmmo__btn mmmo__btn--sm" href="#" data-act="cta">${moEsc(o.cta)}</a><button type="button" class="mmmo__icon mmmo__menu" aria-label="Menu" data-act="menu">${moIcon('menu', 17)}</button></div>
  </nav>`;
}
/** Wires every [data-act] link/button to onAction (links never navigate inside a showcase). */
export function moActions(root: HTMLElement, onAction?: (id: string) => void) {
  const fn = (e: Event) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-act]');
    if (!a || !root.contains(a)) return;
    if (a.tagName === 'A') e.preventDefault();
    onAction?.(a.dataset.act!);
  };
  root.addEventListener('click', fn);
  return () => root.removeEventListener('click', fn);
}
// ---- end Morrow kit ----
export function createMorrowWork(host: HTMLElement, opts: MorrowWorkOptions = {}): MorrowWork {
  injectCss();
  const reduced = moReduced();
  const projects = opts.projects?.length ? opts.projects : PROJECTS;
  const tags = ['All', ...new Set(projects.flatMap((p) => p.tags))];
  const root = moRoot('mmmow', 'Morrow work', !!opts.light);
  root.innerHTML = `<div class="mmmo__w">${moSiteNav('work')}
    <div class="mmmow__top"><h1>Work we are still proud of.</h1><p style="--d:.08s">Products for banks, railways, clinics and small shops. Most of them we still look after.</p></div>
    <div class="mmmow__chips" role="group" aria-label="Discipline" style="--d:.12s">${tags.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-tag="${moEsc(t)}">${moEsc(t)}</button>`).join('')}</div>
    <div class="mmmow__grid">${projects
      .map(
        (p, i) => `<a href="#" class="mmmow__p${p.wide ? ' mmmow__p--wide' : ''}" ${p.page ? `data-nav="${moEsc(p.page)}"` : 'data-act="project"'} data-lq data-i="${i}"><span class="mmmow__ph"><img src="${moEsc(moPhoto(p.photo, 1000, opts.photos))}" alt="" width="1000" height="750" loading="lazy"></span><span class="mmmow__t"><b>${moEsc(p.client)}</b><small>${p.year}</small><span>${moEsc(p.what)}</span><em>${moEsc(p.result)}</em></span></a>`,
      )
      .join('')}</div>
  </div>${moFooter()}`;
  host.appendChild(root);
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const offActs = moActions(root, opts.onAction);
  const offNav = moNavWire(root, opts.onNavigate);
  const offReveal = moReveal(root);
  const grid = $<HTMLElement>('.mmmow__grid');
  const liquid = moLiquid(grid);
  const cards = [...grid.querySelectorAll<HTMLElement>('.mmmow__p')];
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-tag]')];
  const filter = (tag: string) => {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.tag === tag)));
    const before = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
    cards.forEach((c, i) => (c.hidden = tag !== 'All' && !projects[i]!.tags.includes(tag)));
    liquid.refresh();
    if (reduced) return;
    const k = grid.getBoundingClientRect().width / (grid.offsetWidth || 1) || 1;
    cards.forEach((c) => {
      if (c.hidden) return;
      const a = before.get(c)!, b = c.getBoundingClientRect();
      if (!a.width) return void c.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
      const dx = (a.left - b.left) / k, dy = (a.top - b.top) / k;
      if (Math.abs(dx) + Math.abs(dy) > 1) c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.3,1.1,.4,1)' });
    });
    // the shape behind follows the tiles once they land
    window.setTimeout(() => liquid.refresh(), reduced ? 0 : 600);
  };
  chips.forEach((c) => c.addEventListener('click', () => filter(c.dataset.tag!)));
  return {
    filter,
    destroy() {
      liquid.destroy();
      offActs();
      offNav();
      offReveal();
      root.remove();
    },
  };
}


/** Recolor: Morrow components read --morrow-accent / --morrow-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--morrow-accent': accent, '--morrow-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#04261a';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#04261a' : '#ffffff';
}
