/*!
 * Morrow Home · Motionmart · Morrow pack
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A studio hero built as a pinwheel bento whose tiles are joined by liquid necks: the background is one
 * drawn shape (rounded tiles plus concave bridges), not five boxes. Hover a tile and it grows on springs
 * while its neighbours give way and the necks stretch and flow. The big tile holds a live topographic
 * artwork drawn with marching squares; the pointer raises a hill in it. Phones get a clean stacked
 * version. No dependencies.
 */

export interface MorrowWork {
  client: string;
  what: string;
  stat: string;
  statLabel: string;
  /** Photo key in MORROW_PHOTOS or your URL through photos. */
  photo?: string;
}

export interface MorrowHomeOptions {
  /** Light theme (paper background). Default dark. */
  light?: boolean;
  /** Tiles take turns growing and the work tile cycles until the pointer arrives. Default true. */
  autoplay?: boolean;
  /** Headline (the h1). */
  title?: string;
  /** Text under the headline. */
  lead?: string;
  /** Case studies for the work tile. */
  work?: MorrowWork[];
  /** Your own photo URLs by key (overrides the Unsplash demo photos). */
  photos?: Record<string, string>;
  /** Called with the page key when a link to another page is used. */
  onNavigate?: (page: string) => void;
  /** Called with the data-act id of any link or button ("start", "work", "book", ...). */
  onAction?: (id: string) => void;
}

export interface MorrowHome {
  /** Grow a tile: "title", "art", "team", "work" or "book" (null to rest). */
  focus(tile: string | null): void;
  destroy(): void;
}

const WORK: MorrowWork[] = [
  { client: 'Fieldnote', what: 'Booking app redesign', stat: '+38%', statLabel: 'bookings in the first month', photo: 'sketch' },
  { client: 'Harbour Bank', what: 'Mobile banking, rebuilt', stat: '4.8', statLabel: 'App Store rating, up from 3.1', photo: 'tablet' },
  { client: 'Oddly Grown', what: 'Shop and subscriptions', stat: '2.4×', statLabel: 'repeat orders in a year', photo: 'swatches' },
];

