/*!
 * Home · Motionmart · Vow website kit
 * © 2026 Motionmart. MIT License: free to use, change and share, keeping this notice.
 * Full text: https://motionmart.store/license#free
 *
 * A wedding planner and photographer's home page on ivory paper. The hero is a small stack of
 * real prints: it fans toward your pointer, and every few seconds the top print slips to the back
 * on a spring. Place names drift past in a slow line, recent weddings open their albums, the
 * services sit side by side, a couple's words, and the 2027 Saturdays as a strip of dots where
 * the free ones bloom open. No dependencies.
 */

export interface VowHomeOptions {
  dark?: boolean;
  photos?: VwPhotos;
  weddings?: VwWedding[];
  autoplay?: boolean;
  onNavigate?: (page: string) => void;
  onAction?: (id: string) => void;
}

export interface VowHome {
  destroy(): void;
}

const CSS = `
.mmvvh__hero{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(24px,4cqi,64px);align-items:center;padding-block:clamp(36px,4.6cqi,72px) clamp(44px,5cqi,80px)}
.mmvvh__hero h1{margin-top:16px;font-size:clamp(44px,6.2cqi,96px)}
.mmvvh__acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:28px}
.mmvvh__stack{position:relative;height:clamp(360px,40cqi,560px);touch-action:none}
.mmvvh__print{position:absolute;left:50%;top:50%;width:clamp(210px,25cqi,360px);aspect-ratio:4/5;margin:calc(clamp(210px,25cqi,360px) * -.66) 0 0 calc(clamp(210px,25cqi,360px) * -.5);padding:10px 10px 40px;background:#fffdfa;box-shadow:0 1px 2px rgb(60 40 50/.08),0 24px 44px -22px rgb(60 40 50/.45);will-change:transform}
.mmvv--dark .mmvvh__print{background:#f3ece9}
.mmvvh__print > img{width:100%;height:100%;object-fit:cover}
.mmvvh__print > span{position:absolute;left:12px;right:12px;bottom:10px;font:italic 400 15px/1.2 var(--mmvv-serif);color:#5a4a52;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mmvvh__mq{overflow:hidden;border-top:1px solid var(--mmvv-line);border-bottom:1px solid var(--mmvv-line);padding:18px 0;-webkit-mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.mmvvh__mq > div{display:flex;gap:48px;width:max-content;will-change:transform}
.mmvvh__mq span{font:italic 400 clamp(22px,2.4cqi,34px)/1 var(--mmvv-serif);color:var(--mmvv-soft);white-space:nowrap}
.mmvvh__mq span::after{content:"·";margin-left:48px;color:var(--mmvv-at)}
.mmvvh__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(14px,2cqi,28px);margin-top:clamp(24px,3cqi,40px)}
.mmvvh__wed{display:block;text-align:left}
.mmvvh__wed > .mmvv__pic{aspect-ratio:3/4;border-radius:200px 200px 4px 4px}
.mmvvh__wed > .mmvv__pic > img{transition:transform 1.2s cubic-bezier(.2,1,.3,1)}
.mmvvh__wed:hover > .mmvv__pic > img{transform:scale(1.05)}
.mmvvh__wed > b{display:block;margin-top:14px;font:400 24px/1.15 var(--mmvv-serif)}
.mmvvh__wed > small{display:block;margin-top:4px;font-size:13.5px;color:var(--mmvv-soft)}
.mmvvh__top{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;flex-wrap:wrap}
.mmvvh__svc{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(12px,1.6cqi,22px);margin-top:clamp(24px,3cqi,40px)}
.mmvvh__svc > div{padding:clamp(20px,2.4cqi,32px);border-radius:24px;background:var(--mmvv-card);box-shadow:0 1px 2px rgb(60 40 50/.05),0 12px 30px -20px rgb(60 40 50/.3)}
.mmvvh__svc svg{width:26px;height:26px;color:var(--mmvv-at)}
.mmvvh__svc h3{margin-top:14px;font:400 26px/1.15 var(--mmvv-serif)}
.mmvvh__svc p{margin-top:8px;font-size:14.5px;color:var(--mmvv-soft)}
.mmvvh__svc b{display:block;margin-top:16px;font-size:14px;font-weight:500}
.mmvvh__quote{display:grid;grid-template-columns:1fr 1.2fr;gap:clamp(24px,4cqi,64px);align-items:center}
.mmvvh__quote .mmvv__pic{aspect-ratio:4/5;border-radius:4px}
.mmvvh__quote blockquote{margin:0;font:400 clamp(26px,3.2cqi,46px)/1.22 var(--mmvv-serif);letter-spacing:-.01em;text-wrap:balance}
.mmvvh__quote cite{display:block;margin-top:18px;font-style:normal;font-size:14px;color:var(--mmvv-soft)}
.mmvvh__avail{display:grid;grid-template-columns:1fr 1.3fr;gap:clamp(24px,4cqi,64px);align-items:center}
.mmvvh__months{display:grid;grid-template-columns:repeat(6,1fr);gap:16px 12px}
.mmvvh__months > div > b{display:block;margin-bottom:8px;font-size:12px;letter-spacing:.01em;color:var(--mmvv-soft)}
.mmvvh__months > div > span{display:flex;gap:6px}
.mmvvh__dot{position:relative;width:16px;height:16px;border-radius:50%;background:var(--mmvv-line)}
.mmvvh__dot.free{background:none}
.mmvvh__dot.free::before,.mmvvh__dot.free::after{content:"";position:absolute;inset:0;border-radius:50% 0;background:color-mix(in srgb,var(--mmvv-a) 70%,transparent);transform:rotate(45deg) scale(0);transition:transform .7s cubic-bezier(.3,1.6,.5,1)}
.mmvvh__dot.free::after{transform:rotate(-45deg) scale(0);transition-delay:.08s}
.mmvvh__avail.in .mmvvh__dot.free::before{transform:rotate(45deg) scale(.95)}
.mmvvh__avail.in .mmvvh__dot.free::after{transform:rotate(-45deg) scale(.95)}
.mmvvh__key{display:flex;gap:18px;margin-top:18px;font-size:13px;color:var(--mmvv-soft)}
.mmvvh__key > span{display:flex;align-items:center;gap:7px}
.mmvvh__key i{width:12px;height:12px;border-radius:50%;background:var(--mmvv-line)}
.mmvvh__key i.f{background:color-mix(in srgb,var(--mmvv-a) 70%,transparent)}
@container (max-width:820px){
.mmvvh__hero,.mmvvh__quote,.mmvvh__avail{grid-template-columns:1fr}
.mmvvh__grid,.mmvvh__svc{grid-template-columns:1fr}
.mmvvh__months{grid-template-columns:repeat(3,1fr)}
.mmvvh__stack{height:400px}
}
`;
function injectCss() {
  if (document.getElementById('mmvvh-css')) return;
  const s = document.createElement('style');
  s.id = 'mmvvh-css';
  s.textContent = CSS;
  document.head.appendChild(s);
}
const MONTHS = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
const FREE = [[1, 3], [], [2], [], [0, 4], [1, 2, 3]];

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
export function createVowHome(host: HTMLElement, opts: VowHomeOptions = {}): VowHome {
  const weddings = opts.weddings ?? vwWeddings();
  const root = vwRoot('mmvvh', 'Vow, wedding planning and photography', !!opts.dark);
  injectCss();
  const prints: [VwPhotoKey, string][] = [['veil', 'Inês & Tom, Comporta'], ['aisle', 'Maya & Leo, Tuscany'], ['hills', 'Clara & Sam, Dolomites'], ['party', 'The way out, Comporta']];
  const places = ['Comporta', 'Val d’Orcia', 'Dolomites', 'Sintra', 'Lake Como', 'Douro Valley', 'Amalfi', 'Alentejo'];
  root.innerHTML = `
    ${vwNav('home')}
    <div class="mmvv__w mmvvh__hero">
      <div><span class="mmvv__kick">Planning and photography in Lisbon and Florence</span><h1>Weddings planned and photographed by one small team.</h1><p class="mmvv__lead">Twelve weddings a year, in Portugal and Italy. We plan the day, then we stay with our cameras and make the pictures you will keep.</p>
        <div class="mmvvh__acts"><a class="mmvv__btn" href="#" data-nav="enquire">Check your date ${vwIcon('arrow')}</a><a class="mmvv__btn mmvv__btn--line" href="#" data-nav="weddings">See weddings</a></div></div>
      <div class="mmvvh__stack" data-stack aria-label="Recent wedding photographs">${prints.map(([k, c]) => `<figure class="mmvvh__print" data-print>${vwImg(opts.photos, k, 640, 800, c, true)}<span>${c}</span></figure>`).join('')}</div>
    </div>
    <div class="mmvvh__mq" aria-hidden="true"><div data-mq>${[...places, ...places].map((p) => `<span>${p}</span>`).join('')}</div></div>
    <section class="mmvv__sec"><div class="mmvv__w">
      <div class="mmvvh__top"><div><h2 class="mmvv__h2">Three days from this year</h2></div><a class="mmvv__btn mmvv__btn--line" href="#" data-nav="weddings">Open the albums</a></div>
      <div class="mmvvh__grid">${weddings.map((w) => `<a class="mmvvh__wed" href="#" data-nav="weddings"><span class="mmvv__pic">${vwImg(opts.photos, w.cover, 640, 853, w.couple)}</span><b>${w.couple}</b><small>${w.place}, ${w.date}</small></a>`).join('')}</div>
    </div></section>
    <section class="mmvv__sec mmvv__sec--line"><div class="mmvv__w">
      <h2 class="mmvv__h2">Plan it, shoot it, or both</h2>
      <div class="mmvvh__svc">${[['calendar', 'Planning', 'Venue, suppliers, the run of the day and a calm person with a clipboard.', 'From €6,500'], ['camera', 'Photography', 'Two photographers from getting ready to the last dance, a printed album.', 'From €3,800'], ['ring', 'Both', 'One team for the whole day: nothing gets lost between planner and camera.', 'From €9,200']].map(([ic, h, p, pr]) => `<div>${vwIcon(ic!, 26)}<h3>${h}</h3><p>${p}</p><b>${pr}</b></div>`).join('')}</div>
    </div></section>
    <section class="mmvv__sec mmvv__sec--line"><div class="mmvv__w mmvvh__quote">
      <span class="mmvv__pic">${vwImg(opts.photos, 'lake', 720, 900, 'Maya and Leo by the lake')}</span>
      <div><blockquote>“We didn’t look at our phones once. Rosa had the day, Joana had the light, and we just got married.”</blockquote><cite>Maya & Leo, Val d’Orcia, June 2026</cite></div>
    </div></section>
    <section class="mmvv__sec mmvv__sec--line"><div class="mmvv__w mmvvh__avail" data-avail>
      <div><h2 class="mmvv__h2">Eleven Saturdays left</h2><p class="mmvv__lead">We take one wedding a weekend. Free Saturdays open like flowers; tap one on the enquiry page to hold it for a week.</p></div>
      <div><div class="mmvvh__months">${MONTHS.map((m, i) => `<div><b>${m}</b><span>${[0, 1, 2, 3, 4].slice(0, i === 1 || i === 4 ? 5 : 4).map((d) => `<i class="mmvvh__dot${FREE[i]!.includes(d) ? ' free' : ''}" style="--d:${d}"></i>`).join('')}</span></div>`).join('')}</div>
        <div class="mmvvh__key"><span><i class="f"></i>Free</span><span><i></i>Booked</span></div></div>
    </div></section>
    ${vwFooter()}`;
  host.appendChild(root);
  const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
  const offWire = vwWire(root, opts.onNavigate, opts.onAction);
  const offRv = vwReveal(root);
  const timers = vwTimers();
  const reduced = vwReduced();
  // free dates bloom when the strip comes into view
  const avail = $('[data-avail]');
  const io = new IntersectionObserver(([e]) => e?.isIntersecting && (avail.classList.add('in'), io.disconnect()));
  io.observe(avail);
  // the print stack
  const els = [...root.querySelectorAll<HTMLElement>('[data-print]')];
  let order = els.map((_, i) => i);
  const st = els.map((_, i) => ({ x: { x: 0, v: 0 }, y: { x: 0, v: 0 }, r: { x: (i - 1.5) * 4, v: 0 } }));
  const stack = $('[data-stack]');
  let aim = { x: 0, y: 0 }, inside = false, lift = -1;
  stack.addEventListener('pointermove', (e) => {
    const r = stack.getBoundingClientRect();
    aim = { x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 };
    inside = true;
  });
  stack.addEventListener('pointerleave', () => ((inside = false), (aim = { x: 0, y: 0 })));
  const shuffle = () => {
    lift = order[0]!;
    timers.after(reduced ? 0 : 380, () => {
      order = [...order.slice(1), order[0]!];
      timers.after(200, () => (lift = -1));
    });
  };
  stack.addEventListener('click', shuffle);
  const mq = $('[data-mq]');
  let mx = 0;
  const stop = vwLoop(root, (dt, t) => {
    if (!reduced && !mq.matches(':hover')) {
      mx -= dt * 28;
      const half = mq.scrollWidth / 2;
      if (-mx > half) mx += half;
      mq.style.transform = `translate3d(${mx}px,0,0)`;
    }
    const spread = inside ? 1.15 : 0.7 + Math.sin(t * 0.8) * 0.08;
    order.forEach((k, pos) => {
      const s = st[k]!, n = order.length;
      const f = (n - 1) / 2 - pos;
      const isLift = k === lift;
      const tx = isLift ? 280 : -f * 34 * spread + aim.x * 14 * (n - pos);
      const ty = isLift ? -40 : pos * 6 - aim.y * 6;
      const tr = isLift ? 16 : -f * 6 * spread + (pos % 2 ? 2 : -2);
      if (reduced) ((s.x.x = tx), (s.y.x = ty), (s.r.x = tr));
      else {
        vwSpring(s.x, tx, 160, 18, dt);
        vwSpring(s.y, ty, 160, 18, dt);
        vwSpring(s.r, tr, 160, 18, dt);
      }
      els[k]!.style.transform = `translate3d(${s.x.x}px,${s.y.x}px,0) rotate(${s.r.x}deg)`;
      els[k]!.style.zIndex = String(isLift ? 20 : n - pos);
    });
  });
  if (opts.autoplay) {
    const tick = () => timers.after(3200, () => (inside || shuffle(), tick()));
    tick();
  }
  return {
    destroy() {
      stop();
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
