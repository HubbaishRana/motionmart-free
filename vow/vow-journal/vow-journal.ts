/*!
 * Journal · Motionmart · Vow website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * The studio's journal: real weddings, planning notes and venues. Photos unveil from the bottom
 * as they scroll in, topics filter the list, and opening a story raises a reader over the page
 * with a thin progress line that fills as you read (Escape closes it, focus returns to the card).
 * No dependencies.
 */

export interface VowJournalOptions {
  dark?: boolean;
  photos?: VwPhotos;
  autoplay?: boolean;
  onNavigate?: (page: string) => void;
  onAction?: (id: string) => void;
}

export interface VowJournal {
  destroy(): void;
}

const CSS = `
.mmvvj__head{padding:clamp(36px,4.4cqi,68px) 0 clamp(20px,2.6cqi,32px)}
.mmvvj__head h1{margin-top:14px;font-size:clamp(44px,6cqi,92px)}
.mmvvj__feat{display:grid;grid-template-columns:1.3fr 1fr;gap:clamp(20px,3.4cqi,56px);align-items:center;width:100%;text-align:left}
.mmvvj__feat .mmvv__pic{aspect-ratio:4/3;border-radius:4px}
.mmvvj__feat h2{margin-top:12px;font-size:clamp(30px,3.6cqi,52px)}
.mmvvj__feat p{margin-top:14px;color:var(--mmvv-soft)}
.mmvvj__meta{font-size:12px;letter-spacing:.01em;color:var(--mmvv-at)}
.mmvvj__tabs{display:flex;gap:6px;flex-wrap:wrap;margin:clamp(36px,4cqi,60px) 0 0;padding-top:24px;border-top:1px solid var(--mmvv-line)}
.mmvvj__tabs > button{height:36px;padding:0 15px;border-radius:18px;font-size:14px;color:var(--mmvv-soft);box-shadow:inset 0 0 0 1px var(--mmvv-line2);transition:background-color .2s,color .2s}
.mmvvj__tabs > button[aria-pressed="true"]{background:var(--mmvv-text);color:var(--mmvv-bg);box-shadow:none}
.mmvvj__list{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(24px,3cqi,44px) clamp(14px,2cqi,28px);margin-top:28px}
.mmvvj__post{display:block;text-align:left}
.mmvvj__post[hidden]{display:none}
.mmvvj__post .mmvv__pic{aspect-ratio:4/3;border-radius:4px}
.mmvvj__post .mmvv__pic > img{clip-path:inset(100% 0 0 0);transform:scale(1.08);transition:clip-path 1.1s cubic-bezier(.6,0,.2,1),transform 1.4s cubic-bezier(.2,.8,.2,1)}
.mmvvj__post.in .mmvv__pic > img{clip-path:inset(0 0 0 0);transform:none}
.mmvvj__post h3{margin-top:14px;font:400 23px/1.2 var(--mmvv-serif);text-wrap:balance}
.mmvvj__post p{margin-top:6px;font-size:14px;color:var(--mmvv-soft)}
.mmvvj__post:hover h3{color:var(--mmvv-at)}
.mmvvj__reader{position:sticky;bottom:0;z-index:30;height:0;pointer-events:none}
.mmvvj__reader > i{position:absolute;left:0;right:0;bottom:0;height:200vh;background:rgb(40 25 32/.32);opacity:0;transition:opacity .35s}
.mmvvj__sheet{position:absolute;left:50%;bottom:0;width:min(760px,100%);max-height:min(80vh,720px);overflow:auto;padding:0 clamp(20px,4cqi,56px) 48px;border-radius:26px 26px 0 0;background:var(--mmvv-bg);transform:translate(-50%,105%);visibility:hidden;transition:transform .6s cubic-bezier(.25,1.1,.35,1),visibility 0s .6s;box-shadow:0 -20px 60px -30px rgb(40 20 30/.5)}
.mmvvj__reader.on > i{opacity:1;pointer-events:auto}
.mmvvj__reader.on > .mmvvj__sheet{transform:translate(-50%,0);visibility:visible;pointer-events:auto;transition:transform .6s cubic-bezier(.25,1.1,.35,1)}
.mmvvj__prog{position:sticky;top:0;z-index:2;height:3px;margin:0 calc(clamp(20px,4cqi,56px) * -1);background:var(--mmvv-line)}
.mmvvj__prog > b{display:block;height:100%;background:var(--mmvv-a);transform-origin:0 50%;transform:scaleX(0)}
.mmvvj__close{position:sticky;top:14px;float:right;z-index:3;display:grid;place-items:center;width:40px;height:40px;margin-top:14px;border-radius:50%;background:var(--mmvv-card);box-shadow:0 2px 8px rgb(40 20 30/.2)}
.mmvvj__close svg{width:18px;height:18px}
.mmvvj__sheet h2{clear:both;padding-top:18px;font-size:clamp(30px,3.6cqi,46px)}
.mmvvj__sheet .mmvv__pic{aspect-ratio:16/9;margin:22px 0;border-radius:4px}
.mmvvj__sheet p{margin-top:16px;font:400 18px/1.7 var(--mmvv-serif)}
@container (max-width:820px){.mmvvj__feat{grid-template-columns:1fr}.mmvvj__list{grid-template-columns:1fr}}
`;
function injectCss() {
  if (document.getElementById('mmvvj-css')) return;
  const s = document.createElement('style');
  s.id = 'mmvvj-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
type Post = { t: string; k: string; pic: VwPhotoKey; d: string; min: number };
const POSTS: Post[] = [
  { t: 'Inês and Tom on the beach at Comporta', k: 'Real weddings', pic: 'veil', d: 'Sixty-four guests, grilled fish on the sand and a dinner that ran until the tide came in.', min: 6 },
  { t: 'How to plan portraits around the light', k: 'Planning notes', pic: 'lake', d: 'Why we walk every venue at the hour you will be married.', min: 4 },
  { t: 'Five farmhouses in the Val d’Orcia', k: 'Venues', pic: 'aisle', d: 'Where we would get married in southern Tuscany, and why.', min: 7 },
  { t: 'An elopement for two in the Dolomites', k: 'Real weddings', pic: 'hills', d: 'A four o’clock start, a carved sign and breakfast at a hut.', min: 5 },
  { t: 'What a running order really looks like', k: 'Planning notes', pic: 'table', d: 'Our minute-by-minute plan, with the parts couples never see.', min: 8 },
  { t: 'Rings remade from a grandmother’s gold', k: 'Real weddings', pic: 'rings', d: 'A jeweller in Porto, three visits and a lot of patience.', min: 3 },
  { t: 'Rain on the day, and why it was perfect', k: 'Planning notes', pic: 'dusk', d: 'The wet-weather plan we drew, and the photographs it gave us.', min: 5 },
];
const TOPICS = ['All', 'Real weddings', 'Planning notes', 'Venues'];

// ---- Vow kit (wedding studio site: tokens, nav, footer, reveals, springs, photos, scroller, rolls) ----
const VOW_CSS = `
.mmvv,.mmvv *,.mmvv *::before,.mmvv *::after{box-sizing:border-box}
.mmvv{--mmvv-a:var(--vow-accent,#9c6b8f);--mmvv-ink:var(--vow-ink,#ffffff);--mmvv-bg:#f6f4f2;--mmvv-bg2:#eae9e7;--mmvv-card:#fffdfa;--mmvv-text:#2a2226;--mmvv-soft:#6e6267;--mmvv-line:rgb(42 34 38/.1);--mmvv-line2:rgb(42 34 38/.2);--mmvv-at:color-mix(in srgb,var(--mmvv-a) 80%,#2a1424);--mmvv-serif:"Iowan Old Style","Palatino Linotype","Book Antiqua",Palatino,Georgia,serif;--mmvv-num:'SF Pro Display','Segoe UI Variable Display','Segoe UI',Roboto,system-ui,sans-serif;--gx:clamp(18px,4.2cqi,72px);position:relative;display:block;width:100%;min-width:0;container-type:inline-size;background:var(--mmvv-bg);color:var(--mmvv-text);font:15.5px/1.6 var(--mm-font-body,system-ui,sans-serif);-webkit-font-smoothing:antialiased;overflow:clip;isolation:isolate;-webkit-tap-highlight-color:transparent}
.mmvv.mmvv--dark{--mmvv-bg:#151214;--mmvv-bg2:#1e1a1d;--mmvv-card:#221d21;--mmvv-text:#f3ece9;--mmvv-soft:#aa9fa4;--mmvv-line:rgb(243 236 233/.1);--mmvv-line2:rgb(243 236 233/.18);--mmvv-at:color-mix(in srgb,var(--mmvv-a) 55%,#fff)}
:where(.mmvv) button,:where(.mmvv) a,:where(.mmvv) input,:where(.mmvv) textarea{font:inherit;color:inherit}
:where(.mmvv) button{border:0;background:none;padding:0;margin:0;cursor:pointer}
:where(.mmvv) a{text-decoration:none}
:where(.mmvv) h1,:where(.mmvv) h2,:where(.mmvv) h3,:where(.mmvv) p,:where(.mmvv) ul,:where(.mmvv) ol,:where(.mmvv) figure,:where(.mmvv) dl,:where(.mmvv) dd{margin:0;padding:0}
:where(.mmvv) li{list-style:none}
.mmvv img{display:block;max-width:100%}
.mmvv h1,.mmvv h2{font-family:var(--mmvv-serif);font-weight:400;letter-spacing:-.02em;line-height:1.02;text-wrap:balance}
.mmvv em{font-style:normal;color:var(--mmvv-at)}
.mmvv p{text-wrap:pretty}
.mmvv button:focus-visible,.mmvv a:focus-visible,.mmvv [tabindex]:focus-visible,.mmvv input:focus-visible,.mmvv textarea:focus-visible{outline:2px solid var(--mmvv-at);outline-offset:3px;border-radius:4px}
.mmvv__w{position:relative;z-index:2;width:100%;max-width:1320px;margin:0 auto;padding:0 var(--gx)}
.mmvv__nav{position:relative;z-index:8;display:flex;align-items:center;gap:24px;height:76px;border-bottom:1px solid var(--mmvv-line)}
.mmvv__logo{display:flex;align-items:center;gap:10px;font:400 24px/1 var(--mmvv-serif);letter-spacing:-.01em;white-space:nowrap}
.mmvv__logo svg{width:22px;height:22px;flex:none;color:var(--mmvv-a)}
.mmvv__links{display:flex;gap:4px;margin-left:auto}
.mmvv__links a{position:relative;display:inline-flex;align-items:center;height:36px;padding:0 12px;font-size:14px;color:var(--mmvv-soft);transition:color .2s}
.mmvv__links a::after{content:"";position:absolute;left:12px;right:12px;bottom:6px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:0 50%;transition:transform .35s cubic-bezier(.3,1,.4,1)}
.mmvv__links a:hover,.mmvv__links a[aria-current]{color:var(--mmvv-text)}
.mmvv__links a:hover::after,.mmvv__links a[aria-current]::after{transform:scaleX(1)}
.mmvv__menu{display:none;width:40px;height:40px;place-items:center;border-radius:50%;box-shadow:inset 0 0 0 1px var(--mmvv-line2);margin-left:auto}
.mmvv__menu svg{width:18px;height:18px}
.mmvv__btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;height:48px;padding:0 22px;border-radius:999px;background:var(--mmvv-a);color:var(--mmvv-ink);font-size:14.5px;font-weight:500;white-space:nowrap;transition:transform .35s cubic-bezier(.3,1.5,.5,1),background-color .25s,color .25s}
.mmvv__btn:active{transform:scale(.97)}
.mmvv__btn svg{width:16px;height:16px;flex:none;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.mmvv__btn:hover svg{transform:translateX(3px)}
.mmvv__btn--line{background:none;color:var(--mmvv-text);box-shadow:inset 0 0 0 1px var(--mmvv-line2)}
.mmvv__btn--line:hover{box-shadow:inset 0 0 0 1px var(--mmvv-text)}
.mmvv__btn--sm{height:38px;padding:0 16px;font-size:13.5px}
.mmvv__kick{display:flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.01em;color:var(--mmvv-soft)}
.mmvv__kick::before{content:"";width:18px;height:1px;background:var(--mmvv-a)}
.mmvv__sec{position:relative;padding:clamp(48px,5.4cqi,84px) 0}
.mmvv__sec--line{border-top:1px solid var(--mmvv-line)}
.mmvv__h2{margin-top:14px;font-size:clamp(32px,4.6cqi,64px)}
.mmvv__lead{max-width:56ch;margin-top:18px;font-size:clamp(16px,1.35cqi,19px);line-height:1.6;color:var(--mmvv-soft)}
.mmvv__num{font-family:var(--mmvv-num);font-weight:300;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.mmvv__pic{position:relative;display:block;overflow:hidden;background:var(--mmvv-bg2)}
.mmvv__pic > img{width:100%;height:100%;object-fit:cover}
.mmvv [data-rv]{opacity:0;transform:translateY(22px);transition:opacity .9s cubic-bezier(.2,.8,.2,1),transform 1s cubic-bezier(.2,.8,.2,1)}
.mmvv [data-rv].in{opacity:1;transform:none}
.mmvv .mmvv__roll{display:inline-flex;font-variant-numeric:tabular-nums;white-space:nowrap}
.mmvv .mmvv__roll > span{line-height:1.1em}
.mmvv .mmvv__rd{display:inline-block;height:1.1em;line-height:1.1em;overflow:hidden;vertical-align:top}
.mmvv .mmvv__rd > span{display:flex;flex-direction:column;transition:transform 1.2s cubic-bezier(.2,1,.3,1)}
.mmvv .mmvv__rd > span > span{height:1.1em;line-height:1.1em}
.mmvv__foot{border-top:1px solid var(--mmvv-line);padding:clamp(44px,5cqi,72px) 0 28px}
.mmvv__fbig{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;flex-wrap:wrap}
.mmvv__fbig > a:not(.mmvv__btn){font:400 clamp(34px,5.6cqi,84px)/1.05 var(--mmvv-serif);letter-spacing:-.02em;transition:color .25s}
.mmvv__fbig > a:not(.mmvv__btn):hover{color:var(--mmvv-at)}
.mmvv__fcols{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-top:clamp(36px,4cqi,56px);font-size:14px}
.mmvv__fcols b{display:block;margin-bottom:10px;font-size:12px;font-weight:500;letter-spacing:.01em;color:var(--mmvv-soft)}
.mmvv__fcols a,.mmvv__fcols span{display:block;padding:3px 0;color:var(--mmvv-text)}
.mmvv__fcols a:hover{color:var(--mmvv-at)}
.mmvv__fbase{display:flex;flex-wrap:wrap;gap:8px 24px;margin-top:40px;padding-top:20px;border-top:1px solid var(--mmvv-line);font-size:12.5px;color:var(--mmvv-soft)}
.mmvv__fbase > span:first-child{margin-right:auto}
@container (max-width:820px){
.mmvv__links,.mmvv__navcta{display:none}
.mmvv__menu{display:grid}
.mmvv__fcols{grid-template-columns:1fr 1fr}
}
@media (prefers-reduced-motion:reduce){.mmvv *,.mmvv *::before,.mmvv *::after{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`;
export function vowInjectCss() {
  if (typeof document === 'undefined' || document.getElementById('mmvv-css')) return;
  const s = document.createElement('style');
  s.id = 'mmvv-css';
  s.textContent = VOW_CSS;
  document.head.appendChild(s);
}
export const vwReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const vwEsc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
export const vwClamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export function vwSpring(s: { x: number; v: number }, to: number, k: number, c: number, dt: number) {
  for (let t = 0; t < dt; t += 1 / 240) {
    const h = Math.min(1 / 240, dt - t);
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
/** Visibility-aware animation loop. */
export function vwLoop(el: Element, frame: (dt: number, t: number) => void) {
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
export function vwTimers() {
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
/** Reveal [data-rv] children as they enter. */
export function vwReveal(root: HTMLElement) {
  const els = root.querySelectorAll<HTMLElement>('[data-rv]');
  if (vwReduced()) {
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
/** The element that scrolls this page: the first scrolling ancestor, or the window. */
export function vwScroller(el: HTMLElement): HTMLElement | null {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 4) return p;
  }
  return null;
}
/** Progress 0–1 of a tall section scrolling through its viewport. */
export function vwProgress(section: HTMLElement, scroller: HTMLElement | null) {
  const r = section.getBoundingClientRect();
  const top = scroller ? scroller.getBoundingClientRect().top : 0;
  const vh = scroller ? scroller.clientHeight : window.innerHeight;
  const k = r.height / (section.offsetHeight || 1) || 1;
  return vwClamp((top - r.top) / (r.height - vh * k));
}
export function vwRoot(cls: string, label: string, dark = false): HTMLElement {
  vowInjectCss();
  const r = document.createElement('div');
  r.className = `mmvv${dark ? ' mmvv--dark' : ''} ${cls}`;
  r.setAttribute('role', 'region');
  r.setAttribute('aria-label', label);
  return r;
}
const VW_IC: Record<string, string> = {
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  grid: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.2 12 21 12 21Z"/><circle cx="12" cy="10" r="2.4"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="1"/><path d="m4 7 8 6 8-6"/>',
  phone: '<path d="M6.5 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2Z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  prev: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  next: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/>',
  camera: '<path d="M4 8.5h3l1.5-2.5h7L17 8.5h3v10H4v-10Z"/><circle cx="12" cy="13.5" r="3.5"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  ring: '<circle cx="12" cy="14" r="6"/><path d="m9.5 4.5 2.5 3 2.5-3"/>',
};
export const vwIcon = (k: string, size = 16) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${VW_IC[k] ?? ''}</svg>`;
/** The studio mark: a block on a base. */
export const VW_MARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="13" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="15" cy="13" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
export const VOW_PHOTOS = {
  veil: '1537633552985-df8429e8048b', kiss: '1460978812857-470ed1c77af0', blacksand: '1544078751-58fee2d8a03b', aisle: '1469371670807-013ccf25f16a', table: '1519225421980-715cb0215aed', chairs: '1522673607200-164d1b6ce486',
  lake: '1591604466107-ec97de577aff', hills: '1532712938310-34cb3982ef74', hands: '1520854221256-17451cc331bf', rings: '1606800052052-a08af7148866', peony: '1515934751635-c81c6bc9a2d8', bouquet: '1525258946800-98cfd641d0de',
  bouquet2: '1494955870715-979ca4f13bf0', party: '1583939003579-730e3918a45a', balloons: '1511285560929-80b456fea0bc', loft: '1513278974582-3e1b4a4fa21e', dinner: '1530023367847-a683933f4172', dusk: '1519741497674-611481863552', sign: '1507504031003-b417219a0fde', tent: '1464366400600-7168b8af9bc3',
  rosa: '1573497019940-1c28c88b4f3e', june: '1580489944761-15a19d654956', tom: '1472099645785-5658abf4ff4e', ana: '1573496359142-b8d87734a5a2', mia: '1534528741775-53994a69daeb', will: '1500648767791-00dcc994a43e',
} as const;
export type VwPhotoKey = keyof typeof VOW_PHOTOS;
export type VwPhotos = Partial<Record<VwPhotoKey, string>>;
const VW_FACES = new Set(['rosa', 'june', 'tom', 'ana', 'mia', 'will']);
export function vwSrc(photos: VwPhotos | undefined, key: VwPhotoKey, w = 1200, h = 0) {
  const own = photos?.[key];
  if (own) return own;
  return `https://images.unsplash.com/photo-${VOW_PHOTOS[key]}?auto=format&fit=crop${VW_FACES.has(key) ? '&crop=faces' : ''}&w=${w}${h ? `&h=${h}` : ''}&q=72`;
}
export const vwImg = (photos: VwPhotos | undefined, key: VwPhotoKey, w: number, h = 0, alt = '', eager = false) => `<img src="${vwSrc(photos, key, w, h)}" alt="${vwEsc(alt)}" ${eager ? '' : 'loading="lazy" '}decoding="async" draggable="false">`;
export interface VwWedding {
  id: string;
  couple: string;
  place: string;
  date: string;
  guests: number;
  cover: VwPhotoKey;
  pics: [VwPhotoKey, string][];
}
/** Demo weddings (a function so it never runs before the kit is defined). */
export const vwWeddings = (): VwWedding[] => [
  { id: 'ines', couple: 'Inês & Tom', place: 'Comporta, Portugal', date: 'September 2026', guests: 64, cover: 'veil', pics: [['veil', 'The walk down to the water after the vows'], ['kiss', 'One quiet minute before dinner'], ['rings', 'Her grandmother’s ring, remade'], ['blacksand', 'Last light on the beach'], ['bouquet', 'Garden roses and astrantia'], ['party', 'The girls caught them on the way out']] },
  { id: 'maya', couple: 'Maya & Leo', place: 'Val d’Orcia, Tuscany', date: 'June 2026', guests: 120, cover: 'aisle', pics: [['aisle', 'Ceremony in the cypress garden'], ['table', 'One long table under the pergola'], ['chairs', 'Their two chairs, after everyone left'], ['lake', 'Portraits by the lake'], ['peony', 'Peonies from the farm next door'], ['dinner', 'Dinner, seven courses, no speeches']] },
  { id: 'clara', couple: 'Clara & Sam', place: 'Dolomites, Italy', date: 'August 2026', guests: 2, cover: 'hills', pics: [['hills', 'An elopement for two at sunrise'], ['hands', 'Walking back down'], ['dusk', 'The bouquet she picked on the way'], ['bouquet2', 'A posy of meadow flowers'], ['sign', 'The sign Sam carved'], ['loft', 'Dinner in the hut, just them']] },
];
/** Rolling digits for whole numbers. */
export function vwRoll(el: HTMLElement, text: string) {
  const prev = el.dataset.v ?? '';
  el.dataset.v = text;
  el.setAttribute('aria-label', text);
  if (!el.classList.contains('mmvv__roll') || prev.length !== text.length) {
    el.classList.add('mmvv__roll');
    el.innerHTML = [...text].map((ch) => (/\d/.test(ch) ? `<span class="mmvv__rd" aria-hidden="true"><span>${'0123456789'.split('').map((d) => `<span>${d}</span>`).join('')}</span></span>` : `<span aria-hidden="true">${ch === ' ' ? '&nbsp;' : ch}</span>`)).join('');
    void el.offsetWidth;
  }
  [...text].forEach((ch, i) => {
    const c = el.children[i] as HTMLElement | undefined;
    if (c && /\d/.test(ch)) (c.firstElementChild as HTMLElement).style.transform = `translateY(${-Number(ch) * 1.1}em)`;
  });
}
const VW_PAGES: [string, string][] = [['home', 'Home'], ['weddings', 'Weddings'], ['services', 'Services'], ['journal', 'Journal'], ['enquire', 'Enquire']];
export function vwNav(current: string) {
  return `<div class="mmvv__w"><nav class="mmvv__nav" aria-label="Vow">
    <a class="mmvv__logo" href="#" data-nav="home">${VW_MARK}<span>Vow</span></a>
    <div class="mmvv__links">${VW_PAGES.slice(1, 4).map(([k, l]) => `<a href="#" data-nav="${k}"${k === current ? ' aria-current="page"' : ''}>${vwEsc(l)}</a>`).join('')}</div>
    <a class="mmvv__btn mmvv__btn--sm mmvv__navcta" href="#" data-nav="enquire">Check your date</a>
    <button type="button" class="mmvv__menu" aria-label="Menu" data-act="menu">${vwIcon('menu', 18)}</button>
  </nav></div>`;
}
export function vwFooter() {
  return `<footer class="mmvv__foot"><div class="mmvv__w">
    <div class="mmvv__fbig"><a href="#" data-nav="enquire">Tell us about your day.</a><a class="mmvv__btn" href="#" data-nav="enquire">Check your date ${vwIcon('arrow')}</a></div>
    <div class="mmvv__fcols">
      <div><b>Vow</b><span>Wedding planning and photography</span><span>Lisbon and Florence</span></div>
      <div><b>Weddings</b><a href="#" data-nav="weddings">Inês & Tom</a><a href="#" data-nav="weddings">Maya & Leo</a><a href="#" data-nav="weddings">Clara & Sam</a></div>
      <div><b>Studio</b><a href="#" data-nav="services">Services</a><a href="#" data-nav="journal">Journal</a><a href="#" data-nav="enquire">2027 dates</a></div>
      <div><b>Contact</b><a href="#" data-act="mail">hello@vow.example</a><a href="#" data-act="call">+351 910 000 210</a><a href="#" data-act="instagram">Instagram</a></div>
    </div>
    <div class="mmvv__fbase"><span>© 2026 Vow Studio</span><a href="#" data-act="privacy">Privacy</a><a href="#" data-act="terms">Terms</a></div>
  </div></footer>`;
}
/** Wires [data-nav] links to onNavigate and [data-act] to onAction; links never leave a showcase. */
export function vwWire(root: HTMLElement, onNavigate?: (k: string) => void, onAction?: (k: string) => void) {
  const fn = (e: Event) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-nav],[data-act]');
    if (!a || !root.contains(a)) return;
    if (a.tagName === 'A') e.preventDefault();
    if (a.dataset.nav) onNavigate?.(a.dataset.nav);
    else onAction?.(a.dataset.act!);
  };
  root.addEventListener('click', fn);
  return () => root.removeEventListener('click', fn);
}
// ---- end Vow kit ----
export function createVowJournal(host: HTMLElement, opts: VowJournalOptions = {}): VowJournal {
  const root = vwRoot('mmvvj', 'Vow, journal', !!opts.dark);
  injectCss();
  const [feat, ...rest] = POSTS;
  root.innerHTML = `
    ${vwNav('journal')}
    <div class="mmvv__w">
      <header class="mmvvj__head"><h1>Notes from the day</h1></header>
      <a class="mmvvj__feat" href="#" data-open="0"><span class="mmvv__pic">${vwImg(opts.photos, feat!.pic, 1000, 750, '', true)}</span><div><span class="mmvvj__meta">${feat!.k}, ${feat!.min} min read</span><h2>${feat!.t}</h2><p>${feat!.d}</p><span class="mmvv__btn mmvv__btn--line" style="margin-top:22px">Read the story</span></div></a>
      <div class="mmvvj__tabs" role="toolbar" aria-label="Topics">${TOPICS.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-t="${t}">${t}</button>`).join('')}</div>
      <div class="mmvvj__list" data-list>${rest.map((p, i) => `<a class="mmvvj__post" href="#" data-open="${i + 1}" data-k="${p.k}"><span class="mmvv__pic">${vwImg(opts.photos, p.pic, 640, 480, '')}</span><span class="mmvvj__meta" style="display:block;margin-top:14px">${p.k}, ${p.min} min</span><h3>${p.t}</h3><p>${p.d}</p></a>`).join('')}</div>
      <div style="height:clamp(48px,5cqi,84px)"></div>
    </div>
    ${vwFooter()}
    <div class="mmvvj__reader" data-reader role="dialog" aria-modal="true" aria-label="Story"><i data-scrim></i><article class="mmvvj__sheet" data-sheet><div class="mmvvj__prog"><b data-prog></b></div><button type="button" class="mmvvj__close" data-close aria-label="Close story">${vwIcon('close', 18)}</button><div data-body></div></article></div>`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
  const offWire = vwWire(root, opts.onNavigate, opts.onAction);
  const offRv = vwReveal(root);
  const timers = vwTimers();
  const posts = [...root.querySelectorAll<HTMLElement>('.mmvvj__post')];
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.2 });
  posts.forEach((p) => (vwReduced() ? p.classList.add('in') : io.observe(p)));
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-t]')];
  const filter = (t: string) => {
    tabs.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === t)));
    posts.forEach((p) => {
      const show = t === 'All' || p.dataset.k === t;
      if (show && p.hidden) {
        p.hidden = false;
        p.classList.remove('in');
        requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add('in')));
      } else p.hidden = !show;
    });
  };
  tabs.forEach((b) => b.addEventListener('click', () => filter(b.dataset.t!)));
  // reader
  const reader = $('[data-reader]'), sheet = $('[data-sheet]'), prog = $('[data-prog]');
  let from: HTMLElement | null = null;
  const open = (i: number, src: HTMLElement | null, user = true) => {
    const p = POSTS[i]!;
    from = src;
    $('[data-body]').innerHTML = `<span class="mmvvj__meta">${p.k}, ${p.min} min read</span><h2>${p.t}</h2><span class="mmvv__pic">${vwImg(opts.photos, p.pic, 1200, 675, '')}</span><p>${p.d}</p><p>We met them a year before, on a grey morning at the venue, and walked it at the exact hour they would be married. That walk decided almost everything: where the chairs would face, which side the sun would come from, where to stand for the first portrait.</p><p>On the day, the plan held. Guests arrived to cold drinks in the shade, the ceremony started eight minutes late, which we had planned for, and the light dropped behind the dunes just as dinner began.</p><p>What we remember most is quieter: the grandmother who danced every song, the cousin who read a poem nobody expected, and a minute alone on the sand that the couple did not know we photographed.</p>`;
    sheet.scrollTop = 0;
    reader.classList.add('on');
    if (user) ($('[data-close]') as HTMLElement).focus();
  };
  const close = () => {
    if (!reader.classList.contains('on')) return;
    reader.classList.remove('on');
    if (from && document.activeElement && reader.contains(document.activeElement)) from.focus();
  };
  root.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-open]');
    if (!a || !root.contains(a)) return;
    e.preventDefault();
    open(Number(a.dataset.open), a);
  });
  $('[data-close]').addEventListener('click', close);
  $('[data-scrim]').addEventListener('click', close);
  root.addEventListener('keydown', (e) => e.key === 'Escape' && close());
  sheet.addEventListener('scroll', () => {
    const f = sheet.scrollTop / Math.max(1, sheet.scrollHeight - sheet.clientHeight);
    prog.style.transform = `scaleX(${f})`;
  });
  if (opts.autoplay) {
    const seq: [number, () => void][] = [[2600, () => filter('Planning notes')], [2400, () => filter('Real weddings')], [2400, () => filter('All')]];
    let n = 0;
    const next = () => timers.after(seq[n % seq.length]![0], () => (seq[n++ % seq.length]![1](), next()));
    next();
  }
  return {
    destroy() {
      io.disconnect();
      offWire();
      offRv();
      timers.clear();
      root.remove();
    },
  };
}


/** Recolor: Vow components read --vow-accent / --vow-ink from any parent. */
export function accentStyle(accent: string): Record<string, string> {
  return { '--vow-accent': accent, '--vow-ink': inkFor(accent) };
}
function inkFor(c: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  if (!m) return '#2a1424';
  const n = parseInt(m[1]!, 16);
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin(((n >> 16) & 255) / 255) + 0.7152 * lin(((n >> 8) & 255) / 255) + 0.0722 * lin((n & 255) / 255);
  return L > 0.3 ? '#2a1424' : '#ffffff';
}