const CSS = `
.mmmoh{padding-bottom:clamp(18px,2.4cqi,30px)}
.mmmoh__grid{position:relative;height:clamp(600px,52cqi,700px)}
.mmmoh__bg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.mmmoh__bg path{fill:var(--mmmo-card)}
.mmmoh__t{position:absolute;display:flex;flex-direction:column;padding:clamp(18px,2cqi,28px);border-radius:22px;overflow:hidden;min-width:0}
.mmmoh__t--title{justify-content:flex-end}
.mmmoh__t--title > .mmmo__eye{align-self:flex-start}
.mmmoh__h{font-size:clamp(32px,3.7cqi,54px);letter-spacing:-.035em;max-width:16ch;margin-top:16px}
.mmmoh__lead{margin-top:14px;color:var(--mmmo-soft);max-width:44ch;font-size:clamp(14.5px,1.2cqi,16px)}
.mmmoh__acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.mmmoh__t--art{padding:0}
.mmmoh__t--art > canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.mmmoh__cap{position:absolute;left:20px;bottom:18px;right:20px;display:flex;justify-content:space-between;gap:10px;font-size:12.5px;color:var(--mmmo-soft)}
.mmmoh__cap > b{font-weight:500;color:var(--mmmo-text)}
.mmmoh__t--team{justify-content:center;gap:8px;padding:14px 18px}
.mmmoh__av{display:flex}
.mmmoh__av > span,.mmmoh__av > img{flex:none;display:grid;place-items:center;width:32px;height:32px;margin-right:-6px;border-radius:50%;object-fit:cover;font-size:10.5px;font-weight:500;color:#fff;background:#3a3d44;box-shadow:0 0 0 2.5px var(--mmmo-card)}
.mmmoh__t--work{position:relative;overflow:hidden}
.mmmoh__wph{position:absolute;inset:0;z-index:0;border-radius:inherit;overflow:hidden}
.mmmoh__wph > img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .8s ease,transform 1.4s cubic-bezier(.16,1,.3,1)}
.mmmoh__wph > img.out{opacity:0;transform:scale(1.06)}
.mmmoh__wph::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgb(8 9 11/.55),rgb(8 9 11/.2) 40%,rgb(8 9 11/.85))}
.mmmoh__t--work > :not(.mmmoh__wph){position:relative;z-index:1}
.mmmoh__t--work .mmmoh__lab,.mmmoh__t--work .mmmoh__case{color:#f4f5f7}
.mmmoh__team{font-size:13px;color:var(--mmmo-soft);line-height:1.4}
.mmmoh__team > b{display:block;font-size:14.5px;font-weight:500;color:var(--mmmo-text)}
.mmmoh__t--work{justify-content:space-between}
.mmmoh__lab{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:var(--mmmo-soft)}
.mmmoh__dots{display:flex;gap:6px}
.mmmoh__dots > button{width:18px;height:18px;display:grid;place-items:center}
.mmmoh__dots > button::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--mmmo-line);transition:background-color .3s,transform .3s}
.mmmoh__dots > button[aria-current=true]::before{background:var(--mmmo-a);transform:scale(1.3)}
.mmmoh__case{position:relative;overflow:hidden}
.mmmoh__case > div{transition:transform .7s cubic-bezier(.2,.9,.1,1),opacity .5s}
.mmmoh__case > div.out{transform:translateY(-30%);opacity:0;position:absolute;inset:0}
.mmmoh__case > div.pre{transform:translateY(30%);opacity:0}
.mmmoh__big{display:block;font-family:var(--mmmo-num);font-weight:300;font-size:clamp(46px,5cqi,72px);line-height:1;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.mmmoh__sl{display:block;margin-top:8px;font-size:13.5px;color:var(--mmmo-soft);max-width:26ch}
.mmmoh__cl{display:block;margin-top:16px;padding-top:12px;border-top:1px solid var(--mmmo-line);font-size:14px}
.mmmoh__cl > span{color:var(--mmmo-soft)}
.mmmoh__t--book{flex-direction:row;align-items:center;justify-content:space-between;gap:16px}
.mmmoh__bk{min-width:0}
.mmmoh__bk > b{display:flex;align-items:center;gap:8px;font-weight:500;font-size:clamp(17px,1.6cqi,22px);letter-spacing:-.015em;white-space:nowrap}
.mmmoh__bk > b > i{width:8px;height:8px;border-radius:50%;background:#3ecf8e;box-shadow:0 0 0 4px rgb(62 207 142/.18);flex:none}
.mmmoh__bk > span{display:block;margin-top:4px;font-size:13px;color:var(--mmmo-soft)}
.mmmoh__go{flex:none;width:52px;height:52px;padding:0;border-radius:50%}
.mmmoh__go svg{width:18px;height:18px}
@container (max-width:760px){
.mmmoh__grid{height:auto;display:flex;flex-direction:column;gap:12px}
.mmmoh__bg{display:none}
.mmmoh__t{position:relative;inset:auto!important;width:auto!important;height:auto!important;background:var(--mmmo-card)}
.mmmoh__t--art{height:300px!important;order:5}
.mmmoh__t--team{flex-direction:row;align-items:center}
}
.mmmoh__sec{padding:clamp(44px,4.6vw,66px) 0 0}
.mmmoh__more{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:clamp(22px,3cqi,36px)}
.mmmoh__wk{position:relative;z-index:1;display:flex;flex-direction:column;padding:10px;border-radius:22px;text-align:left}
.mmmoh__wkph{display:block;aspect-ratio:4/3;border-radius:16px;overflow:hidden}
.mmmoh__wkph > img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.2s cubic-bezier(.16,1,.3,1)}
.mmmoh__wk:hover .mmmoh__wkph > img{transform:scale(1.05)}
.mmmoh__wkt{display:flex;flex-direction:column;gap:3px;padding:14px 8px 8px}
.mmmoh__wkt > b{font-size:17px;font-weight:500}
.mmmoh__wkt > span{font-size:13.5px;color:var(--mmmo-soft)}
.mmmoh__wkt > em{margin-top:8px;font-style:normal;font-size:13px;color:var(--mmmo-a)}
.mmmoh__how{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:clamp(22px,3cqi,36px)}
.mmmoh__how > div{position:relative;z-index:1;display:flex;flex-direction:column;gap:8px;padding:24px;min-height:200px}
.mmmoh__how small{font:300 22px/1 var(--mmmo-num);color:var(--mmmo-a);font-variant-numeric:tabular-nums}
.mmmoh__how b{margin-top:auto;font-size:18px;font-weight:500}
.mmmoh__how span{font-size:14px;color:var(--mmmo-soft)}
@container (max-width:860px){.mmmoh__more,.mmmoh__how{grid-template-columns:1fr}}
`;
function injectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmmoh-css')) return;
  const s = document.createElement('style');
  s.id = 'mmmoh-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}

// split lines: [c1, c2, r1, r2] — A title [0,c1]x[0,r1], art [c1,1]x[0,r2], work [0,c2]x[r1,1], team [c2,c1]x[r1,r2], book [c2,1]x[r2,1]
const REST = [0.6, 0.36, 0.58, 0.8];
const GROW: Record<string, number[]> = {
  title: [0.64, 0.36, 0.62, 0.84],
  art: [0.53, 0.33, 0.58, 0.8],
  work: [0.63, 0.42, 0.58, 0.8],
  team: [0.65, 0.3, 0.6, 0.85],
  book: [0.6, 0.28, 0.58, 0.8],
};
const TILES = ['title', 'art', 'work', 'team', 'book'] as const;
// liquid necks: [tile a, tile b, axis] — 'v' = side by side, 'h' = one above the other
const NECKS: [string, string, 'v' | 'h'][] = [
  ['title', 'art', 'v'],
  ['work', 'team', 'v'],
  ['team', 'book', 'h'],
  ['art', 'book', 'h'],
  ['title', 'work', 'h'],
];


type Box = { x: number; y: number; w: number; h: number };
function rrect(b: Box, r: number) {
  const { x, y, w, h } = b;
  r = Math.min(r, w / 2, h / 2);
  return `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
}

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
export function createMorrowHome(host: HTMLElement, opts: MorrowHomeOptions = {}): MorrowHome {
  const reduced = moReduced();
  const light = !!opts.light;
  const work = opts.work?.length ? opts.work : WORK;
  const title = opts.title ?? 'We make calm software for busy markets.';
  const lead = opts.lead ?? 'Morrow is a design and build studio of fourteen. We take products from a first sketch to the app store, and stay for the years after.';
  const root = moRoot('mmmoh', 'Morrow, design and build studio', light);
  injectCss();
  const pp = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=96&h=96&q=72`;
  const people = ['1534528741775-53994a69daeb', '1506794778202-cad84cf45f1d', '1607746882042-944635dfe10e', '1599566150163-29194dcaad36'];
  root.innerHTML = `<div class="mmmo__w">${moSiteNav('home')}
    <div class="mmmoh__grid">
      <svg class="mmmoh__bg" aria-hidden="true"><path/></svg>
      <div class="mmmoh__t mmmoh__t--title" data-tile="title">

        <h1 class="mmmoh__h" style="--d:.08s">${moEsc(title)}</h1>
        <p class="mmmoh__lead" style="--d:.14s">${moEsc(lead)}</p>
        <div class="mmmoh__acts" style="--d:.2s"><a href="#" class="mmmo__btn" data-nav="contact">Start a project ${moIcon('arrow')}</a><a href="#" class="mmmo__btn mmmo__btn--ghost" data-nav="work">See our work</a></div>
      </div>
      <div class="mmmoh__t mmmoh__t--art" data-tile="art" role="img" aria-label="Live topographic artwork. Move the pointer over it to raise a hill."><canvas aria-hidden="true"></canvas><p class="mmmoh__cap"><b>Field study 07</b><span>generative, live</span></p></div>
      <div class="mmmoh__t mmmoh__t--work" data-tile="work"><div class="mmmoh__wph" aria-hidden="true"><img class="a" src="${moEsc(moPhoto(work[0]!.photo ?? 'sketch', 900, opts.photos))}" alt="" width="900" height="600"><img class="b out" alt="" width="900" height="600"></div>
        <div class="mmmoh__lab"><span>Selected work</span><span class="mmmoh__dots">${work.map((w, i) => `<button type="button" aria-label="${moEsc(w.client)}" aria-current="${i === 0}" data-w="${i}"></button>`).join('')}</span></div>
        <div class="mmmoh__case" aria-live="polite"><div>${caseHtml(work[0]!)}</div></div>
      </div>
      <div class="mmmoh__t mmmoh__t--team" data-tile="team"><div class="mmmoh__av">${people.map((id) => `<img src="${pp(id)}" alt="" width="32" height="32" loading="lazy">`).join('')}<span>+10</span></div><p class="mmmoh__team"><b>14 people</b>Porto and Leeds</p></div>
      <div class="mmmoh__t mmmoh__t--book" data-tile="book"><div class="mmmoh__bk"><b><i></i>Now booking March</b><span>Two project spots left this quarter</span></div><a href="#" class="mmmo__btn mmmoh__go" aria-label="Book an intro call" data-nav="contact">${moIcon('arrow', 18)}</a></div>
    </div>
    <section class="mmmoh__sec" aria-label="Selected work">${moHead('Selected work', 'Products people open|every day.')}
      <div class="mmmoh__more">${work
        .map((w) => `<a href="#" class="mmmoh__wk" data-nav="${w.client === 'Harbour Bank' ? 'case' : 'work'}" data-lq><span class="mmmoh__wkph"><img src="${moEsc(moPhoto(w.photo ?? 'sketch', 900, opts.photos))}" alt="" width="900" height="600" loading="lazy"></span><span class="mmmoh__wkt"><b>${moEsc(w.client)}</b><span>${moEsc(w.what)}</span><em>${moEsc(w.stat)} ${moEsc(w.statLabel)}</em></span></a>`)
        .join('')}</div></section>
    <section class="mmmoh__sec" aria-label="How we work">${moHead('How we work', 'Small team, long view.', 'Every project has the same four people from the first sketch to the last release, and we stay on for the years after.')}
      <div class="mmmoh__how">${[
        ['Step 1', 'Two weeks to find the problem', 'Interviews, numbers and a map of what is slowing people down.'],
        ['Step 2', 'Six weeks to a working product', 'Design and code in the same room, with a release every Friday.'],
        ['Step 3', 'Years of looking after it', 'A fixed team on call, monthly improvements and nothing handed over and forgotten.'],
      ]
        .map(([n, t, d]) => `<div data-lq><small>${n}</small><b>${t}</b><span>${d}</span></div>`)
        .join('')}</div></section>
  </div>${moFooter()}`;
  host.appendChild(root);
  const $ = <T extends Element>(s: string) => root.querySelector<T>(s)!;
  const grid = $<HTMLElement>('.mmmoh__grid');
  const pathEl = $<SVGPathElement>('.mmmoh__bg path');
  const tiles = Object.fromEntries(TILES.map((k) => [k, $<HTMLElement>(`[data-tile="${k}"]`)])) as Record<string, HTMLElement>;
  const caseEl = $<HTMLElement>('.mmmoh__case');
  const dots = [...root.querySelectorAll<HTMLButtonElement>('.mmmoh__dots > button')];
  const offActs = moActions(root, opts.onAction);
  const offNav = moNavWire(root, opts.onNavigate);
  const liquids = [moLiquid(root.querySelector<HTMLElement>('.mmmoh__more')!), moLiquid(root.querySelector<HTMLElement>('.mmmoh__how')!)];
  const wph = [root.querySelector<HTMLImageElement>('.mmmoh__wph img.a')!, root.querySelector<HTMLImageElement>('.mmmoh__wph img.b')!];
  let wfront = 0;
  const offReveal = moReveal(root);
  const timers = moTimers();

  // ---- work tile: cases slide up one after another ----
  let wi = 0;
  const swapPhoto = (i: number) => {
    const back = wph[1 - wfront]!, fr = wph[wfront]!;
    back.classList.add('out');
    back.src = moPhoto(work[i]!.photo ?? 'sketch', 900, opts.photos);
    const go = () => {
      back.classList.remove('out');
      fr.classList.add('out');
      wfront = 1 - wfront;
    };
    if (back.complete && back.naturalWidth) requestAnimationFrame(go);
    else back.onload = () => requestAnimationFrame(go);
  };
  const showWork = (i: number) => {
    swapPhoto(i);
    i = ((i % work.length) + work.length) % work.length;
    if (i === wi) return;
    wi = i;
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    const old = caseEl.firstElementChild as HTMLElement;
    const nu = document.createElement('div');
    nu.innerHTML = caseHtml(work[i]!);
    nu.className = 'pre';
    caseEl.appendChild(nu);
    old.classList.add('out');
    requestAnimationFrame(() => requestAnimationFrame(() => nu.classList.remove('pre')));
    timers.after(800, () => old.remove());
  };
  dots.forEach((d) => d.addEventListener('click', () => {
    touched = true;
    showWork(Number(d.dataset.w));
  }));

  // ---- layout springs ----
  const split = REST.map((v) => ({ x: v, v: 0 }));
  const necks = NECKS.map(() => ({ x: 0.1, v: 0 }));
  let focusTile: string | null = null, manual: string | null | undefined, touched = false;
  TILES.forEach((k) => {
    tiles[k]!.addEventListener('pointerenter', () => {
      touched = true;
      focusTile = k;
    });
    tiles[k]!.addEventListener('pointerleave', () => {
      if (focusTile === k) focusTile = null;
    });
    tiles[k]!.addEventListener('focusin', () => (focusTile = k));
  });
  const boxes = (W: number, H: number): Record<string, Box> => {
    const [c1, c2, r1, r2] = split.map((s) => s.x) as [number, number, number, number];
    const g = 10;
    const b = (x0: number, y0: number, x1: number, y1: number): Box => {
      const x = x0 * W + (x0 > 0 ? g : 0), y = y0 * H + (y0 > 0 ? g : 0);
      return { x, y, w: x1 * W - (x1 < 1 ? g : 0) - x, h: y1 * H - (y1 < 1 ? g : 0) - y };
    };
    return { title: b(0, 0, c1, r1), art: b(c1, 0, 1, r2), work: b(0, r1, c2, 1), team: b(c2, r1, c1, r2), book: b(c2, r2, 1, 1) };
  };
  const R = 22;
  const neckPath = (a: Box, b: Box, axis: 'v' | 'h', k: number) => {
    const f = 28;
    if (axis === 'v') {
      // a on the left, b on the right; shared span in y
      const y0 = Math.max(a.y, b.y) + R, y1 = Math.min(a.y + a.h, b.y + b.h) - R;
      const span = y1 - y0 - 2 * f;
      if (span < 8) return '';
      const L = Math.max(4, (span / 2) * k), yc = (y0 + y1) / 2;
      const xl = a.x + a.w - 1, xr = b.x + 1, xm = (xl + xr) / 2, gw = xr - xl;
      const yt = yc - L, yb = yc + L;
      return `M${xl} ${yt - f}C${xl} ${yt - f * 0.4} ${xm - gw * 0.3} ${yt} ${xm} ${yt}C${xm + gw * 0.3} ${yt} ${xr} ${yt - f * 0.4} ${xr} ${yt - f}V${yb + f}C${xr} ${yb + f * 0.4} ${xm + gw * 0.3} ${yb} ${xm} ${yb}C${xm - gw * 0.3} ${yb} ${xl} ${yb + f * 0.4} ${xl} ${yb + f}Z`;
    }
    const x0 = Math.max(a.x, b.x) + R, x1 = Math.min(a.x + a.w, b.x + b.w) - R;
    const span = x1 - x0 - 2 * f;
    if (span < 8) return '';
    const L = Math.max(4, (span / 2) * k), xc = (x0 + x1) / 2;
    const yt = a.y + a.h - 1, yb = b.y + 1, ym = (yt + yb) / 2, gh = yb - yt;
    const xa = xc - L, xb = xc + L;
    return `M${xa - f} ${yt}C${xa - f * 0.4} ${yt} ${xa} ${ym - gh * 0.3} ${xa} ${ym}C${xa} ${ym + gh * 0.3} ${xa - f * 0.4} ${yb} ${xa - f} ${yb}H${xb + f}C${xb + f * 0.4} ${yb} ${xb} ${ym + gh * 0.3} ${xb} ${ym}C${xb} ${ym - gh * 0.3} ${xb + f * 0.4} ${yt} ${xb + f} ${yt}Z`;
  };
  let lastKey = '';
  const layout = () => {
    const W = grid.offsetWidth, H = grid.offsetHeight;
    if (W < 2) return;
    if (root.offsetWidth <= 760) {
      if (lastKey !== 'narrow') TILES.forEach((k) => tiles[k]!.removeAttribute('style'));
      lastKey = 'narrow';
      return;
    }
    const bx = boxes(W, H);
    const key = TILES.map((k) => `${bx[k]!.x | 0},${bx[k]!.y | 0},${bx[k]!.w | 0},${bx[k]!.h | 0}`).join(';') + necks.map((n) => n.x.toFixed(3)).join(',');
    if (key === lastKey) return;
    lastKey = key;
    TILES.forEach((k) => {
      const b = bx[k]!, el = tiles[k]!;
      el.style.left = `${b.x}px`;
      el.style.top = `${b.y}px`;
      el.style.width = `${b.w}px`;
      el.style.height = `${b.h}px`;
    });
    pathEl.setAttribute('d', TILES.map((k) => rrect(bx[k]!, R)).join('') + NECKS.map(([a, b, ax], i) => neckPath(bx[a]!, bx[b]!, ax, necks[i]!.x)).join(''));
  };

  // ---- art tile: contour lines over a moving field, the pointer raises a hill ----
  // a resize clears the canvas after this frame's draw, so redraw straight from the resize
  let redrawArt = () => {};
  const art = moCanvas($<HTMLCanvasElement>('.mmmoh__t--art > canvas'), () => redrawArt(), 1.5);
  const hill = { x: 0.5, y: 0.45, a: 0 }, hillAim = { x: 0.5, y: 0.45, a: 0 };
  let acc: MoRGB = moVar(root), accAt = -9;
  const field = (x: number, y: number, t: number, W: number, H: number) => {
    const u = x / W, v = y / H;
    let f = Math.sin(u * 5.2 + t * 0.21) * Math.cos(v * 4.3 - t * 0.17) + 0.55 * Math.sin((u * 3.1 + v * 4.7) * 2.1 + t * 0.29) + 0.3 * Math.cos(u * 9.3 - v * 7.1 + t * 0.13);
    const dx = u - hill.x, dy = (v - hill.y) * (H / W);
    f += hill.a * 1.9 * Math.exp(-(dx * dx + dy * dy) / 0.012);
    return f;
  };
  const drawArt = (t: number) => {
    const ctx = art.begin();
    const { W, H } = art.st;
    const cell = 9, nx = Math.ceil(W / cell) + 1, ny = Math.ceil(H / cell) + 1;
    const vals = new Float32Array(nx * ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) vals[j * nx + i] = field(i * cell, j * cell, t, W, H);
    const levels = 16;
    for (let l = 0; l < levels; l++) {
      const iso = -1.6 + (l / (levels - 1)) * 3.6;
      const major = l % 4 === 0;
      ctx.strokeStyle = major ? `rgba(${acc},.95)` : light ? 'rgba(20,21,24,.26)' : 'rgba(255,255,255,.22)';
      ctx.lineWidth = major ? 1.5 : 1;
      ctx.beginPath();
      for (let j = 0; j < ny - 1; j++) {
        for (let i = 0; i < nx - 1; i++) {
          const a = vals[j * nx + i]!, b = vals[j * nx + i + 1]!, c = vals[(j + 1) * nx + i + 1]!, d = vals[(j + 1) * nx + i]!;
          const idx = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (c > iso ? 2 : 0) | (d > iso ? 1 : 0);
          if (idx === 0 || idx === 15) continue;
          const x = i * cell, y = j * cell;
          const top = [x + cell * ((iso - a) / (b - a)), y], right = [x + cell, y + cell * ((iso - b) / (c - b))];
          const bot = [x + cell * ((iso - d) / (c - d)), y + cell], left = [x, y + cell * ((iso - a) / (d - a))];
          const seg = (p: number[], q: number[]) => {
            ctx.moveTo(p[0]!, p[1]!);
            ctx.lineTo(q[0]!, q[1]!);
          };
          switch (idx) {
            case 1: case 14: seg(left, bot); break;
            case 2: case 13: seg(bot, right); break;
            case 3: case 12: seg(left, right); break;
            case 4: case 11: seg(top, right); break;
            case 6: case 9: seg(top, bot); break;
            case 7: case 8: seg(left, top); break;
            case 5: seg(left, top); seg(bot, right); break;
            case 10: seg(top, right); seg(left, bot); break;
          }
        }
      }
      ctx.stroke();
    }
  };
  let artT = 0;
  redrawArt = () => drawArt(artT);
  const artEl = tiles.art!;
  const onArtMove = (e: PointerEvent) => {
    const p = moPoint(e, artEl);
    hillAim.x = p.x / (p.w || 1);
    hillAim.y = p.y / (p.h || 1);
    hillAim.a = 1;
  };
  const onArtLeave = () => (hillAim.a = 0);
  artEl.addEventListener('pointermove', onArtMove);
  artEl.addEventListener('pointerleave', onArtLeave);

  // ---- loop ----
  let since = 0, nextAuto = 2.4, autoIdx = -1, nextWork = 4.5;
  const order = ['art', 'work', 'book', 'title', null] as const;
  const frame = (dt: number, t: number) => {
    since += dt;
    if (t - accAt > 1) {
      acc = moVar(root);
      accAt = t;
    }
    if (opts.autoplay !== false && !touched && since > nextAuto) {
      autoIdx = (autoIdx + 1) % order.length;
      focusTile = order[autoIdx] ?? null;
      nextAuto = since + 2.4;
      if (autoIdx === 2) hillAim.a = 0;
    }
    if (opts.autoplay !== false && !touched && since > nextWork) {
      nextWork = since + 4.5;
      showWork(wi + 1);
    }
    // in the showcase, a hill wanders over the art while it is the focus
    if (!touched && focusTile === 'art') {
      hillAim.x = 0.5 + Math.sin(t * 0.8) * 0.25;
      hillAim.y = 0.45 + Math.cos(t * 0.6) * 0.2;
      hillAim.a = 1;
    } else if (!touched) hillAim.a = 0;
    const want = manual !== undefined ? manual : focusTile;
    const target = want ? GROW[want]! : REST;
    split.forEach((s, k) => moSpring(s, target[k]!, 120, 17, dt));
    necks.forEach((n, i) => {
      const [a, b] = NECKS[i]!;
      const on = want && (a === want || b === want);
      moSpring(n, on ? 0.36 : 0.1 + 0.05 * Math.sin(t * 0.9 + i * 1.7), on ? 90 : 40, on ? 9 : 8, dt);
    });
    hill.x += (hillAim.x - hill.x) * Math.min(1, dt * 6);
    hill.y += (hillAim.y - hill.y) * Math.min(1, dt * 6);
    hill.a += (hillAim.a - hill.a) * Math.min(1, dt * 3);
    layout();
    artT = t;
    drawArt(t);
  };
  let stop: () => void;
  if (reduced) {
    const still = () => {
      lastKey = '';
      split.forEach((s, k) => (s.x = REST[k]!));
      layout();
      drawArt(0);
    };
    const ro = new ResizeObserver(still);
    ro.observe(root);
    stop = () => ro.disconnect();
  } else stop = moLoop(root, frame);

  return {
    focus(tile: string | null) {
      manual = tile;
      touched = true;
      if (reduced) {
        const target = tile ? GROW[tile] ?? REST : REST;
        split.forEach((s, k) => (s.x = target[k]!));
        lastKey = '';
        layout();
      }
    },
    destroy() {
      stop();
      timers.clear();
      offActs();
      offNav();
      liquids.forEach((l) => l.destroy());
      offReveal();
      art.destroy();
      artEl.removeEventListener('pointermove', onArtMove);
      artEl.removeEventListener('pointerleave', onArtLeave);
      root.remove();
    },
  };
}

function caseHtml(w: MorrowWork) {
  return `<span class="mmmoh__big">${moEsc(w.stat)}</span><span class="mmmoh__sl">${moEsc(w.statLabel)}</span><span class="mmmoh__cl">${moEsc(w.client)} <span>· ${moEsc(w.what)}</span></span>`;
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
